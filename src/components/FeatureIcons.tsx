import type { NavTab } from '../types';

interface IconProps {
  className?: string;
}

export function OverviewEmblemIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="10" height="10" rx="2.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" />
      <rect x="15" y="3" width="10" height="6" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="15" y="11" width="10" height="14" rx="2.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="15" width="10" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function UrlShieldIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="12.5" cy="12.5" r="8.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4.5 12.5H20.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="12.5" cy="12.5" rx="3.8" ry="8.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="20.5" cy="20.5" r="4.2" className="fill-white dark:fill-[#060c1a]" stroke="#3b82f6" strokeWidth="1.7" />
      <path d="M23.6 23.6L25.8 25.8" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MessageRadarIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 7.5C4 5.84 5.34 4.5 7 4.5H21C22.66 4.5 24 5.84 24 7.5V17.5C24 19.16 22.66 20.5 21 20.5H11L5.5 24.5V20.5H7C5.34 20.5 4 19.16 4 17.5V7.5Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M8.5 10.5H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8.5 14.5H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19 8.8V13.2" stroke="#f59e0b" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="19" cy="16" r="1.05" fill="#f59e0b" />
    </svg>
  );
}

export function AppAuditIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="4" width="14" height="20" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11.5 14L13.6 16.2L17.2 11.8" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 8.5V6.5C4 5.4 4.9 4.5 6 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24 8.5V6.5C24 5.4 23.1 4.5 22 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M4 19.5V21.5C4 22.6 4.9 23.5 6 23.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24 19.5V21.5C24 22.6 23.1 23.5 22 23.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="14" cy="20.5" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function PaymentLockIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="6" width="20" height="14" rx="2.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 10.5H23" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.5 15.5H10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="17" y="14.5" width="8" height="7" rx="1.8" className="fill-white dark:fill-[#060c1a]" stroke="#10b981" strokeWidth="1.6" />
      <path d="M19 14.5V12.8C19 11.7 19.9 10.8 21 10.8C22.1 10.8 23 11.7 23 12.8V14.5" stroke="#10b981" strokeWidth="1.6" />
    </svg>
  );
}

