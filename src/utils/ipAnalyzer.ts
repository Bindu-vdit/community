import type { CheckFinding, IpAnalysisResult, IpGeoLookup, RiskLevel } from '../types';

function isValidIpv4(ip: string): number[] | null {
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  const nums: number[] = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    if (part.length > 1 && part.startsWith('0')) return null;
    const n = Number(part);
    if (n < 0 || n > 255) return null;
    nums.push(n);
  }
  return nums;
}

function isValidIpv6(ip: string): boolean {
  if (!ip.includes(':')) return false;
  if ((ip.match(/::/g) || []).length > 1) return false;
  const [left, right] = ip.split('::');
  const leftParts = left ? left.split(':') : [];
  const rightParts = right ? right.split(':') : [];
  const allParts = [...leftParts, ...rightParts];
  if (allParts.some((p) => !/^[0-9a-fA-F]{1,4}$/.test(p))) return false;
  if (ip.includes('::')) {
    return leftParts.length + rightParts.length < 8;
  }
  return allParts.length === 8;
}

function toRisk(score: number): RiskLevel {
  if (score >= 60) return 'danger';
  if (score >= 28) return 'caution';
  return 'safe';
}

const KNOWN_PUBLIC_RESOLVERS: Record<string, { label: string; detail: string }> = {
  '8.8.8.8': { label: 'Google Public DNS', detail: 'Well-known legitimate recursive DNS resolver operated by Google.' },
  '8.8.4.4': { label: 'Google Public DNS (Secondary)', detail: 'Well-known legitimate recursive DNS resolver operated by Google.' },
  '1.1.1.1': { label: 'Cloudflare Public DNS', detail: 'Well-known privacy-focused DNS resolver operated by Cloudflare.' },
  '1.0.0.1': { label: 'Cloudflare Public DNS (Secondary)', detail: 'Well-known recursive DNS resolver operated by Cloudflare.' },
  '9.9.9.9': { label: 'Quad9 Security DNS', detail: 'Public security-filtering DNS resolver operated by Quad9.' },
};

