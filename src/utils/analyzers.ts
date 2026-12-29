import { APP_PERMISSIONS } from '../data/securityData';
import type {
  AppAnalysisResult,
  AppSource,
  CheckFinding,
  MessageAnalysisResult,
  MessageIndicator,
  PasswordAnalysisResult,
  PaymentAnalysisResult,
  PaymentCheckInput,
  RiskLevel,
  UrlAnalysisResult,
} from '../types';

const SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'rb.gy',
  'is.gd',
  'shorturl.at',
  'cutt.ly',
  'tiny.cc',
  'ow.ly',
  'bit.do',
  'rebrand.ly',
]);

const SUSPICIOUS_TLDS = [
  '.xyz',
  '.top',
  '.click',
  '.loan',
  '.zip',
  '.mov',
  '.gq',
  '.ml',
  '.tk',
  '.cf',
  '.ga',
  '.buzz',
  '.rest',
  '.work',
  '.support',
  '.quest',
  '.cam',
  '.icu',
  '.monster',
  '.shop',
  '.sbs',
  '.cfd',
  '.vip',
  '.live',
];

const OFFICIAL_BRANDS: { keyword: string; officialDomains: string[]; label: string }[] = [
  { keyword: 'sbi', officialDomains: ['onlinesbi.sbi', 'sbi.co.in'], label: 'SBI' },
  { keyword: 'hdfc', officialDomains: ['hdfcbank.com', 'hdfcbank.net'], label: 'HDFC Bank' },
  { keyword: 'icici', officialDomains: ['icicibank.com'], label: 'ICICI Bank' },
  { keyword: 'axis', officialDomains: ['axisbank.com'], label: 'Axis Bank' },
  { keyword: 'kotak', officialDomains: ['kotak.com'], label: 'Kotak Bank' },
  { keyword: 'pnb', officialDomains: ['pnbindia.in'], label: 'PNB' },
  { keyword: 'paytm', officialDomains: ['paytm.com'], label: 'Paytm' },
  { keyword: 'phonepe', officialDomains: ['phonepe.com'], label: 'PhonePe' },
  { keyword: 'gpay', officialDomains: ['pay.google.com', 'google.com'], label: 'Google Pay' },
  { keyword: 'amazon', officialDomains: ['amazon.in', 'amazon.com'], label: 'Amazon' },
  { keyword: 'flipkart', officialDomains: ['flipkart.com'], label: 'Flipkart' },
  { keyword: 'whatsapp', officialDomains: ['whatsapp.com', 'wa.me'], label: 'WhatsApp' },
  { keyword: 'irctc', officialDomains: ['irctc.co.in'], label: 'IRCTC' },
  { keyword: 'uidai', officialDomains: ['uidai.gov.in'], label: 'UIDAI / Aadhaar' },
  { keyword: 'aadhaar', officialDomains: ['uidai.gov.in'], label: 'Aadhaar' },
  { keyword: 'incometax', officialDomains: ['incometax.gov.in'], label: 'Income Tax' },
  { keyword: 'epfo', officialDomains: ['epfindia.gov.in'], label: 'EPFO' },
  { keyword: 'indiapost', officialDomains: ['indiapost.gov.in'], label: 'India Post' },
  { keyword: 'paypal', officialDomains: ['paypal.com'], label: 'PayPal' },
  { keyword: 'netflix', officialDomains: ['netflix.com'], label: 'Netflix' },
];

const DANGEROUS_EXTENSIONS = ['.apk', '.exe', '.scr', '.bat', '.msi', '.cmd', '.vbs', '.dmg', '.zip'];

function toRisk(score: number): RiskLevel {
  if (score >= 60) return 'danger';
  if (score >= 28) return 'caution';
  return 'safe';
}

