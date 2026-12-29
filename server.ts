import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const AI_ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    riskLevel: {
      type: 'string',
      enum: ['safe', 'caution', 'danger'],
    },
    riskScore: {
      type: 'number',
      description: 'Numeric risk score from 0 (benign) to 100 (critical phishing/scam threat).',
    },
    summary: {
      type: 'string',
      description: 'Clear 1-2 sentence explanation suitable for a non-technical user.',
    },
    indicators: {
      type: 'array',
      items: { type: 'string' },
      description: 'Specific phishing, impersonation, urgency, or structural indicators spotted.',
    },
    recommendations: {
      type: 'array',
      items: { type: 'string' },
      description: 'Actionable steps the user should take right now.',
    },
    personalizedTip: {
      type: 'string',
      description: 'One concise digital-safety habit tailored to this exact scenario.',
    },
  },
  required: ['riskLevel', 'riskScore', 'summary', 'indicators', 'recommendations', 'personalizedTip'],
} as const;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/ai-analyze', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'AI analysis is unavailable because GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    const { type, content, channel } = req.body as {
      type?: unknown;
      content?: unknown;
      channel?: unknown;
    };

    if (type !== 'url' && type !== 'message') {
      res.status(400).json({ error: 'Invalid analysis type. Expected "url" or "message".' });
      return;
    }

    if (typeof content !== 'string' || !content.trim()) {
      res.status(400).json({ error: 'Please provide non-empty text to analyze.' });
      return;
    }

    const sanitizedContent = content.trim().slice(0, 4000);
    const channelLabel =
      typeof channel === 'string' && channel.trim() ? channel.trim().slice(0, 40) : 'unspecified';

    const prompt =
      type === 'url'
        ? `Analyze the following URL strictly as passive text (never suggest visiting it) for phishing, typosquatting, suspicious subdomains, misleading TLDs, malicious APK delivery, or credential theft risks:\n\nURL: ${sanitizedContent}`
        : `Analyze the following ${channelLabel} message strictly as passive text for social engineering, phishing, OTP/PIN theft, digital arrest impersonation, investment/job scams, or malicious link/APK delivery:\n\nMESSAGE:\n${sanitizedContent}`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction:
          'You are Cyber Shield, a careful cybersecurity educator and phishing analyst. Evaluate only the provided text objectively without claiming to have visited external websites or accessed live threat feeds. Give calm, concrete, non-alarmist explanations and practical safety advice. Return valid JSON matching the requested schema.',
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: AI_ANALYSIS_SCHEMA,
        },
      });

      const rawText = interaction.output_text;
      if (!rawText) {
        res.status(502).json({ error: 'AI service returned an empty analysis response.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      const clampedScore = Math.max(0, Math.min(100, Math.round(Number(parsed.riskScore) || 0)));
      const normalizedLevel =
        parsed.riskLevel === 'danger' || parsed.riskLevel === 'caution' || parsed.riskLevel === 'safe'
          ? parsed.riskLevel
          : clampedScore >= 65
          ? 'danger'
          : clampedScore >= 30
          ? 'caution'
          : 'safe';

      res.json({
        riskLevel: normalizedLevel,
        riskScore: clampedScore,
        summary: String(parsed.summary || ''),
        indicators: Array.isArray(parsed.indicators) ? parsed.indicators.map(String).slice(0, 8) : [],
        recommendations: Array.isArray(parsed.recommendations)
          ? parsed.recommendations.map(String).slice(0, 6)
          : [],
        personalizedTip: String(parsed.personalizedTip || ''),
      });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err && typeof err.status === 'number'
          ? err.status
          : 502;
      const message =
        status === 429
          ? 'AI rate limit reached. Please wait a moment and try again.'
          : status === 401 || status === 403
          ? 'Server AI credentials were rejected. Check your GEMINI_API_KEY configuration.'
          : 'AI analysis could not be completed right now. Please try again.';
      console.error('[api/ai-analyze]', err);
      res.status(status >= 400 && status < 600 ? status : 502).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cyber Shield server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
