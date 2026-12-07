export type ActivityCategory =
  | 'All'
  | 'Community & Leadership'
  | 'Hackathons & Events'
  | 'Creative Tech';

export interface ActivityItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  date: string;
  category: Exclude<ActivityCategory, 'All'>;
  thumbnail: string;
  images: string[];
  summary: string;
  impact: string;
}

function makeActivityArt(label: string, tag: string, motif: 'arch' | 'pitch' | 'stage' | 'code'): string {
  const motifShapes =
    motif === 'arch'
      ? '<path d="M240 420 Q400 180 560 420" fill="none" stroke="#141414" stroke-width="2.5" stroke-opacity="0.35"/><circle cx="400" cy="290" r="46" fill="#141414" fill-opacity="0.08" stroke="#141414" stroke-opacity="0.25"/>'
      : motif === 'pitch'
        ? '<circle cx="400" cy="300" r="110" fill="none" stroke="#141414" stroke-width="2" stroke-opacity="0.25"/><line x1="250" y1="300" x2="550" y2="300" stroke="#141414" stroke-width="1.5" stroke-opacity="0.25"/>'
        : motif === 'stage'
          ? '<path d="M220 400 C300 240, 500 240, 580 400" fill="none" stroke="#141414" stroke-width="2.5" stroke-opacity="0.3"/><circle cx="340" cy="290" r="24" fill="#141414" fill-opacity="0.12"/><circle cx="460" cy="290" r="24" fill="none" stroke="#141414" stroke-width="2" stroke-opacity="0.3"/>'
          : '<rect x="260" y="210" width="280" height="175" rx="14" fill="none" stroke="#141414" stroke-width="2" stroke-opacity="0.3"/><polyline points="325,275 295,298 325,321" fill="none" stroke="#141414" stroke-width="2.5" stroke-opacity="0.4"/><polyline points="475,275 505,298 475,321" fill="none" stroke="#141414" stroke-width="2.5" stroke-opacity="0.4"/>';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="#EAD5C4"/>
    <rect x="28" y="28" width="744" height="544" rx="20" fill="#F3E1D3" stroke="#141414" stroke-opacity="0.14" stroke-width="1.5"/>
    ${motifShapes}
    <text x="56" y="78" font-family="system-ui, sans-serif" font-size="13" font-weight="600" letter-spacing="1.2" fill="#5A524C">${tag.toUpperCase()}</text>
    <text x="56" y="516" font-family="system-ui, sans-serif" font-size="26" font-weight="700" fill="#141414">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'ighir-genz',
    title: 'Ighir GenZ Civic & Digital Initiative',
    role: 'Founder & Technical Lead',
    organization: 'Al Haouz Youth Collective',
    date: '2025 - 2026',
    category: 'Community & Leadership',
    thumbnail: makeActivityArt('Ighir GenZ', 'Community & Leadership', 'arch'),
    images: [
      makeActivityArt('Ighir GenZ Platform', 'Digital Portal', 'arch'),
      makeActivityArt('Al Haouz Youth Coordination', 'Field Initiative', 'pitch'),
    ],
    summary:
      'Designed and launched a lightweight digital hub connecting youth volunteers, local infrastructure updates, and community workshops across Al Haouz.',
    impact:
      'Coordinated local volunteer drives and gave community organizers a fast, mobile-first information channel.',
  },
  {
    id: 'tamazgha-series',
    title: 'Tamazgha: Akal n Ilelliyn',
    role: 'Creative Director & Producer',
    organization: 'Independent Cultural Media',
    date: '2025',
    category: 'Creative Tech',
    thumbnail: makeActivityArt('Tamazgha: Akal n Ilelliyn', 'Creative Tech', 'stage'),
    images: [
      makeActivityArt('Tifinagh Visual Direction', 'Editorial Identity', 'stage'),
      makeActivityArt('Historical Narrative Arcs', 'Storytelling Series', 'arch'),
    ],
    summary:
      'Produced an educational storytelling series exploring North African heritage, ancient rulers, and contemporary Tifinagh typographic identity.',
    impact:
      'Blended historical research with minimal motion graphics to make Amazigh history accessible to younger audiences.',
  },
  {
    id: 'upm-theatre',
    title: 'Para-University Theatre & Stage Craft',
    role: 'Performer & Script Contributor',
    organization: 'UPM Cultural Club',
    date: '2024 - 2026',
    category: 'Community & Leadership',
    thumbnail: makeActivityArt('UPM Theatre Stage', 'Para-University Arts', 'stage'),
    images: [
      makeActivityArt('Stage Rehearsals', 'Performance & Voice', 'stage'),
      makeActivityArt('Bilingual Script Craft', 'Arabic-French Writing', 'arch'),
    ],
    summary:
      'Active member of the university theatre troupe, focusing on live stage presence, bilingual Arabic-French expression, and ensemble storytelling.',
    impact:
      'Strengthened public speaking, improvisation, and live presentation poise directly transferable to technical demos.',
  },
  {
    id: 'upm-hackathon-sprint',
    title: 'UPM Web Performance & PWA Workshop',
    role: 'Lead Speaker & Mentor',
    organization: 'Université Privée de Marrakech',
    date: '2026',
    category: 'Hackathons & Events',
    thumbnail: makeActivityArt('PWA Performance Sprint', 'Hackathons & Events', 'code'),
    images: [
      makeActivityArt('Lighthouse 49 to 98', 'Performance Audit', 'code'),
      makeActivityArt('Offline-First Patterns', 'Live Coding Session', 'pitch'),
    ],
    summary:
      'Hosted a hands-on engineering session walking student teams through Lighthouse auditing, Service Worker caching, and ImageBitmap canvas optimization.',
    impact:
      'Helped peer capstone teams eliminate main-thread layout thrashing and ship installable PWAs.',
  },
];