export function analyzeUrl(rawInput: string): UrlAnalysisResult {
  let candidate = rawInput.trim();
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `http://${candidate}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      normalizedUrl: rawInput.trim(),
      protocol: 'invalid',
      hostname: rawInput.trim(),
      pathname: '/',
      score: 75,
      risk: 'danger',
      summary: 'This link is malformed or contains unexpected characters that prevent safe parsing.',
      findings: [
        {
          id: 'syntax',
          label: 'Invalid URL format',
          detail: 'Attackers sometimes craft broken URLs to confuse browsers or hide the true destination.',
          status: 'fail',
          weight: 75,
        },
      ],
      recommendations: [
        'Do not click or open this link.',
        'Verify the official website directly by searching or typing the known address.',
      ],
      analyzedAt: new Date().toISOString(),
    };
  }

  const findings: CheckFinding[] = [];
  let score = 0;
  const host = parsed.hostname.toLowerCase();
  const full = `${host}${parsed.pathname}${parsed.search}`.toLowerCase();
  const isHttps = parsed.protocol === 'https:';

  if (isHttps) {
    findings.push({
      id: 'protocol',
      label: 'HTTPS encryption present',
      detail: 'Traffic is encrypted, though phishing sites also use free HTTPS certificates.',
      status: 'pass',
      weight: 0,
    });
  } else {
    score += 22;
    findings.push({
      id: 'protocol',
      label: 'Unencrypted HTTP connection',
      detail: 'Never enter passwords, bank details, or personal information on plain HTTP sites.',
      status: 'fail',
      weight: 22,
    });
  }

  const isIpHost = /^(\d{1,3}\.){3}\d{1,3}$/.test(host) || host.includes(':');
  if (isIpHost) {
    score += 36;
    findings.push({
      id: 'ip-host',
      label: 'Uses raw IP address instead of domain name',
      detail: 'Legitimate banks, shops, and government portals rarely send users to numeric IP links.',
      status: 'fail',
      weight: 36,
    });
  }

  if (rawInput.includes('@')) {
    score += 32;
    findings.push({
      id: 'at-trick',
      label: 'Contains "@" obfuscation character',
      detail: 'Everything before "@" may be ignored by browsers, masking the real destination server.',
      status: 'fail',
      weight: 32,
    });
  }

  if (host.includes('xn--')) {
    score += 34;
    findings.push({
      id: 'punycode',
      label: 'Punycode / look-alike international domain detected',
      detail: 'Attack domains use visually identical non-Latin characters to spoof trusted brands.',
      status: 'fail',
      weight: 34,
    });
  }

  if (SHORTENERS.has(host)) {
    score += 26;
    findings.push({
      id: 'shortener',
      label: 'Shortened link hides destination',
      detail: `Links via ${host} conceal the final site URL until you click them.`,
      status: 'warn',
      weight: 26,
    });
  }

  const matchedTld = SUSPICIOUS_TLDS.find((tld) => host.endsWith(tld));
  if (matchedTld) {
    score += 24;
    findings.push({
      id: 'tld',
      label: `High-risk top-level domain (${matchedTld})`,
      detail: `The ${matchedTld} ending is heavily abused for short-lived phishing and scam campaigns.`,
      status: 'warn',
      weight: 24,
    });
  }

  const isGovDomain = host.endsWith('.gov.in') || host.endsWith('.nic.in');
  if (isGovDomain) {
    score = Math.max(0, score - 12);
    findings.push({
      id: 'gov',
      label: 'Official Indian government domain suffix',
      detail: `Ends with ${host.endsWith('.gov.in') ? '.gov.in' : '.nic.in'}, reserved for verified government entities.`,
      status: 'pass',
      weight: 0,
    });
  }

  let spoofedBrand: string | null = null;
  for (const brand of OFFICIAL_BRANDS) {
    if (host.includes(brand.keyword)) {
      const isLegit = brand.officialDomains.some((d) => host === d || host.endsWith(`.${d}`));
      if (!isLegit) {
        spoofedBrand = brand.label;
        score += 42;
        findings.push({
          id: `brand-${brand.keyword}`,
          label: `Possible ${brand.label} impersonation`,
          detail: `Hostname references "${brand.keyword}", but does not belong to official domain(s): ${brand.officialDomains.join(', ')}.`,
          status: 'fail',
          weight: 42,
        });
        break;
      } else {
        findings.push({
          id: `brand-${brand.keyword}`,
          label: `Matches official ${brand.label} domain`,
          detail: `The host aligns with ${brand.officialDomains.join(' / ')}.`,
          status: 'pass',
          weight: 0,
        });
      }
    }
  }

  const subdomainCount = host.split('.').length - 2;
  if (subdomainCount >= 3) {
    score += 18;
    findings.push({
      id: 'subdomains',
      label: 'Excessive nested subdomains',
      detail: `Contains ${subdomainCount} subdomain levels, often used to push fake brand words to the left.`,
      status: 'warn',
      weight: 18,
    });
  }

  const hyphenCount = (host.match(/-/g) || []).length;
  if (hyphenCount >= 2) {
    score += 14;
    findings.push({
      id: 'hyphens',
      label: 'Multiple hyphens in hostname',
      detail: `Contains ${hyphenCount} hyphens; phishing kits often chain words like "verify-kyc-update".`,
      status: 'warn',
      weight: 14,
    });
  }

  const urgencyWords = [
    'kyc',
    'verify',
    'login',
    'update',
    'blocked',
    'suspend',
    'refund',
    'reward',
    'pan',
    'otp',
    'pin',
    'bonus',
    'claim',
    'challan',
    'bill',
    'account',
    'secure-check',
  ];
  const matchedKeywords = urgencyWords.filter((w) => full.includes(w));
  if (matchedKeywords.length >= 2 && !isGovDomain && !findings.some((f) => f.id.startsWith('brand-') && f.status === 'pass')) {
    score += 22;
    findings.push({
      id: 'keywords',
      label: 'Sensitive account/action keywords in URL',
      detail: `Detected terms: ${matchedKeywords.slice(0, 5).join(', ')}.`,
      status: 'warn',
      weight: 22,
    });
  }

  const dangerExt = DANGEROUS_EXTENSIONS.find((ext) => parsed.pathname.toLowerCase().endsWith(ext));
  if (dangerExt) {
    score += 38;
    findings.push({
      id: 'extension',
      label: `Direct executable or installer link (${dangerExt})`,
      detail: `Downloading ${dangerExt} files from unknown links is a primary way malware infects phones and PCs.`,
      status: 'fail',
      weight: 38,
    });
  }

  if (rawInput.length > 100) {
    score += 10;
    findings.push({
      id: 'length',
      label: 'Unusually long URL',
      detail: `Length is ${rawInput.length} characters, which can obscure the actual domain on mobile screens.`,
      status: 'warn',
      weight: 10,
    });
  }

  if (findings.every((f) => f.status === 'pass')) {
    findings.push({
      id: 'clean-structure',
      label: 'No common phishing patterns detected',
      detail: 'Hostname structure, length, and keywords appear orderly.',
      status: 'pass',
      weight: 0,
    });
  }

  score = Math.min(100, Math.max(0, score));
  const risk = toRisk(score);

  const summary =
    risk === 'danger'
      ? spoofedBrand
        ? `High risk: This URL appears to impersonate ${spoofedBrand} or deliver malicious content.`
        : 'High risk: Multiple strong phishing or malware indicators were detected in this link.'
      : risk === 'caution'
      ? 'Caution advised: Several unusual traits were found. Confirm the source before clicking.'
      : 'Low structural risk detected. Still avoid sharing sensitive credentials unless you navigated here intentionally.';

  const recommendations =
    risk === 'danger'
      ? [
          'Do not open this link or enter any password, PAN, card number, or OTP.',
          'Delete the message and block the sender.',
          'If you already clicked or entered details, contact your bank and dial 1930 immediately.',
        ]
      : risk === 'caution'
      ? [
          'Verify directly via the organization’s official app or typed homepage address.',
          'Avoid downloading files or entering login details through shortened or unfamiliar links.',
        ]
      : [
          'Confirm the spelling of the domain in your browser address bar before signing in.',
          'Remember that HTTPS alone does not guarantee trustworthiness.',
        ];

  return {
    normalizedUrl: parsed.href,
    protocol: parsed.protocol.replace(':', '').toUpperCase(),
    hostname: host,
    pathname: parsed.pathname || '/',
    score,
    risk,
    summary,
    findings,
    recommendations,
    analyzedAt: new Date().toISOString(),
  };
}

interface PatternRule {
  category: string;
  severity: 'warn' | 'fail';
  weight: number;
  explanation: string;
  regex: RegExp;
}

const MESSAGE_RULES: PatternRule[] = [
  {
    category: 'OTP / PIN / CVV Request',
    severity: 'fail',
    weight: 42,
    explanation: 'No legitimate bank, courier, or official agency will ever ask you to share an OTP, UPI PIN, or CVV.',
    regex: /\b(share|send|tell|give|forward|enter)\s+(the\s+)?(otp|pin|cvv|mpin|upi pin|code|verification code)\b|otp\s*(share|send|bhejo|सांगा|पाठवा)/gi,
  },
  {
    category: 'Digital Arrest / Law Enforcement Threat',
    severity: 'fail',
    weight: 45,
    explanation: 'Scammers impersonate Police, CBI, ED, or Customs over calls/messages to panic victims into transferring funds.',
    regex: /\b(digital arrest|cbi|enforcement directorate|customs|narcotics|money laundering|arrest warrant|illegal parcel|fedex parcel|supreme court|police notice)\b|अटक|वॉरंट|पोलीस नोटीस|गिरफ्तारी/gi,
  },
  {
    category: 'Account / SIM / Electricity Suspension Threat',
    severity: 'fail',
    weight: 30,
    explanation: 'Urgent threats that an account, SIM, or electricity line will be cut off tonight are classic KYC phishing triggers.',
    regex: /\b(account.{0,20}(blocked|suspended|deactivated|closed|frozen)|sim.{0,20}(block|deactivat|suspend)|electricity.{0,20}(disconnect|cut)|power.{0,15}disconnect|kyc.{0,20}(expire|update|pending|suspend)|pan.{0,20}(update|link|block))\b|खाते\s*बंद|सिम\s*बंद|वीज\s*कनेक्शन|बिजली\s*कटेगी|केवाईसी/gi,
  },
  {
    category: 'Remote Screen-Sharing App Request',
    severity: 'fail',
    weight: 40,
    explanation: 'Fraudsters use remote access tools to watch your screen and drain banking apps in real time.',
    regex: /\b(anydesk|teamviewer|quicksupport|rustdesk|airdroid|screen share|remote support|support app)\b/gi,
  },
  {
    category: 'APK / Sideloaded File Lure',
    severity: 'fail',
    weight: 40,
    explanation: 'Wedding invites, e-challans, bills, and bank updates are never legitimate .apk Android installer files.',
    regex: /(\.apk\b|install.{0,15}apk|download.{0,15}apk|wedding\s*invit|e-?challan.{0,20}apk)/gi,
  },
  {
    category: 'UPI Collect / Receive-Money Trick',
    severity: 'fail',
    weight: 38,
    explanation: 'Entering your UPI PIN or scanning a QR code strictly sends money OUT — it never credits money.',
    regex: /\b(enter.{0,15}pin.{0,20}receive|scan.{0,15}qr.{0,20}receive|accept.{0,15}collect.{0,20}refund|receive.{0,15}cashback.{0,20}pin)\b/gi,
  },
  {
    category: 'Urgency & Artificial Time Pressure',
    severity: 'warn',
    weight: 18,
    explanation: 'Scammers force immediate action so you do not pause to verify the claim with family or your bank.',
    regex: /\b(urgent|immediately|within\s+\d+\s*(hours?|hrs?|minutes?|mins?)|tonight|last warning|final notice|act now|expire[sd]?\s+today|right now|do not tell anyone)\b|त्वरित|तात्काळ|आजच|तुरंत|अंतिम चेतावनी/gi,
  },
  {
    category: 'Lottery, Reward & Guaranteed Return Lure',
    severity: 'warn',
    weight: 26,
    explanation: 'Unsolicited prize wins, instant loans, and guaranteed daily profits are standard bait for financial scams.',
    regex: /\b(congratulations|you\s+won|winner|lottery|kbc|jackpot|cashback|free\s+gift|reward\s+points|guaranteed\s+return|double\s+your\s+money|work\s+from\s+home.{0,20}\d{3,}|part[-\s]?time\s+job.{0,25}daily|pre[-\s]?approved\s+loan|like\s+youtube\s+videos)\b|अभिनंदन|बक्षीस|लॉटरी|बधाई|इनाम/gi,
  },
  {
    category: 'Secrecy / Call Diversion Request',
    severity: 'warn',
    weight: 20,
    explanation: 'Asking you to keep the matter secret or call an unverified personal mobile number isolates you from help.',
    regex: /\b(call\s+immediately|call\s+customer\s+care|do\s+not\s+disconnect|stay\s+on\s+call|keep\s+confidential|secret\s+account|safe\s+account|telegram\s+task|join\s+telegram)\b/gi,
  },
];

export function analyzeMessage(
  rawText: string,
  channel: 'sms' | 'whatsapp' | 'email' | 'call_transcript'
): MessageAnalysisResult {
  const text = rawText.trim();
  const indicators: MessageIndicator[] = [];
  let score = 0;

  for (const rule of MESSAGE_RULES) {
    const matches = Array.from(text.matchAll(rule.regex)).map((m) => m[0].trim());
    const uniqueMatches = Array.from(new Set(matches)).slice(0, 4);
    if (uniqueMatches.length > 0) {
      score += rule.weight;
      indicators.push({
        category: rule.category,
        severity: rule.severity,
        explanation: rule.explanation,
        matches: uniqueMatches,
      });
    }
  }

  const urlRegex = /(?:https?:\/\/|www\.)[^\s<>"{}|\\^`[\]]+|\b[a-z0-9-]+\.(?:xyz|top|click|loan|tk|ml|ga|cf|gq|zip|info|in|com|co\.in|net|org)\/[^\s<>"]*/gi;
  const rawUrls = Array.from(new Set(Array.from(text.matchAll(urlRegex)).map((m) => m[0]))).slice(0, 5);
  const extractedUrls = rawUrls.map((u) => {
    const res = analyzeUrl(u);
    return { url: u, score: res.score, risk: res.risk, hostname: res.hostname };
  });

  const highestUrlRisk = extractedUrls.reduce((max, u) => Math.max(max, u.score), 0);
  if (highestUrlRisk >= 55) {
    score += 28;
  } else if (highestUrlRisk >= 28) {
    score += 14;
  }

  const phoneRegex = /(?:\+91[-\s]?)?[6-9]\d{4}[-\s]?\d{5}\b|\b1800[-\s]?\d{3}[-\s]?\d{3,4}\b/g;
  const extractedPhones = Array.from(new Set(Array.from(text.matchAll(phoneRegex)).map((m) => m[0].trim()))).slice(0, 5);

  if (extractedPhones.length > 0 && indicators.length > 0) {
    score += 10;
  }

  score = Math.min(100, score);
  const risk = toRisk(score);

  const summary =
    risk === 'danger'
      ? `High risk: This ${channel.replace('_', ' ')} message strongly resembles an active scam or phishing attempt.`
      : risk === 'caution'
      ? 'Caution advised: Suspicious persuasion or unverified contact cues were detected.'
      : 'Low scam signal detected. Still avoid clicking unexpected links or sharing private codes.';

  const recommendations =
    risk === 'danger'
      ? [
          'Do not reply, call back listed numbers, tap any link, or download attachments.',
          'Block and report the sender inside SMS/WhatsApp and on Sanchar Saathi (Chakshu).',
          'Warn family members if this is a viral forward or impersonation message.',
          'If money or account details were shared, call 1930 immediately.',
        ]
      : risk === 'caution'
      ? [
          'Verify independently using the official app or helpline printed on your bank card.',
          'Pause before acting — genuine organizations give reasonable written notice.',
        ]
      : [
          'Even calm messages can come from hacked friend accounts; confirm unusual money requests by phone.',
        ];

  return {
    channel,
    score,
    risk,
    summary,
    indicators,
    extractedUrls,
    extractedPhones,
    recommendations,
    analyzedAt: new Date().toISOString(),
  };
}