export function PasswordVaultIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 3L23.5 8.5V19.5L14 25L4.5 19.5V8.5L14 3Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="11.5" r="2.7" stroke="#3b82f6" strokeWidth="1.7" />
      <path d="M14 14.2V19.2M14 17.5H16.5" stroke="#3b82f6" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function OtpGuardIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 3L23 6.8V13.8C23 19.2 19.1 23.3 14 25C8.9 23.3 5 19.2 5 13.8V6.8L14 3Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="12" r="1.2" fill="#3b82f6" />
      <circle cx="14" cy="12" r="1.2" fill="#3b82f6" />
      <circle cx="17.8" cy="12" r="1.2" fill="#3b82f6" />
      <circle cx="10.2" cy="16" r="1.2" fill="currentColor" />
      <circle cx="14" cy="16" r="1.2" fill="currentColor" />
      <circle cx="17.8" cy="16" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function AwarenessPrismIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.5 7.5C4.5 6.4 5.4 5.5 6.5 5.5H12.5C13.3 5.5 14 6.2 14 7V22.5C14 21.7 13.3 21 12.5 21H6.5C5.4 21 4.5 20.1 4.5 19V7.5Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M23.5 7.5C23.5 6.4 22.6 5.5 21.5 5.5H15.5C14.7 5.5 14 6.2 14 7V22.5C14 21.7 14.7 21 15.5 21H21.5C22.6 21 23.5 20.1 23.5 19V7.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="19" cy="11.5" r="2" fill="#3b82f6" fillOpacity="0.85" />
      <path d="M17.5 16H20.5" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function HelplineSignalIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.2 6.8C6.6 6 7.5 5.5 8.4 5.8L11.2 6.8C12 7.1 12.4 8 12.1 8.8L11.1 11.4C12.3 13.7 14.3 15.7 16.6 16.9L19.2 15.9C20 15.6 20.9 16 21.2 16.8L22.2 19.6C22.5 20.5 22 21.4 21.2 21.8C19.6 22.6 17.3 22.9 14.6 21.5C10.5 19.5 7.4 16.4 5.8 12.8C4.8 10.5 5.2 8.4 6.2 6.8Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M16.5 6.5C19.2 6.8 21.2 8.8 21.5 11.5" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16.5 10C17.6 10.2 18.4 11 18.6 12.1" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ComplaintDossierIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.5 4.5H17L21.5 9V22C21.5 23.1 20.6 24 19.5 24H6.5C5.4 24 4.5 23.1 4.5 22V6.5C4.5 5.4 5.4 4.5 6.5 4.5Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M17 4.5V9H21.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8.5 13H15.5M8.5 17H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19.5 15.5L23.5 17.2V20.5C23.5 22.8 21.7 24.4 19.5 25C17.3 24.4 15.5 22.8 15.5 20.5V17.2L19.5 15.5Z" className="fill-white dark:fill-[#060c1a]" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function FeedbackStarsIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4.5" width="20" height="16" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.5 20.5L6.5 24V20.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path
        d="M14 8.5L15.3 11.2L18.2 11.6L16.1 13.7L16.6 16.6L14 15.2L11.4 16.6L11.9 13.7L9.8 11.6L12.7 11.2L14 8.5Z"
        fill="#f59e0b"
        stroke="#f59e0b"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProfileBadgeIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 3.5L22.5 7V13.5C22.5 18.8 18.8 22.9 14 24.5C9.2 22.9 5.5 18.8 5.5 13.5V7L14 3.5Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="11.2" r="2.8" stroke="#3b82f6" strokeWidth="1.6" />
      <path d="M9.4 18.5C10.5 16.5 12.1 15.5 14 15.5C15.9 15.5 17.5 16.5 18.6 18.5" stroke="#3b82f6" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MonitorPulseIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4.5" width="22" height="16" rx="2.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.5 13H9.8L11.8 9L14.5 16.5L16.8 11.5L18.4 13H21.5" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.5 23.5H17.5M14 20.5V23.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IpRadarIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="14" cy="14" r="10" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14" cy="14" r="5.8" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2.5 2" />
      <path d="M14 14L20.5 8.5" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="14" cy="14" r="2" fill="#3b82f6" />
      <circle cx="19.5" cy="9.2" r="1.5" fill="#10b981" />
    </svg>
  );
}

export function AdminConsoleIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path d="M14 3.5L22.5 7V13C22.5 18.2 18.8 22.3 14 24C9.2 22.3 5.5 18.2 5.5 13V7L14 3.5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10 13H18M10 16.5H14.5" stroke="#3b82f6" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="17.8" cy="16.5" r="1.3" fill="#f59e0b" />
      <path d="M10 9.5H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function AboutQuizIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="14" cy="14" r="10" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 12.5V19" stroke="#22d3ee" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="14" cy="9" r="1.25" fill="#818cf8" />
    </svg>
  );
}

export function FeatureIcon({ tab, className = 'h-5 w-5' }: { tab: NavTab; className?: string }) {
  switch (tab) {
    case 'overview':
      return <OverviewEmblemIcon className={className} />;
    case 'monitor':
      return <MonitorPulseIcon className={className} />;
    case 'url':
      return <UrlShieldIcon className={className} />;
    case 'app':
      return <AppAuditIcon className={className} />;
    case 'payment':
      return <PaymentLockIcon className={className} />;
    case 'password':
      return <PasswordVaultIcon className={className} />;
    case 'otp':
      return <OtpGuardIcon className={className} />;
    case 'ip':
      return <IpRadarIcon className={className} />;
    case 'awareness':
      return <AwarenessPrismIcon className={className} />;
    case 'helplines':
      return <HelplineSignalIcon className={className} />;
    case 'complaints':
      return <ComplaintDossierIcon className={className} />;
    case 'admin':
      return <AdminConsoleIcon className={className} />;
    case 'feedback':
      return <FeedbackStarsIcon className={className} />;
    case 'profile':
      return <ProfileBadgeIcon className={className} />;
    case 'about':
      return <AboutQuizIcon className={className} />;
  }
}

