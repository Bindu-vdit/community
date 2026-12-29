export type LanguageCode = 'en' | 'mr' | 'hi' | 'gu' | 'ta' | 'te' | 'kn' | 'bn';

export type NavTab =
  | 'overview'
  | 'url'
  | 'app'
  | 'payment'
  | 'password'
  | 'otp'
  | 'awareness'
  | 'helplines'
  | 'complaints'
  | 'feedback'
  | 'profile'
  | 'monitor'
  | 'ip'
  | 'admin'
  | 'about';

export type RiskLevel = 'safe' | 'caution' | 'danger';

export interface CheckFinding {
  id: string;
  label: string;
  detail: string;
  status: 'pass' | 'warn' | 'fail';
  weight: number;
}

export interface UrlAnalysisResult {
  normalizedUrl: string;
  protocol: string;
  hostname: string;
  pathname: string;
  score: number; // 0 (safe) to 100 (critical risk)
  risk: RiskLevel;
  summary: string;
  findings: CheckFinding[];
  recommendations: string[];
  analyzedAt: string;
}

export interface MessageIndicator {
  category: string;
  severity: 'warn' | 'fail';
  explanation: string;
  matches: string[];
}

export interface MessageAnalysisResult {
  channel: 'sms' | 'whatsapp' | 'email' | 'call_transcript';
  score: number;
  risk: RiskLevel;
  summary: string;
  indicators: MessageIndicator[];
  extractedUrls: { url: string; score: number; risk: RiskLevel; hostname: string }[];
  extractedPhones: string[];
  recommendations: string[];
  analyzedAt: string;
}

export type AppSource = 'official_store' | 'third_party_store' | 'direct_apk_web' | 'whatsapp_telegram' | 'sms_link' | 'unknown';

export interface AppPermissionDef {
  id: string;
  label: string;
  group: 'sensitive' | 'financial' | 'spyware' | 'system' | 'normal';
  riskWeight: number;
  description: string;
}

export interface AppAnalysisResult {
  appName: string;
  packageName: string;
  source: AppSource;
  score: number;
  risk: RiskLevel;
  threatProfile: string;
  summary: string;
  selectedPermissions: AppPermissionDef[];
  dangerousCombos: { title: string; detail: string }[];
  findings: CheckFinding[];
  recommendations: string[];
  analyzedAt: string;
}

export type PaymentMethod = 'upi' | 'qr' | 'card' | 'netbanking' | 'bank_transfer';

export interface PaymentCheckInput {
  method: PaymentMethod;
  direction: 'pay' | 'receive';
  amount: string;
  payeeIdentifier: string;
  askedForPinOrOtp: boolean;
  callerOnLine: boolean;
  urgencyOrThreat: boolean;
  remoteAppInstalled: boolean;
  verifiedMerchant: boolean;
  viaUnknownLink: boolean;
}

export interface PaymentAnalysisResult {
  score: number;
  risk: RiskLevel;
  verdict: string;
  summary: string;
  findings: CheckFinding[];
  checklist: string[];
  analyzedAt: string;
}

export interface PasswordAnalysisResult {
  length: number;
  entropyBits: number;
  score: number; // 0 (weak) to 100 (very strong)
  strength: 'very_weak' | 'weak' | 'fair' | 'strong' | 'very_strong';
  crackTimeLabel: string;
  hasLower: boolean;
  hasUpper: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  issues: string[];
  tips: string[];
}

export interface ScanHistoryItem {
  id: string;
  type: 'url' | 'message' | 'app' | 'payment';
  target: string;
  score: number;
  risk: RiskLevel;
  timestamp: string;
}

export type IncidentStatus = 'open' | 'investigating' | 'resolved';

export interface ComplaintDraft {
  id: string;
  fraudCategoryId: string;
  fraudTitle: string;
  fullName: string;
  phone: string;
  incidentDate: string;
  amountLost: string;
  platform: string;
  suspectContact: string;
  transactionRef: string;
  description: string;
  createdAt: string;
  status?: IncidentStatus;
  severity?: 'Low' | 'Medium' | 'High' | 'Critical';
}

export type FeedbackCategory = 'usability' | 'accuracy' | 'language' | 'feature' | 'bug';

export interface FeedbackEntry {
  id: string;
  name: string;
  email: string;
  rating: number;
  category: FeedbackCategory;
  languageUsed: LanguageCode;
  message: string;
  createdAt: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  cityState: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  avatarColor: string;
  habits: {
    email2FA: boolean;
    whatsappPin: boolean;
    upiScreenLock: boolean;
    playProtect: boolean;
    simLockPin: boolean;
    saved1930: boolean;
    uniquePasswords: boolean;
    unknownAppsBlocked: boolean;
  };
  updatedAt: string;
}

export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface ThreatAlert {
  id: string;
  title: string;
  category: 'Phishing' | 'Login Anomaly' | 'Network Spike' | 'Malware Pattern' | 'IP Activity' | 'User Report';
  sourceIp: string;
  severity: AlertSeverity;
  timestamp: string;
  detail: string;
  simulated: boolean;
  read: boolean;
}

export interface IpGeoLookup {
  country?: string;
  region?: string;
  city?: string;
  isp?: string;
  org?: string;
  asn?: string;
  timezone?: string;
}

export interface IpAnalysisResult {
  input: string;
  valid: boolean;
  version: 'IPv4' | 'IPv6' | 'invalid';
  classification: string;
  isPublic: boolean;
  score: number;
  risk: RiskLevel;
  summary: string;
  findings: CheckFinding[];
  recommendations: string[];
  geo?: IpGeoLookup;
}
export interface AiAnalysisResult {
  riskLevel: RiskLevel;
  riskScore: number;
  summary: string;
  indicators: string[];
  recommendations: string[];
  personalizedTip: string;
}

export interface LocalAccountRecord {
  email: string;
  displayName: string;
  saltHex: string;
  passwordHashHex: string;
  createdAt: string;
}

export interface LocalSession {
  email: string;
  displayName: string;
  signedInAt: string;
}