export function analyzeApp(
  appName: string,
  packageName: string,
  source: AppSource,
  permissionIds: string[]
): AppAnalysisResult {
  const cleanName = appName.trim() || 'Unknown App';
  const cleanPkg = packageName.trim().toLowerCase();
  const findings: CheckFinding[] = [];
  let score = 0;

  const sourceRiskMap: Record<AppSource, { weight: number; label: string; detail: string; status: 'pass' | 'warn' | 'fail' }> = {
    official_store: {
      weight: 0,
      label: 'Installed from Official App Store',
      detail: 'Store screening reduces risk, though you should still review permissions and developer reputation.',
      status: 'pass',
    },
    third_party_store: {
      weight: 22,
      label: 'Downloaded from third-party store',
      detail: 'Unofficial stores host repackaged apps that may inject adware or credential stealers.',
      status: 'warn',
    },
    direct_apk_web: {
      weight: 34,
      label: 'Direct APK download from website',
      detail: 'Bypassing official app stores disables automatic security verification.',
      status: 'fail',
    },
    whatsapp_telegram: {
      weight: 42,
      label: 'Received as APK via WhatsApp / Telegram',
      detail: 'A leading delivery channel for banking trojans, fake invites, and spyware.',
      status: 'fail',
    },
    sms_link: {
      weight: 44,
      label: 'Installed through an SMS link',
      detail: 'Strong indicator of KYC, e-challan, or electricity bill malware campaigns.',
      status: 'fail',
    },
    unknown: {
      weight: 20,
      label: 'Install source unknown',
      detail: 'Always confirm the verified developer and original store listing.',
      status: 'warn',
    },
  };

  const sInfo = sourceRiskMap[source];
  score += sInfo.weight;
  findings.push({
    id: 'source',
    label: sInfo.label,
    detail: sInfo.detail,
    status: sInfo.status,
    weight: sInfo.weight,
  });

  const lowerName = cleanName.toLowerCase();
  const riskyNameWords = ['kyc', 'apk', 'invite', 'wedding', 'challan', 'mod', 'crack', 'free', 'loan', 'update', 'reward', 'bonus', 'bill', 'support', 'cash'];
  const nameHits = riskyNameWords.filter((w) => lowerName.includes(w));
  if (nameHits.length > 0 && source !== 'official_store') {
    const w = Math.min(24, nameHits.length * 12);
    score += w;
    findings.push({
      id: 'app-name',
      label: 'Common lure keywords in app name',
      detail: `Detected term(s): ${nameHits.join(', ')}. Malicious APKs disguise themselves as utilities, loans, or documents.`,
      status: 'warn',
      weight: w,
    });
  }

  if (cleanPkg) {
    const looksValidPkg = /^[a-z][a-z0-9_]*(\.[a-z0-9_]+){2,}$/.test(cleanPkg);
    if (!looksValidPkg) {
      score += 14;
      findings.push({
        id: 'pkg-format',
        label: 'Unusual package identifier format',
        detail: `"${cleanPkg}" does not follow standard reverse-domain naming (e.g., com.company.app).`,
        status: 'warn',
        weight: 14,
      });
    } else if (/(update|kyc|hack|mod|crack|clone|spy|steal|fake)/.test(cleanPkg)) {
      score += 22;
      findings.push({
        id: 'pkg-keywords',
        label: 'Suspicious terms inside package name',
        detail: `Package "${cleanPkg}" contains words rarely used by legitimate publishers.`,
        status: 'fail',
        weight: 22,
      });
    } else {
      findings.push({
        id: 'pkg-format',
        label: 'Standard package identifier structure',
        detail: `"${cleanPkg}" follows normal Android naming conventions.`,
        status: 'pass',
        weight: 0,
      });
    }
  }

  const selectedPermissions = APP_PERMISSIONS.filter((p) => permissionIds.includes(p.id));
  const has = (id: string) => permissionIds.includes(id);

  let permScore = 0;
  for (const p of selectedPermissions) {
    permScore += Math.round(p.riskWeight * 0.55);
  }
  score += Math.min(48, permScore);

  const dangerousCombos: { title: string; detail: string }[] = [];

  if ((has('READ_SMS') || has('RECEIVE_SMS') || has('BIND_NOTIFICATION_LISTENER_SERVICE')) && has('INTERNET')) {
    dangerousCombos.push({
      title: 'OTP Interception & Exfiltration Vector',
      detail: 'Can read incoming banking OTPs from SMS or notifications and forward them silently to an attacker’s server.',
    });
    score += 20;
  }

  if (has('BIND_ACCESSIBILITY_SERVICE') && (has('SYSTEM_ALERT_WINDOW') || has('INTERNET'))) {
    dangerousCombos.push({
      title: 'Banking Overlay & Screen Takeover Pattern',
      detail: 'Accessibility access combined with overlays enables fake login prompts and automated unauthorized taps.',
    });
    score += 24;
  }

  if (has('READ_CONTACTS') && (has('READ_CALL_LOG') || has('READ_MEDIA_IMAGES'))) {
    dangerousCombos.push({
      title: 'Predatory Loan / Extortion Harvesting Profile',
      detail: 'Collects contact lists and personal photos, matching abusive instant-loan and blackmail app behavior.',
    });
    score += 20;
  }

  if (has('REQUEST_INSTALL_PACKAGES') && has('INTERNET')) {
    dangerousCombos.push({
      title: 'Secondary Malware Dropper Capability',
      detail: 'Can silently fetch and prompt installation of additional hidden malicious APKs.',
    });
    score += 18;
  }

  if (has('BIND_DEVICE_ADMIN')) {
    dangerousCombos.push({
      title: 'Anti-Uninstall Lockout Risk',
      detail: 'Device Admin privileges prevent easy removal from the home screen if the app turns hostile.',
    });
    score += 16;
  }

  if (selectedPermissions.length === 0) {
    findings.push({
      id: 'no-perms',
      label: 'No permissions selected',
      detail: 'Select the permissions listed under App Info → Permissions for a deeper audit.',
      status: 'pass',
      weight: 0,
    });
  } else {
    const highRiskCount = selectedPermissions.filter((p) => p.riskWeight >= 20).length;
    findings.push({
      id: 'perms-summary',
      label: `${selectedPermissions.length} permission(s) audited (${highRiskCount} high-sensitivity)`,
      detail:
        highRiskCount > 0
          ? 'High-sensitivity permissions should only be granted to trusted, core system or banking apps.'
          : 'No high-sensitivity financial or spyware permissions were selected.',
      status: highRiskCount >= 2 ? 'fail' : highRiskCount === 1 ? 'warn' : 'pass',
      weight: 0,
    });
  }

  score = Math.min(100, score);
  const risk = toRisk(score);

  const threatProfile =
    dangerousCombos.length > 0
      ? dangerousCombos[0].title
      : risk === 'danger'
      ? 'High-Risk Untrusted Application'
      : risk === 'caution'
      ? 'Elevated Privacy Exposure'
      : 'Low Risk Profile';

  const summary =
    risk === 'danger'
      ? `"${cleanName}" displays strong malicious or predatory app warning signs. Do not install or grant permissions.`
      : risk === 'caution'
      ? `"${cleanName}" requests sensitive access or comes from a non-standard source. Review carefully.`
      : `"${cleanName}" shows minimal risk indicators based on the provided source and permissions.`;

  const recommendations =
    risk === 'danger'
      ? [
          'Do not install this APK. If already installed, turn off Wi-Fi/mobile data immediately.',
          'Revoke Device Admin and Accessibility access in phone Settings before uninstalling.',
          'Run Google Play Protect scan and change banking/UPI passwords from a safe device.',
          'Dial 1930 immediately if you notice unauthorized transactions.',
        ]
      : risk === 'caution'
      ? [
          'Check if a verified version exists directly on Google Play Store or Apple App Store.',
          'Deny unnecessary permissions like SMS, Contacts, and Accessibility Service.',
        ]
      : [
          'Keep automatic app updates and Google Play Protect enabled.',
          'Periodically review unused apps and revoke background permissions.',
        ];

  return {
    appName: cleanName,
    packageName: cleanPkg || 'Not provided',
    source,
    score,
    risk,
    threatProfile,
    summary,
    selectedPermissions,
    dangerousCombos,
    findings,
    recommendations,
    analyzedAt: new Date().toISOString(),
  };
}

