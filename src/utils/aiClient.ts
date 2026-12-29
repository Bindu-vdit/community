import type { AiAnalysisResult } from '../types';

export interface AiAnalyzeRequest {
  type: 'url' | 'message';
  content: string;
  channel?: string;
}

export async function runAiSecurityAnalysis(
  payload: AiAnalyzeRequest
): Promise<AiAnalysisResult> {
  const response = await fetch('/api/ai-analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as
    | (Partial<AiAnalysisResult> & { error?: string })
    | null;

  if (!response.ok) {
    throw new Error(
      data?.error || `AI analysis request failed (${response.status}).`
    );
  }

  if (!data || typeof data.summary !== 'string' || typeof data.riskScore !== 'number') {
    throw new Error('AI analysis returned an unexpected response format.');
  }

  return {
    riskLevel:
      data.riskLevel === 'danger' || data.riskLevel === 'caution' || data.riskLevel === 'safe'
        ? data.riskLevel
        : 'caution',
    riskScore: data.riskScore,
    summary: data.summary,
    indicators: Array.isArray(data.indicators) ? data.indicators : [],
    recommendations: Array.isArray(data.recommendations) ? data.recommendations : [],
    personalizedTip: typeof data.personalizedTip === 'string' ? data.personalizedTip : '',
  };
}
