export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verificationUrl: string;
  previewImage: string;
  category: string;
  skills: string[];
}

function makeCertificatePreview(title: string, issuer: string, date: string, credentialId: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620">
    <rect width="900" height="620" fill="#F3E1D3"/>
    <rect x="32" y="32" width="836" height="556" rx="18" fill="#FAF2EB" stroke="#141414" stroke-opacity="0.22" stroke-width="2"/>
    <rect x="48" y="48" width="804" height="524" rx="12" fill="none" stroke="#141414" stroke-opacity="0.10" stroke-width="1"/>
    <text x="80" y="112" font-family="system-ui, sans-serif" font-size="14" font-weight="600" letter-spacing="1.5" fill="#5A524C">VERIFIED CREDENTIAL</text>
    <text x="80" y="172" font-family="system-ui, sans-serif" font-size="34" font-weight="700" fill="#141414">${title}</text>
    <text x="80" y="220" font-family="system-ui, sans-serif" font-size="20" fill="#5A524C">Issued by ${issuer}</text>
    <line x1="80" y1="270" x2="820" y2="270" stroke="#141414" stroke-opacity="0.14"/>
    <text x="80" y="330" font-family="system-ui, sans-serif" font-size="16" fill="#5A524C">Recipient</text>
    <text x="80" y="364" font-family="system-ui, sans-serif" font-size="26" font-weight="600" fill="#141414">Abderrazak Morro</text>
    <text x="80" y="450" font-family="system-ui, sans-serif" font-size="14" fill="#5A524C">Issue Date: ${date}</text>
    <text x="80" y="478" font-family="system-ui, sans-serif" font-size="14" fill="#5A524C">Credential ID: ${credentialId}</text>
    <circle cx="760" cy="445" r="44" fill="#141414" fill-opacity="0.06" stroke="#141414" stroke-opacity="0.3" stroke-width="1.5"/>
    <text x="734" y="450" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#141414">VALID</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'upm-licence-dev',
    title: 'Licence en Développement Logiciel',
    issuer: 'Université Privée de Marrakech (UPM)',
    issueDate: '2026',
    credentialId: 'UPM-DL-2026-041',
    verificationUrl: 'https://morroabderrazak.vercel.app',
    previewImage: makeCertificatePreview(
      'Licence en Développement Logiciel',
      'Université Privée de Marrakech',
      '2026',
      'UPM-DL-2026-041',
    ),
    category: 'Academic Degree',
    skills: ['Software Architecture', 'Distributed Systems', 'Database Security'],
  },
  {
    id: 'web-perf-pwa',
    title: 'Web Performance & Progressive Web Apps',
    issuer: 'Google Developers / Web.dev Track',
    issueDate: '2025',
    credentialId: 'WD-PWA-98421',
    verificationUrl: 'https://web.dev/learn/pwa',
    previewImage: makeCertificatePreview(
      'Web Performance & PWA Engineering',
      'Web.dev / Performance Track',
      '2025',
      'WD-PWA-98421',
    ),
    category: 'Performance Engineering',
    skills: ['Service Workers', 'Core Web Vitals', 'IndexedDB', 'Lighthouse'],
  },
  {
    id: 'postgres-rls-security',
    title: 'PostgreSQL & Row Level Security',
    issuer: 'Supabase & Postgres Craft',
    issueDate: '2025',
    credentialId: 'SB-RLS-77310',
    verificationUrl: 'https://supabase.com/docs/guides/database/postgres/row-level-security',
    previewImage: makeCertificatePreview(
      'PostgreSQL & Row Level Security',
      'Supabase & Postgres Craft',
      '2025',
      'SB-RLS-77310',
    ),
    category: 'Backend & Security',
    skills: ['PostgreSQL', 'RLS Policies', 'Realtime', 'Auth Flows'],
  },
  {
    id: 'nextjs-ts-systems',
    title: 'Full-Stack TypeScript & Next.js',
    issuer: 'Vercel Frontend Engineering',
    issueDate: '2025',
    credentialId: 'VC-NX-55019',
    verificationUrl: 'https://nextjs.org/learn',
    previewImage: makeCertificatePreview(
      'Full-Stack TypeScript & Next.js',
      'Vercel Engineering Track',
      '2025',
      'VC-NX-55019',
    ),
    category: 'Full-Stack Web',
    skills: ['Next.js 16', 'React 19', 'TypeScript', 'Edge Caching'],
  },
];