export function analyzePayment(input: PaymentCheckInput): PaymentAnalysisResult {
  const findings: CheckFinding[] = [];
  let score = 0;

  if (input.direction === 'receive' && input.askedForPinOrOtp) {
    score += 65;
    findings.push({
      id: 'receive-pin',
      label: 'Critical trap: Asked for PIN or OTP to receive money',
      detail: 'You NEVER enter a UPI PIN, scan a QR code, or read an OTP to receive money. Doing so debits your account.',
      status: 'fail',
      weight: 65,
    });
  } else if (input.askedForPinOrOtp && (input.callerOnLine || input.viaUnknownLink)) {
    score += 48;
    findings.push({
      id: 'share-otp',
      label: 'Unsafe credential request during active call/link',
      detail: 'Never share your OTP, CVV, or UPI PIN with a caller or on a page reached via SMS/WhatsApp link.',
      status: 'fail',
      weight: 48,
    });
  } else {
    findings.push({
      id: 'pin-ok',
      label: 'No suspicious PIN/OTP sharing flagged',
      detail: 'Always enter PIN only directly inside your trusted official payment app.',
      status: 'pass',
      weight: 0,
    });
  }

  if (input.remoteAppInstalled) {
    score += 50;
    findings.push({
      id: 'remote-app',
      label: 'Remote screen-sharing app active',
      detail: 'Uninstall AnyDesk / TeamViewer / QuickSupport before opening any banking or UPI app.',
      status: 'fail',
      weight: 50,
    });
  }

  if (input.urgencyOrThreat) {
    score += 30;
    findings.push({
      id: 'urgency',
      label: 'Caller or sender creating panic / urgency',
      detail: 'Deadlines, threats, and emotional pressure are primary tactics used to override your judgment.',
      status: 'fail',
      weight: 30,
    });
  }

  if (input.viaUnknownLink) {
    score += 26;
    findings.push({
      id: 'unknown-link',
      label: 'Payment initiated from an unsolicited link',
      detail: 'Phishing links imitate real checkout gateways to harvest cards and UPI approvals.',
      status: 'warn',
      weight: 26,
    });
  }

  if (input.callerOnLine) {
    score += 20;
    findings.push({
      id: 'caller',
      label: 'Strangers guiding transaction over a phone call',
      detail: 'Disconnect the call and verify the request independently with someone you trust.',
      status: 'warn',
      weight: 20,
    });
  }

  const numericAmount = Number(input.amount.replace(/[^0-9.]/g, '')) || 0;
  if (numericAmount >= 25000 && !input.verifiedMerchant) {
    score += 18;
    findings.push({
      id: 'high-value',
      label: `High-value transfer (₹${numericAmount.toLocaleString('en-IN')}) to unverified party`,
      detail: 'Confirm the beneficiary’s bank name through a second channel before transferring large amounts.',
      status: 'warn',
      weight: 18,
    });
  }

  if (!input.verifiedMerchant) {
    score += 10;
    findings.push({
      id: 'merchant',
      label: 'Payee identity not independently verified',
      detail: 'Always cross-check the registered banking name shown right before confirming payment.',
      status: 'warn',
      weight: 10,
    });
  } else {
    findings.push({
      id: 'merchant',
      label: 'Merchant or payee marked as verified',
      detail: 'Still confirm the exact rupee amount on screen before approving.',
      status: 'pass',
      weight: 0,
    });
  }

  if (input.payeeIdentifier.trim()) {
    const payee = input.payeeIdentifier.trim().toLowerCase();
    if (input.method === 'upi' && payee.includes('@')) {
      if (/(refund|support|kyc|care|helpdesk|cashback|offer)/.test(payee)) {
        score += 32;
        findings.push({
          id: 'vpa-risk',
          label: 'Deceptive words inside UPI ID',
          detail: `"${input.payeeIdentifier}" contains support/refund keywords frequently used in impersonation VPAs.`,
          status: 'fail',
          weight: 32,
        });
      }
    } else if (/^https?:\/\//i.test(payee) || payee.includes('.')) {
      const urlCheck = analyzeUrl(payee);
      if (urlCheck.risk !== 'safe') {
        score += Math.round(urlCheck.score * 0.45);
        findings.push({
          id: 'payee-url',
          label: `Checkout link risk: ${urlCheck.hostname}`,
          detail: urlCheck.summary,
          status: urlCheck.risk === 'danger' ? 'fail' : 'warn',
          weight: Math.round(urlCheck.score * 0.45),
        });
      }
    }
  }

  score = Math.min(100, score);
  const risk = toRisk(score);

  const verdict =
    risk === 'danger'
      ? 'Stop — Do Not Proceed With This Transaction'
      : risk === 'caution'
      ? 'Pause & Independently Verify Before Paying'
      : 'Appears Lower Risk — Complete Final Visual Check';

  const summary =
    risk === 'danger'
      ? 'This payment scenario contains severe fraud indicators that commonly result in immediate, irreversible financial loss.'
      : risk === 'caution'
      ? 'One or more risk conditions are active. Take 60 seconds to double-check the recipient and amount.'
      : 'No critical scam flags were triggered. Keep your PIN private and inspect the recipient name carefully.';

  const checklist = [
    'Confirm you are sending money (not accidentally approving a collect request labeled as refund).',
    'Verify the exact legal banking name displayed before typing your PIN.',
    'Confirm no unknown caller is instructing you step by step.',
    'Ensure no remote-access app (AnyDesk, TeamViewer) is installed on your phone.',
    'Check the amount carefully — extra zeros are easy to miss in a hurry.',
  ];

  return {
    score,
    risk,
    verdict,
    summary,
    findings,
    checklist,
    analyzedAt: new Date().toISOString(),
  };
}

