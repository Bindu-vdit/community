import type { ComplaintDraft, FeedbackEntry, LanguageCode, ScanHistoryItem, UserProfile } from '../types';

const KEYS = {
  lang: 'cybershield_lang',
  theme: 'cybershield_theme',
  scans: 'cybershield_scans',
  drafts: 'cybershield_complaint_drafts',
  feedback: 'cybershield_feedback',
  profile: 'cybershield_profile',
};

const LEGACY_KEYS = {
  lang: 'kavach_lang',
  scans: 'kavach_scans',
  drafts: 'kavach_complaint_drafts',
  feedback: 'kavach_feedback',
};

function readJson<T>(key: string, fallback: T, legacyKey?: string): T {
  try {
    const raw = localStorage.getItem(key) ?? (legacyKey ? localStorage.getItem(legacyKey) : null);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const DEFAULT_PROFILE: UserProfile = {
  fullName: '',
  email: '',
  phone: '',
  cityState: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  avatarColor: '#1d4ed8',
  habits: {
    email2FA: false,
    whatsappPin: false,
    upiScreenLock: false,
    playProtect: false,
    simLockPin: false,
    saved1930: false,
    uniquePasswords: false,
    unknownAppsBlocked: false,
  },
  updatedAt: '',
};

export function loadLanguage(): LanguageCode {
  const val = readJson<LanguageCode>(KEYS.lang, 'en', LEGACY_KEYS.lang);
  const valid: LanguageCode[] = ['en', 'mr', 'hi', 'gu', 'ta', 'te', 'kn', 'bn'];
  return valid.includes(val) ? val : 'en';
}

export function saveLanguage(lang: LanguageCode): void {
  writeJson(KEYS.lang, lang);
}

export function loadTheme(): 'light' | 'dark' {
  const val = readJson<'light' | 'dark'>(KEYS.theme, 'dark');
  return val === 'light' ? 'light' : 'dark';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  writeJson(KEYS.theme, theme);
}

export function loadScans(): ScanHistoryItem[] {
  return readJson<ScanHistoryItem[]>(KEYS.scans, [], LEGACY_KEYS.scans);
}

export function appendScan(item: Omit<ScanHistoryItem, 'id' | 'timestamp'>): ScanHistoryItem[] {
  const next: ScanHistoryItem[] = [
    {
      ...item,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
    },
    ...loadScans(),
  ].slice(0, 40);
  writeJson(KEYS.scans, next);
  return next;
}

export function clearScans(): void {
  writeJson(KEYS.scans, []);
}

export function loadDrafts(): ComplaintDraft[] {
  return readJson<ComplaintDraft[]>(KEYS.drafts, [], LEGACY_KEYS.drafts);
}

export function saveDraft(draft: ComplaintDraft): ComplaintDraft[] {
  const next = [draft, ...loadDrafts()].slice(0, 25);
  writeJson(KEYS.drafts, next);
  return next;
}

export function deleteDraft(id: string): ComplaintDraft[] {
  const next = loadDrafts().filter((d) => d.id !== id);
  writeJson(KEYS.drafts, next);
  return next;
}

export function updateDraftStatus(
  id: string,
  status: NonNullable<ComplaintDraft['status']>
): ComplaintDraft[] {
  const next = loadDrafts().map((d) => (d.id === id ? { ...d, status } : d));
  writeJson(KEYS.drafts, next);
  return next;
}

export function loadFeedback(): FeedbackEntry[] {
  return readJson<FeedbackEntry[]>(KEYS.feedback, [], LEGACY_KEYS.feedback);
}

export function saveFeedback(entry: FeedbackEntry): FeedbackEntry[] {
  const next = [entry, ...loadFeedback()].slice(0, 50);
  writeJson(KEYS.feedback, next);
  return next;
}

export function loadProfile(): UserProfile {
  const saved = readJson<Partial<UserProfile>>(KEYS.profile, {});
  return {
    ...DEFAULT_PROFILE,
    ...saved,
    habits: {
      ...DEFAULT_PROFILE.habits,
      ...(saved.habits || {}),
    },
  };
}

export function saveProfile(profile: UserProfile): UserProfile {
  const next: UserProfile = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  writeJson(KEYS.profile, next);
  return next;
}

export function resetProfile(): UserProfile {
  writeJson(KEYS.profile, DEFAULT_PROFILE);
  return DEFAULT_PROFILE;
}