export function analyzeIpAddress(raw: string): IpAnalysisResult {
  const ip = raw.trim();
  const findings: CheckFinding[] = [];
  let score = 0;

  if (!ip) {
    return {
      input: '',
      valid: false,
      version: 'invalid',
      classification: 'Awaiting input',
      isPublic: false,
      score: 0,
      risk: 'safe',
      summary: 'Enter an IPv4 or IPv6 address to inspect its range classification and safety notes.',
      findings: [],
      recommendations: [],
    };
  }

  const v4 = isValidIpv4(ip);
  const v6 = !v4 && isValidIpv6(ip);

  if (!v4 && !v6) {
    return {
      input: ip,
      valid: false,
      version: 'invalid',
      classification: 'Invalid IP syntax',
      isPublic: false,
      score: 50,
      risk: 'caution',
      summary: 'This value is not a valid IPv4 (e.g. 8.8.8.8) or IPv6 (e.g. 2001:4860:4860::8888) address.',
      findings: [
        {
          id: 'syntax',
          label: 'Format validation failed',
          detail: 'IPv4 uses four decimal octets (0–255). IPv6 uses hexadecimal groups separated by colons.',
          status: 'warn',
          weight: 50,
        },
      ],
      recommendations: [
        'Check for accidental spaces, port numbers (like :8080), or missing dots.',
        'If this appeared in a suspicious URL, inspect it inside the URL Analyzer instead.',
      ],
    };
  }

  if (v4) {
    const [a, b, c] = v4;
    let classification = 'Publicly Routable IPv4';
    let isPublic = true;

    if (a === 127) {
      classification = 'Loopback / Localhost (RFC 1122)';
      isPublic = false;
      findings.push({
        id: 'loopback',
        label: 'Local loopback address',
        detail: 'Points strictly to the current device itself; never reachable from the public internet.',
        status: 'pass',
        weight: 0,
      });
    } else if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) {
      classification = 'Private LAN Address (RFC 1918)';
      isPublic = false;
      findings.push({
        id: 'private',
        label: 'Internal private network address',
        detail: 'Used inside home Wi-Fi routers or office networks. Cannot be geolocated publicly.',
        status: 'pass',
        weight: 0,
      });
    } else if (a === 169 && b === 254) {
      classification = 'Link-Local Address (RFC 3927)';
      isPublic = false;
      score += 12;
      findings.push({
        id: 'link-local',
        label: 'Auto-configured link-local range',
        detail: 'Usually appears when a device could not reach a DHCP server on the local network.',
        status: 'warn',
        weight: 12,
      });
    } else if (a === 100 && b >= 64 && b <= 127) {
      classification = 'Carrier-Grade NAT (RFC 6598)';
      isPublic = false;
      findings.push({
        id: 'cgnat',
        label: 'Shared ISP CGNAT pool',
        detail: 'Commonly assigned by mobile carriers and broadband ISPs across many subscribers.',
        status: 'pass',
        weight: 0,
      });
    } else if (
      (a === 192 && b === 0 && c === 2) ||
      (a === 198 && b === 51 && c === 100) ||
      (a === 203 && b === 0 && c === 113)
    ) {
      classification = 'Documentation / Sample Test-Net (RFC 5737)';
      isPublic = false;
      findings.push({
        id: 'testnet',
        label: 'Reserved example/documentation IP',
        detail: 'Reserved strictly for tutorials, testing, and sample demonstrations — not a real host.',
        status: 'pass',
        weight: 0,
      });
    } else if (a >= 224 && a <= 239) {
      classification = 'Multicast Address';
      isPublic = false;
      score += 15;
      findings.push({
        id: 'multicast',
        label: 'Multicast group range',
        detail: 'Used for group network broadcasts rather than individual user endpoints.',
        status: 'warn',
        weight: 15,
      });
    } else if (a === 0 || a >= 240) {
      classification = 'Reserved / Invalid Source Range';
      isPublic = false;
      score += 40;
      findings.push({
        id: 'reserved',
        label: 'Unusual reserved IP block',
        detail: 'Traffic claiming to originate from this range is commonly spoofed or misconfigured.',
        status: 'fail',
        weight: 40,
      });
    } else if (KNOWN_PUBLIC_RESOLVERS[ip]) {
      const info = KNOWN_PUBLIC_RESOLVERS[ip];
      findings.push({
        id: 'known-resolver',
        label: `Recognized infrastructure: ${info.label}`,
        detail: info.detail,
        status: 'pass',
        weight: 0,
      });
    } else {
      score += 14;
      findings.push({
        id: 'public-ip',
        label: 'Public internet-routable address',
        detail: 'Reachable across the public internet. Use the optional public geolocation lookup below for approximate ISP/region context.',
        status: 'pass',
        weight: 0,
      });
      findings.push({
        id: 'local-limit',
        label: 'Offline rule check only',
        detail: 'Static structure alone cannot confirm whether an unfamiliar public IP hosts malware or phishing. Verify using official threat feeds or ISP logs.',
        status: 'warn',
        weight: 14,
      });
    }

    const risk = toRisk(score);
    return {
      input: ip,
      valid: true,
      version: 'IPv4',
      classification,
      isPublic,
      score,
      risk,
      summary: isPublic
        ? KNOWN_PUBLIC_RESOLVERS[ip]
          ? `${ip} belongs to ${KNOWN_PUBLIC_RESOLVERS[ip].label}, a widely trusted public DNS service.`
          : `${ip} is a publicly routable IPv4 address. Run the approximate public lookup below or review it alongside your login logs.`
        : `${ip} is a ${classification.toLowerCase()} and is not directly routable on the public internet.`,
      findings,
      recommendations: isPublic
        ? [
            'Never assume an unfamiliar IP is malicious based solely on country or ISP.',
            'Remember that IP geolocation is approximate and often reflects an ISP gateway or VPN exit.',
            'Report unauthorized login attempts or abusive traffic to your hosting provider or CERT-In.',
          ]
        : [
            'Private and loopback addresses cannot be traced to an external attacker on their own.',
            'For home router issues, check connected devices inside your Wi-Fi admin panel.',
          ],
    };
  }

  // IPv6 handling
  const lower = ip.toLowerCase();
  const isLoopback = lower === '::1';
  const isPrivateV6 = lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80');
  const isDocV6 = lower.startsWith('2001:db8');
  const isPublic = !isLoopback && !isPrivateV6 && !isDocV6;
  const classification = isLoopback
    ? 'Loopback IPv6 (::1)'
    : isDocV6
    ? 'Documentation IPv6 (RFC 3849)'
    : isPrivateV6
    ? 'Local / Unique Private IPv6'
    : 'Publicly Routable IPv6';

  findings.push({
    id: 'ipv6-valid',
    label: classification,
    detail: isPublic
      ? 'Valid globally routable IPv6 address. Optionally query public geolocation below for approximate network details.'
      : 'Scoped for local device, private network, or documentation use.',
    status: 'pass',
    weight: 0,
  });

  if (isPublic) {
    score = 12;
  }

  return {
    input: ip,
    valid: true,
    version: 'IPv6',
    classification,
    isPublic,
    score,
    risk: toRisk(score),
    summary: `${ip} is a valid ${classification.toLowerCase()}.`,
    findings,
    recommendations: [
      'IPv6 addresses identify network prefixes and rotate frequently for privacy.',
      'IP geolocation is approximate — confirm suspicious logins through account activity timestamps.',
    ],
  };
}

export async function fetchPublicIpInfo(ip: string): Promise<IpGeoLookup | null> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.success === false) return null;
    return {
      country: data.country || undefined,
      region: data.region || undefined,
      city: data.city || undefined,
      isp: data.connection?.isp || undefined,
      org: data.connection?.org || undefined,
      asn: data.connection?.asn ? `AS${data.connection.asn}` : undefined,
      timezone: data.timezone?.id || undefined,
    };
  } catch {
    return null;
  }
}
