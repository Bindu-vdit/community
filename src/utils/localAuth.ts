import type { LocalAccountRecord, LocalSession } from '../types';

const ACCOUNTS_KEY = 'cybershield_local_accounts_v1';
const SESSION_KEY = 'cybershield_local_session_v1';

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hashPassword(password: string, saltHex: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${saltHex}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return toHex(new Uint8Array(digest));
}

function loadAccounts(): LocalAccountRecord[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: LocalAccountRecord[]): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function loadLocalSession(): LocalSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LocalSession;
    return parsed?.email ? parsed : null;
  } catch {
    return null;
  }
}

export function signOutLocalAccount(): void {
  localStorage.removeItem(SESSION_KEY);
}

export async function registerLocalAccount(
  displayName: string,
  email: string,
  password: string
): Promise<LocalSession> {
  const normalizedEmail = email.trim().toLowerCase();
  const trimmedName = displayName.trim();

  if (trimmedName.length < 2) {
    throw new Error('Please enter a name of at least 2 characters.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (password.length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }

  const accounts = loadAccounts();
  if (accounts.some((acc) => acc.email === normalizedEmail)) {
    throw new Error('An account with this email already exists on this browser.');
  }

  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const saltHex = toHex(saltBytes);
  const passwordHashHex = await hashPassword(password, saltHex);

  const record: LocalAccountRecord = {
    email: normalizedEmail,
    displayName: trimmedName,
    saltHex,
    passwordHashHex,
    createdAt: new Date().toISOString(),
  };

  saveAccounts([...accounts, record]);

  const session: LocalSession = {
    email: record.email,
    displayName: record.displayName,
    signedInAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function signInLocalAccount(
  email: string,
  password: string
): Promise<LocalSession> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !password) {
    throw new Error('Please enter both your email and password.');
  }

  const accounts = loadAccounts();
  const existing = accounts.find((acc) => acc.email === normalizedEmail);
  if (!existing) {
    throw new Error('No local account found for this email on this browser.');
  }

  const candidateHash = await hashPassword(password, existing.saltHex);
  if (candidateHash !== existing.passwordHashHex) {
    throw new Error('Incorrect password. Please try again.');
  }

  const session: LocalSession = {
    email: existing.email,
    displayName: existing.displayName,
    signedInAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}
