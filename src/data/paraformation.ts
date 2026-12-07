export type ParaCategory = 'All' | 'Para-University' | 'Para-Formation';

export interface ParaFormationItem {
  id: string;
  title: string;
  category: Exclude<ParaCategory, 'All'>;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export const PARA_FORMATIONS: ParaFormationItem[] = [
  {
    id: 'upm-theatre-club',
    title: 'University Theatre & Stage Expression',
    category: 'Para-University',
    organization: 'UPM Cultural & Arts Club',
    period: '2024 - 2026',
    location: 'Marrakesh, Morocco',
    description:
      'Active para-university engagement in theatrical performance, live storytelling, and bilingual Arabic-French stage direction.',
    highlights: [
      'Co-developed stage scripts blending classical theatrical structure with contemporary student narratives.',
      'Built confident live delivery and audience engagement for technical capstone and demo presentations.',
    ],
    skills: ['Public Speaking', 'Stage Presence', 'Storytelling', 'Ensemble Work'],
  },
  {
    id: 'upm-athletics',
    title: 'University Football & Athletic Discipline',
    category: 'Para-University',
    organization: 'UPM Sports Association',
    period: '2023 - 2026',
    location: 'Marrakesh, Morocco',
    description:
      'Competitive campus football and endurance training translating tactical pitch awareness into high-velocity engineering teams.',
    highlights: [
      'Organized inter-faculty matches and weekly training blocks alongside full-time software coursework.',
      'Applied rapid communication and composure under pressure to hackathon and capstone sprints.',
    ],
    skills: ['Team Coordination', 'Tactical Focus', 'Resilience'],
  },
  {
    id: 'upm-peer-mentorship',
    title: 'Peer Engineering Clinics & Code Reviews',
    category: 'Para-University',
    organization: 'UPM Software Engineering Cohort',
    period: '2025 - 2026',
    location: 'Marrakesh, Morocco',
    description:
      'Student-led technical study sessions covering full-stack architecture, Git workflows, and web performance auditing.',
    highlights: [
      'Guided peers on React state boundaries, TypeScript strictness, and Supabase Row Level Security.',
      'Demonstrated practical Lighthouse optimization techniques lifting real student apps above 95+.',
    ],
    skills: ['Mentorship', 'Code Review', 'Web Performance'],
  },
  {
    id: 'para-llm-orchestration',
    title: 'Applied LLM Systems & AI Orchestration',
    category: 'Para-Formation',
    organization: 'Self-Directed Technical Track',
    period: '2025 - 2026',
    location: 'Independent Study',
    description:
      'Hands-on para-formation focused on multi-provider LLM pipelines, structured JSON outputs, and grounded place/search APIs.',
    highlights: [
      'Combined Groq low-latency inference with Gemini reasoning for real-world itinerary synthesis in SafarAI.',
      'Implemented deterministic schema validation and fallback strategies to eliminate venue hallucinations.',
    ],
    skills: ['Gemini API', 'Groq', 'Prompt Architecture', 'Structured Output'],
  },
  {
    id: 'para-offline-pwa',
    title: 'Offline-First PWA & Browser Runtime Internals',
    category: 'Para-Formation',
    organization: 'Web Platform & Performance Track',
    period: '2024 - 2026',
    location: 'Independent Study',
    description:
      'Deep-dive para-formation into Service Workers, IndexedDB persistence, Background Sync, and GPU ImageBitmap rendering.',
    highlights: [
      'Engineered offline order queues and stale-while-revalidate asset caching for Menuisier Digital.',
      'Built 60fps canvas frame-scrubbing pipelines using pre-decoded ImageBitmap memory pools.',
    ],
    skills: ['Service Workers', 'IndexedDB', 'ImageBitmap', 'Core Web Vitals'],
  },
  {
    id: 'para-editorial-craft',
    title: 'Editorial Typography, LaTeX & Visual Identity',
    category: 'Para-Formation',
    organization: 'Creative Technology & Design Practice',
    period: '2024 - 2026',
    location: 'Marrakesh, Morocco',
    description:
      'Cross-disciplinary para-formation in bilingual Arabic-French poetic writing, custom LaTeX typesetting, and minimalist UI systems.',
    highlights: [
      'Crafted technical documentation and academic reports with custom LaTeX typographic grids.',
      'Directed Tifinagh-inspired visual branding and warm editorial palettes across digital products.',
    ],
    skills: ['LaTeX', 'Editorial Design', 'Typography', 'Creative Direction'],
  },
];
