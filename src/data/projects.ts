export type ArchitectureLayer = 'All' | 'Frontend' | 'Backend' | 'Data/Infra' | 'Creative Tech';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  layer: Exclude<ArchitectureLayer, 'All'>;
  description: string;
  tags: string[];
  liveDemoUrl: string;
  repoUrl: string;
  embedAllowed: boolean;
  demoFallbackMedia: string;
  challenge: string;
  architectureDecision: string;
  outcome: string;
}

function makeFallbackSvg(title: string, subtitle: string, accent: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
    <rect width="1200" height="750" fill="#F3E1D3"/>
    <rect x="48" y="48" width="1104" height="654" rx="24" fill="#FAF2EB" stroke="#141414" stroke-opacity="0.16" stroke-width="2"/>
    <circle cx="96" cy="96" r="8" fill="#141414" fill-opacity="0.25"/>
    <circle cx="122" cy="96" r="8" fill="#141414" fill-opacity="0.25"/>
    <circle cx="148" cy="96" r="8" fill="#141414" fill-opacity="0.25"/>
    <rect x="96" y="160" width="220" height="34" rx="17" fill="${accent}" fill-opacity="0.15"/>
    <text x="116" y="182" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#141414">${subtitle}</text>
    <text x="96" y="275" font-family="system-ui, sans-serif" font-size="56" font-weight="700" fill="#141414">${title}</text>
    <rect x="96" y="330" width="460" height="14" rx="7" fill="#141414" fill-opacity="0.14"/>
    <rect x="96" y="362" width="380" height="14" rx="7" fill="#141414" fill-opacity="0.10"/>
    <rect x="96" y="420" width="1008" height="220" rx="18" fill="#141414" fill-opacity="0.05" stroke="#141414" stroke-opacity="0.10"/>
    <text x="130" y="540" font-family="system-ui, sans-serif" font-size="22" fill="#5A524C">Interactive preview fallback: open live deployment in a new tab for full runtime.</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mafia-online',
    title: 'Mafia Online',
    category: 'Real-Time Multiplayer PWA',
    layer: 'Backend',
    description:
      'Full-stack social deduction game featuring live WebRTC voice/video rooms, custom game roles, and Supabase Row Level Security.',
    tags: ['Next.js', 'WebRTC', 'Supabase'],
    liveDemoUrl: 'https://morroabderrazak.vercel.app',
    repoUrl: 'https://github.com/AbderrazakMorro',
    embedAllowed: false,
    demoFallbackMedia: makeFallbackSvg('Mafia Online', 'REAL-TIME MULTIPLAYER PWA', '#141414'),
    challenge:
      'Synchronizing night/day game phases and peer-to-peer WebRTC voice rooms across unreliable mobile connections without exposing hidden player roles.',
    architectureDecision:
      'Moved role visibility checks into PostgreSQL Row Level Security policies and paired Supabase Realtime presence with a deterministic state machine.',
    outcome:
      'Defended as final-year capstone with sub-120ms state sync and zero client-side role leaks.',
  },
  {
    id: 'sizer',
    title: 'Sizer',
    category: 'Architecture & Design Platform',
    layer: 'Frontend',
    description:
      'Studio management platform with serial-number project tracking, deferred client authentication, and minimalist architectural UI.',
    tags: ['React', 'TypeScript', 'PostgreSQL'],
    liveDemoUrl: 'https://morroabderrazak.vercel.app',
    repoUrl: 'https://github.com/AbderrazakMorro',
    embedAllowed: true,
    demoFallbackMedia: makeFallbackSvg('Sizer Studio', 'ARCHITECTURE & DESIGN', '#5A524C'),
    challenge:
      'Allowing prospective architecture clients to inspect project progress via serial codes before committing to account registration.',
    architectureDecision:
      'Implemented token-scoped read views with deferred authentication upgrades and optimistic UI mutations in React + TypeScript.',
    outcome:
      'Cut client onboarding friction in half while keeping studio project records strictly isolated.',
  },
  {
    id: 'safar-ai',
    title: 'SafarAI',
    category: 'AI Travel Concierge',
    layer: 'Creative Tech',
    description:
      'Intelligent Moroccan itinerary planner integrating Gemini and Groq LLMs with Foursquare Places data and custom zellige visual identity.',
    tags: ['Next.js', 'Gemini', 'Groq'],
    liveDemoUrl: 'https://morroabderrazak.vercel.app',
    repoUrl: 'https://github.com/AbderrazakMorro',
    embedAllowed: true,
    demoFallbackMedia: makeFallbackSvg('SafarAI', 'AI TRAVEL CONCIERGE', '#141414'),
    challenge:
      'Generating grounded multi-day Moroccan itineraries with accurate venue coordinates and low latency under strict LLM token budgets.',
    architectureDecision:
      'Used Groq for fast structured intent extraction, Gemini for rich cultural narrative synthesis, and Foursquare Places for verified geolocation.',
    outcome:
      'Delivered tailored day-by-day plans in under 2.5 seconds with zero hallucinated venue addresses.',
  },
  {
    id: 'menuisier-digital',
    title: 'Menuisier Digital',
    category: 'Offline-First E-Commerce PWA',
    layer: 'Data/Infra',
    description:
      'Bespoke woodworking customization platform built with offline catalog browsing, Background Sync order queues, and phase tracking.',
    tags: ['PWA', 'IndexedDB', 'Node.js'],
    liveDemoUrl: 'https://morroabderrazak.vercel.app',
    repoUrl: 'https://github.com/AbderrazakMorro',
    embedAllowed: false,
    demoFallbackMedia: makeFallbackSvg('Menuisier Digital', 'OFFLINE-FIRST PWA', '#5A524C'),
    challenge:
      'Enabling artisans and clients in low-connectivity workshops to configure custom woodwork orders and submit them reliably.',
    architectureDecision:
      'Cached catalog assets via Service Worker stale-while-revalidate, persisted draft configurations in IndexedDB, and queued submissions with Background Sync.',
    outcome:
      'Improved Lighthouse Performance score from 49 to 98 and achieved 100% offline catalog resilience.',
  },
];