const COMMON_PASSWORDS = new Set([
  'password',
  '123456',
  '12345678',
  '123456789',
  '1234567890',
  'qwerty',
  'qwerty123',
  'admin',
  'welcome',
  'india123',
  'abc123',
  'letmein',
  'iloveyou',
  'pass1234',
  'password123',
  'mumbai123',
  'pune123',
]);

function formatCrackTime(entropyBits: number): string {
  // Assume modern offline GPU cluster trying ~10^10 guesses/sec
  const guessesPerSec = 1e10;
  const seconds = Math.pow(2, Math.max(0, entropyBits - 1)) / guessesPerSec;
  if (seconds < 1) return 'Instant (< 1 second)';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 86400 * 30) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 86400 * 365) return `${Math.round(seconds / (86400 * 30))} months`;
  const years = seconds / (86400 * 365);
  if (years < 1000) return `${Math.round(years)} years`;
  if (years < 1e6) return `${Math.round(years / 1000)} thousand years`;
  if (years < 1e9) return `${Math.round(years / 1e6)} million years`;
  return 'Billions of years';
}

export function analyzePassword(password: string): PasswordAnalysisResult {
  const length = password.length;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);

  let charset = 0;
  if (hasLower) charset += 26;
  if (hasUpper) charset += 26;
  if (hasNumber) charset += 10;
  if (hasSymbol) charset += 32;

  let rawEntropy = charset > 0 ? length * Math.log2(charset) : 0;
  const issues: string[] = [];
  const tips: string[] = [];
  const lower = password.toLowerCase();

  if (length === 0) {
    return {
      length: 0,
      entropyBits: 0,
      score: 0,
      strength: 'very_weak',
      crackTimeLabel: '—',
      hasLower: false,
      hasUpper: false,
      hasNumber: false,
      hasSymbol: false,
      issues: [],
      tips: ['Use at least 12–16 characters combining unrelated words or mixed character types.'],
    };
  }

  if (COMMON_PASSWORDS.has(lower)) {
    rawEntropy = Math.min(rawEntropy, 10);
    issues.push('Appears in top breached password lists and would be cracked almost instantly.');
  }

  if (length < 8) {
    issues.push('Too short — fewer than 8 characters can be brute-forced quickly.');
    tips.push('Extend the password to at least 12 characters (16+ for banking and primary email).');
  } else if (length < 12) {
    tips.push('Adding 4–6 more characters multiplies cracking difficulty exponentially.');
  }

  if (/(.)\1{2,}/.test(password)) {
    rawEntropy -= 12;
    issues.push('Contains repeated characters (like "aaa" or "111"), reducing unpredictability.');
  }

  if (/(012|123|234|345|456|567|678|789|abc|bcd|cde|qwerty|asdf|zxcv)/i.test(password)) {
    rawEntropy -= 14;
    issues.push('Contains predictable keyboard or numeric sequences.');
  }

  if (/(19\d\d|20[0-3]\d)/.test(password)) {
    rawEntropy -= 8;
    issues.push('Includes a year pattern — avoid birth years or anniversaries.');
  }

  if (!hasUpper) tips.push('Add uppercase letters to widen the character set.');
  if (!hasLower) tips.push('Include lowercase letters for balance.');
  if (!hasNumber) tips.push('Mix in unexpected digits (not at the very end).');
  if (!hasSymbol) tips.push('Include a symbol such as !, #, %, &, or *.');

  if (tips.length === 0) {
    tips.push('Use a unique password for every account and enable two-factor authentication (2FA).');
  }

  const entropyBits = Math.max(0, Math.round(rawEntropy));
  const score = Math.min(100, Math.round((entropyBits / 92) * 100));

  let strength: PasswordAnalysisResult['strength'] = 'very_weak';
  if (score >= 80) strength = 'very_strong';
  else if (score >= 62) strength = 'strong';
  else if (score >= 42) strength = 'fair';
  else if (score >= 22) strength = 'weak';

  return {
    length,
    entropyBits,
    score,
    strength,
    crackTimeLabel: formatCrackTime(entropyBits),
    hasLower,
    hasUpper,
    hasNumber,
    hasSymbol,
    issues,
    tips,
  };
}

const WORD_LIST = [
  'river', 'granite', 'lantern', 'banyan', 'compass', 'pebble', 'meadow', 'monsoon',
  'harbor', 'canyon', 'cedar', 'copper', 'window', 'beacon', 'orchard', 'horizon',
  'summit', 'timber', 'sparrow', 'violet', 'amber', 'forest', 'marble', 'bridge',
  'canvas', 'glacier', 'planet', 'quartz', 'silver', 'temple', 'velvet', 'willow',
  'breeze', 'circle', 'falcon', 'garden', 'island', 'jasper', 'kettle', 'lotus',
];

function randomInt(max: number): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

export function generateStrongPassword(
  mode: 'random' | 'passphrase',
  length = 16,
  includeSymbols = true
): string {
  if (mode === 'passphrase') {
    const words: string[] = [];
    for (let i = 0; i < 4; i++) {
      const w = WORD_LIST[randomInt(WORD_LIST.length)];
      words.push(i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w);
    }
    const num = 10 + randomInt(89);
    return `${words.join('-')}-${num}`;
  }

  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const nums = '23456789';
  const syms = '!@#$%^&*_-+=';
  const pool = lower + upper + nums + (includeSymbols ? syms : '');

  const chars: string[] = [
    lower[randomInt(lower.length)],
    upper[randomInt(upper.length)],
    nums[randomInt(nums.length)],
  ];
  if (includeSymbols) chars.push(syms[randomInt(syms.length)]);

  while (chars.length < Math.max(10, Math.min(32, length))) {
    chars.push(pool[randomInt(pool.length)]);
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }
  return chars.join('');
}
