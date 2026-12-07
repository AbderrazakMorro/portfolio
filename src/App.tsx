import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Copy, Play } from 'lucide-react';
import {
  PROJECTS,
  type ArchitectureLayer,
  type ProjectItem,
} from './data/projects';
import { LiveDemoModal } from './components/LiveDemoModal';
import { ActivitiesGallery } from './components/ActivitiesGallery';
import { ParaUniversitySection } from './components/ParaUniversitySection';
import { CertificatesSection } from './components/CertificatesSection';

interface ChapterConfig {
  id: '01-intro' | '02-graduate' | '03-developer' | '04-sports' | '05-theatre';
  navLabel: string;
  avatarSide: 'right' | 'left';
  title: string;
  eyebrow?: string;
  headline?: string;
  subtitle?: string;
  degree?: string;
  institution?: string;
  highlights?: string[];
  stackTags?: string[];
}

const CHAPTERS: ChapterConfig[] = [
  {
    id: '01-intro',
    navLabel: 'Intro',
    avatarSide: 'right',
    title: 'Introduction',
    eyebrow: "Hey there, I'm Abderrazak,",
    headline: 'Full-Stack Software Developer & Creative Technologist',
    subtitle:
      'Glad you stopped in. Good taste tends to find us. Scroll down to explore my craft, code, and story.',
  },
  {
    id: '02-graduate',
    navLabel: 'Education',
    avatarSide: 'left',
    title: 'Academic Foundation',
    degree: 'Licence en Développement Logiciel (Développement Digital)',
    institution: 'Université Privée de Marrakech (UPM) · Class of 2026',
    highlights: [
      'Final-Year Capstone Defense: Architected and defended Mafia Online, a real-time multiplayer social deduction Progressive Web App.',
      'Web Performance Engineering: Audited and optimized Progressive Web App Lighthouse performance scores from 49 to 98.',
      'Core Focus: Modern web architectures, distributed state, database security, and human-centered UI engineering.',
    ],
  },
  {
    id: '03-developer',
    navLabel: 'Work',
    avatarSide: 'right',
    title: 'Selected Work & Engineering',
    stackTags: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Supabase',
      'PostgreSQL',
      'Node.js',
      'Python',
      'WebRTC',
      'Playwright',
    ],
  },
  {
    id: '04-sports',
    navLabel: 'Sports',
    avatarSide: 'left',
    title: 'Athletics & Community Leadership',
    subtitle: 'Teamwork on the pitch, civic initiative off it.',
    highlights: [
      'Football & Competitive Mindset: Applying team coordination, agility, and endurance from the pitch into high-velocity software sprints.',
      'Youth & Civic Engagement: Designing digital community platforms (Ighir GenZ) and leading local youth and infrastructure initiatives in Al Haouz.',
    ],
  },
  {
    id: '05-theatre',
    navLabel: 'Theatre',
    avatarSide: 'right',
    title: 'Theatre, Arts & Creative Direction',
    subtitle: 'Para-university expression, narrative design, and visual storytelling.',
    highlights: [
      'Stage & Para-University Theatre: Active involvement in theatrical performance, public speaking, and stage presence.',
      'Tamazgha: Akal n Ilelliyn: Producing educational storytelling series exploring North African heritage, ancient rulers, and Tifinagh aesthetics.',
      'Editorial & Typography Craft: Bilingual Arabic-French poetic writing, custom LaTeX typesetting, and luxury minimalist visual branding.',
    ],
  },
];

const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  'All',
  'Frontend',
  'Backend',
  'Data/Infra',
  'Creative Tech',
];

const SITE_CONFIG = {
  name: 'Abderrazak',
  fullName: 'Abderrazak Morro',
  role: 'Full-Stack Software Developer & Creative Technologist',
  location: 'Marrakesh, Morocco',
  email: 'contact@abderrazakmorro.dev',
  github: 'https://github.com/AbderrazakMorro',
  chapters: CHAPTERS,
} as const;

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|avif)$/i;

const CHAPTER_GLOBS: Record<ChapterConfig['id'], Record<string, string>> = {
  '01-intro': import.meta.glob<string>(
    ['/src/frames/01-intro/*.*', '/src/frames/*.*'],
    { eager: true, import: 'default' },
  ),
  '02-graduate': import.meta.glob<string>(
    ['/src/frames/02-graduate/*.*', '/src/frames/graduate/*.*'],
    { eager: true, import: 'default' },
  ),
  '03-developer': import.meta.glob<string>(
    ['/src/frames/03-developer/*.*', '/src/frames/developper/*.*'],
    { eager: true, import: 'default' },
  ),
  '04-sports': import.meta.glob<string>(
    ['/src/frames/04-sports/*.*', '/src/frames/athlete/*.*'],
    { eager: true, import: 'default' },
  ),
  '05-theatre': import.meta.glob<string>(
    ['/src/frames/05-theatre/*.*', '/src/frames/actor/*.*'],
    { eager: true, import: 'default' },
  ),
};

function sortFrameUrls(modules: Record<string, string>): string[] {
  return Object.keys(modules)
    .filter((key) => IMAGE_EXT_REGEX.test(key))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((key) => modules[key]);
}

function resolveAllChapterUrls(): Record<ChapterConfig['id'], string[]> {
  const developerFallback = sortFrameUrls(CHAPTER_GLOBS['03-developer']);
  const introRaw = sortFrameUrls(CHAPTER_GLOBS['01-intro']);

  return {
    '01-intro': introRaw.length > 0 ? introRaw : developerFallback,
    '02-graduate': sortFrameUrls(CHAPTER_GLOBS['02-graduate']),
    '03-developer': developerFallback,
    '04-sports': sortFrameUrls(CHAPTER_GLOBS['04-sports']),
    '05-theatre': sortFrameUrls(CHAPTER_GLOBS['05-theatre']),
  };
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

function playHoverSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(850, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.025);

    gain.gain.setValueAtTime(0.02, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.028);
  } catch {
    // Ignore audio errors when autoplay policy blocks before interaction.
  }
}

function playClickSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.04);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  } catch {
    // Ignore audio errors when autoplay policy blocks before interaction.
  }
}

function useTypewriter(text: string, speed = 32, startDelay = 450, instant = false) {
  const [displayed, setDisplayed] = useState(instant ? text : '');

  useEffect(() => {
    if (instant) {
      setDisplayed(text);
      return;
    }

    let intervalId: number | undefined;
    const delayId = window.setTimeout(() => {
      let index = 0;
      intervalId = window.setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));
        if (index >= text.length && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(delayId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [text, speed, startDelay, instant]);

  return displayed;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

async function preloadSequence(
  urls: string[],
  isCancelled: () => boolean,
): Promise<ImageBitmap[]> {
  if (urls.length === 0) return [];

  const result: ImageBitmap[] = new Array(urls.length);
  const firstImg = await loadImage(urls[0]);
  if (isCancelled()) return [];

  const firstBitmap = await createImageBitmap(firstImg, {
    resizeWidth: 1280,
    resizeHeight: 720,
    resizeQuality: 'medium',
  });
  if (isCancelled()) {
    firstBitmap.close();
    return [];
  }
  result[0] = firstBitmap;

  const remaining = Array.from({ length: urls.length - 1 }, (_, i) => i + 1);
  let cursor = 0;
  const concurrency = 6;

  const worker = async () => {
    while (!isCancelled() && cursor < remaining.length) {
      const idx = remaining[cursor++];
      try {
        const img = await loadImage(urls[idx]);
        if (isCancelled()) return;
        const bitmap = await createImageBitmap(img, {
          resizeWidth: 1280,
          resizeHeight: 720,
          resizeQuality: 'medium',
        });
        if (isCancelled()) {
          bitmap.close();
          return;
        }
        result[idx] = bitmap;
      } catch {
        // Skip unreadable frame without interrupting sequence playback.
      }
    }
  };

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return result;
}

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const bitmapsMapRef = useRef<Map<string, ImageBitmap[]>>(new Map());
  const chapterUrlsRef = useRef<Record<ChapterConfig['id'], string[]>>(resolveAllChapterUrls());
  const updateScrollRef = useRef<() => void>(() => {});

  const activeChapterRef = useRef<number>(0);
  const targetFrame = useRef<number>(0);
  const currentFrame = useRef<number>(0);
  const targetOffsetX = useRef<number>(0);
  const currentOffsetX = useRef<number>(0);

  const lastDrawnChapter = useRef<number>(-1);
  const lastDrawnIndex = useRef<number>(-1);
  const lastDrawnOffsetX = useRef<number>(Number.NaN);

  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [headerToast, setHeaderToast] = useState(false);
  const [cursorHovered, setCursorHovered] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  const [selectedLayer, setSelectedLayer] = useState<ArchitectureLayer>('All');
  const [expandedTradeoffId, setExpandedTradeoffId] = useState<string | null>(null);
  const [demoProject, setDemoProject] = useState<ProjectItem | null>(null);

  const typewriterSubtitle = useTypewriter(
    CHAPTERS[0].subtitle ?? '',
    32,
    450,
    Boolean(shouldReduceMotion),
  );

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Transparent canvas paired with CSS mix-blend-multiply removes white frame backgrounds cleanly.
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const getChapterBitmaps = (chapterIdx: number): ImageBitmap[] => {
      const chapter = CHAPTERS[chapterIdx] ?? CHAPTERS[0];
      const own = bitmapsMapRef.current.get(chapter.id);
      if (own && own.length > 0) return own;
      return bitmapsMapRef.current.get('01-intro') ?? [];
    };

    const getChapterTargetOffset = (chapterIdx: number, vw: number): number => {
      if (vw < 768) return 0;
      const side = CHAPTERS[chapterIdx]?.avatarSide ?? 'right';
      return side === 'right' ? vw * 0.18 : -vw * 0.18;
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      targetOffsetX.current = getChapterTargetOffset(activeChapterRef.current, width);
      if (Math.abs(currentOffsetX.current) < 0.01 && width >= 768) {
        currentOffsetX.current = targetOffsetX.current;
      }
      lastDrawnIndex.current = -1;
    };

    const drawStage = (chapterIdx: number, frameIdx: number, offsetX: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      ctx.clearRect(0, 0, vw, vh);

      const bitmaps = getChapterBitmaps(chapterIdx);
      const bitmap = bitmaps[frameIdx];
      if (!bitmap) return;

      const drawHeight = vh * 0.9;
      const drawWidth = drawHeight * (16 / 9);
      const drawY = vh - drawHeight;
      const drawX = (vw - drawWidth) / 2 + offsetX;

      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(bitmap, drawX, drawY, drawWidth, drawHeight);

      // Softly feather the text-facing edge with destination-out so no frame border appears.
      const blendWidth = drawWidth * 0.18;
      ctx.globalCompositeOperation = 'destination-out';
      if (offsetX >= 0) {
        const gradient = ctx.createLinearGradient(drawX, 0, drawX + blendWidth, 0);
        gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(drawX, drawY, blendWidth, drawHeight);
      } else {
        const rightEdge = drawX + drawWidth;
        const gradient = ctx.createLinearGradient(rightEdge - blendWidth, 0, rightEdge, 0);
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 1)');
        ctx.fillStyle = gradient;
        ctx.fillRect(rightEdge - blendWidth, drawY, blendWidth, drawHeight);
      }
      ctx.globalCompositeOperation = 'source-over';
    };

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const probeY = scrollY + vh * 0.35;

      let nextChapter = 0;
      for (let i = 0; i < CHAPTERS.length; i++) {
        const el = sectionRefs.current[i];
        if (!el) continue;
        if (probeY >= el.offsetTop) {
          nextChapter = i;
        }
      }

      if (nextChapter !== activeChapterRef.current) {
        activeChapterRef.current = nextChapter;
        setActiveChapter(nextChapter);
      }

      const activeEl = sectionRefs.current[nextChapter];
      if (activeEl) {
        const scrollableSpan = Math.max(1, activeEl.offsetHeight - vh);
        const chapterProgress = Math.max(
          0,
          Math.min(1, (scrollY - activeEl.offsetTop) / scrollableSpan),
        );
        const bitmaps = getChapterBitmaps(nextChapter);
        if (bitmaps.length > 1) {
          targetFrame.current = chapterProgress * (bitmaps.length - 1);
        } else {
          targetFrame.current = 0;
        }
      }

      // Fade character canvas out smoothly once scrolling past Chapter 5 into Gallery/Credentials.
      const lastChapterEl = sectionRefs.current[CHAPTERS.length - 1];
      if (lastChapterEl && canvasRef.current) {
        const chapterEnd = lastChapterEl.offsetTop + lastChapterEl.offsetHeight - vh * 0.5;
        const fadeProgress = Math.max(0, Math.min(1, (scrollY - chapterEnd) / (vh * 0.45)));
        canvasRef.current.style.opacity = String(1 - fadeProgress);
      }

      targetOffsetX.current = getChapterTargetOffset(nextChapter, vw);
    };

    updateScrollRef.current = updateScrollState;

    resizeCanvas();
    currentOffsetX.current = getChapterTargetOffset(0, window.innerWidth);
    targetOffsetX.current = currentOffsetX.current;
    updateScrollState();
    drawStage(0, 0, currentOffsetX.current);

    const preloadAll = async () => {
      const isCancelled = () => cancelled;
      const urls = chapterUrlsRef.current;

      const introBitmaps = await preloadSequence(urls['01-intro'], isCancelled);
      if (cancelled) return;
      bitmapsMapRef.current.set('01-intro', introBitmaps);
      lastDrawnIndex.current = -1;
      updateScrollState();

      const remainingIds: ChapterConfig['id'][] = [
        '02-graduate',
        '03-developer',
        '04-sports',
        '05-theatre',
      ];

      for (const id of remainingIds) {
        if (cancelled) return;
        const seq = await preloadSequence(urls[id], isCancelled);
        if (cancelled) {
          for (const bmp of seq) bmp?.close();
          return;
        }
        bitmapsMapRef.current.set(id, seq);
        if (CHAPTERS[activeChapterRef.current]?.id === id) {
          lastDrawnIndex.current = -1;
          updateScrollState();
        }
      }
    };

    void preloadAll();

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!cursorVisible) {
        setCursorVisible(true);
      }
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
    };

    const handleResize = () => {
      resizeCanvas();
      updateScrollState();
    };

    const tick = () => {
      const chapterIdx = activeChapterRef.current;
      const bitmaps = getChapterBitmaps(chapterIdx);
      const maxIdx = Math.max(0, bitmaps.length - 1);

      const frameLerp = shouldReduceMotion ? 1 : 0.18;
      const offsetLerp = shouldReduceMotion ? 1 : 0.12;

      currentFrame.current += (targetFrame.current - currentFrame.current) * frameLerp;
      currentOffsetX.current += (targetOffsetX.current - currentOffsetX.current) * offsetLerp;

      const clampedIndex = Math.max(0, Math.min(maxIdx, Math.round(currentFrame.current)));
      const offsetChanged =
        Number.isNaN(lastDrawnOffsetX.current) ||
        Math.abs(currentOffsetX.current - lastDrawnOffsetX.current) > 0.35;

      if (
        chapterIdx !== lastDrawnChapter.current ||
        clampedIndex !== lastDrawnIndex.current ||
        offsetChanged
      ) {
        drawStage(chapterIdx, clampedIndex, currentOffsetX.current);
        lastDrawnChapter.current = chapterIdx;
        lastDrawnIndex.current = clampedIndex;
        lastDrawnOffsetX.current = currentOffsetX.current;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      for (const seq of bitmapsMapRef.current.values()) {
        for (const bitmap of seq) {
          bitmap?.close();
        }
      }
      bitmapsMapRef.current.clear();
    };
  }, [mouseX, mouseY, cursorVisible, shouldReduceMotion]);

  const scrollToChapter = (chapterIndex: number) => {
    playHoverSound();
    const target = sectionRefs.current[chapterIndex];
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const scrollToId = (id: string) => {
    playHoverSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleCopyEmail = async (fromHeader = false) => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      if (fromHeader) {
        setHeaderToast(true);
        window.setTimeout(() => setHeaderToast(false), 2000);
      } else {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  };

  const handleInteractiveEnter = useCallback(() => {
    playHoverSound();
    setCursorHovered(true);
  }, []);

  const handleInteractiveLeave = useCallback(() => {
    setCursorHovered(false);
  }, []);

  const interactiveHandlers = {
    onMouseEnter: handleInteractiveEnter,
    onMouseLeave: handleInteractiveLeave,
  };

  const filteredProjects =
    selectedLayer === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.layer === selectedLayer);

  return (
    <div className="relative min-h-screen w-full md:cursor-none">
      {/* Fixed 60fps GPU ImageBitmap Canvas with CSS mix-blend-multiply background removal */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 pointer-events-none mix-blend-multiply transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Custom Cursor (Desktop Only) */}
      <div
        className="hidden md:block fixed inset-0 z-50 pointer-events-none"
        style={{ opacity: cursorVisible ? 1 : 0, transition: 'opacity 150ms ease' }}
        aria-hidden="true"
      >
        <motion.div
          className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-[#141414]"
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
        <motion.div
          className="fixed top-0 left-0 w-[34px] h-[34px] rounded-full border border-[#141414]/35"
          style={{
            x: ringX,
            y: ringY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            scale: cursorHovered ? 1.45 : 1,
            backgroundColor: cursorHovered
              ? 'rgba(20, 20, 20, 0.06)'
              : 'rgba(20, 20, 20, 0)',
          }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: 'easeOut' }}
        />
      </div>

      {/* Fixed Top Navbar */}
      <header className="fixed top-0 left-0 w-full z-20 px-6 sm:px-10 md:px-14 py-6 flex justify-between items-center">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' })}
          className="group flex items-center gap-2.5 text-[#141414] bg-transparent border-0 p-0 md:cursor-none"
          {...interactiveHandlers}
        >
          <span
            className="text-[22px] sm:text-[26px] font-bold tracking-tight text-[#141414] uppercase transition-opacity duration-200 group-hover:opacity-75"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {SITE_CONFIG.name}®
          </span>
          <span className="text-[22px] sm:text-[26px] text-[#141414] select-none transition-transform duration-300 ease-out group-hover:rotate-45">
            ✳︎
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-8 md:-translate-x-6"
          aria-label="Chapter Navigation"
        >
          {CHAPTERS.map((chapter, idx) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToChapter(idx)}
              className={`group relative text-[16px] lg:text-[17px] bg-transparent border-0 py-1 px-0 transition-opacity duration-200 md:cursor-none ${
                activeChapter === idx
                  ? 'text-[#141414] font-medium opacity-100'
                  : 'text-[#141414] opacity-70 hover:opacity-100'
              }`}
              {...interactiveHandlers}
            >
              <span>{chapter.navLabel}</span>
              <span
                className={`pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-full bg-[#141414] origin-left transition-transform duration-300 ease-out ${
                  activeChapter === idx ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollToId('activities')}
            className="group relative text-[16px] lg:text-[17px] text-[#141414] opacity-70 hover:opacity-100 bg-transparent border-0 py-1 px-0 transition-opacity duration-200 md:cursor-none"
            {...interactiveHandlers}
          >
            <span>Gallery</span>
            <span className="pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-full bg-[#141414] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
          </button>
          <button
            type="button"
            onClick={() => scrollToId('para-formation')}
            className="group relative text-[16px] lg:text-[17px] text-[#141414] opacity-70 hover:opacity-100 bg-transparent border-0 py-1 px-0 transition-opacity duration-200 md:cursor-none"
            {...interactiveHandlers}
          >
            <span>Para-Formation</span>
            <span className="pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-full bg-[#141414] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
          </button>
          <button
            type="button"
            onClick={() => scrollToId('certificates')}
            className="group relative text-[16px] lg:text-[17px] text-[#141414] opacity-70 hover:opacity-100 bg-transparent border-0 py-1 px-0 transition-opacity duration-200 md:cursor-none"
            {...interactiveHandlers}
          >
            <span>Credentials</span>
            <span className="pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-full bg-[#141414] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
          </button>
        </nav>

        {/* Desktop Right CTA */}
        <button
          type="button"
          onClick={() => handleCopyEmail(true)}
          className="hidden md:inline-block bg-transparent border-0 p-0 text-[16px] lg:text-[17px] text-[#141414] underline underline-offset-4 decoration-[#141414]/80 hover:opacity-65 hover:-translate-y-[1px] transition-all duration-200 md:cursor-none"
          {...interactiveHandlers}
        >
          {headerToast ? `Copied: ${SITE_CONFIG.email}` : 'Get in touch'}
        </button>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden relative z-30 flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 bg-transparent border-0"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          <span
            className={`block w-6 h-[1.5px] bg-[#141414] transition-transform duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-y-[6.5px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[1.5px] bg-[#141414] transition-opacity duration-300 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[1.5px] bg-[#141414] transition-transform duration-300 ${
              mobileMenuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-19 bg-[#F3E1D3]/95 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-5 md:hidden">
          {CHAPTERS.map((chapter, idx) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToChapter(idx)}
              className="text-[26px] font-medium text-[#141414] bg-transparent border-0 p-0"
            >
              {chapter.navLabel}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollToId('activities')}
            className="text-[26px] font-medium text-[#141414] bg-transparent border-0 p-0"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => scrollToId('para-formation')}
            className="text-[26px] font-medium text-[#141414] bg-transparent border-0 p-0"
          >
            Para-Formation
          </button>
          <button
            type="button"
            onClick={() => scrollToId('certificates')}
            className="text-[26px] font-medium text-[#141414] bg-transparent border-0 p-0"
          >
            Credentials
          </button>
          <button
            type="button"
            onClick={() => {
              void handleCopyEmail(true);
              setMobileMenuOpen(false);
            }}
            className="text-[26px] font-medium text-[#141414] underline underline-offset-4 decoration-[#141414]/80 bg-transparent border-0 p-0"
          >
            {headerToast ? 'Email copied' : 'Get in touch'}
          </button>
        </div>
      )}

      {/* Right-Edge Minimal Chapter Dot Indicator */}
      <aside
        className="fixed right-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-3"
        aria-label="Scroll Chapter Progress"
      >
        {CHAPTERS.map((chapter, idx) => {
          const isActive = activeChapter === idx;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToChapter(idx)}
              aria-label={`Jump to ${chapter.navLabel}`}
              title={chapter.navLabel}
              className="p-1 bg-transparent border-0 flex items-center justify-center md:cursor-none"
              {...interactiveHandlers}
            >
              <span
                className={`block rounded-full bg-[#141414] transition-all duration-300 ${
                  isActive ? 'h-6 w-1.5 opacity-100' : 'h-1.5 w-1.5 opacity-30 hover:opacity-65'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* 5-Chapter Scroll Storytelling Container */}
      <main className="relative z-10">
        {CHAPTERS.map((chapter, idx) => {
          const isIntro = chapter.id === '01-intro';
          const alignClass = chapter.avatarSide === 'right' ? 'mr-auto' : 'ml-auto';

          return (
            <section
              key={chapter.id}
              id={chapter.id}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              className={isIntro ? 'min-h-[220vh] relative' : 'min-h-[240vh] relative'}
            >
              <div className="sticky top-0 h-screen flex items-center px-6 sm:px-10 md:px-14 pointer-events-none">
                <div
                  className={`${
                    chapter.id === '03-developer' ? 'max-w-[590px]' : 'max-w-[540px]'
                  } w-full pointer-events-auto ${alignClass}`}
                >
                  {chapter.id === '01-intro' && (
                    <div>
                      <div
                        className="pointer-events-none select-none mb-5"
                        style={{ fontSize: 'clamp(20px, 2.2vw, 27px)', lineHeight: 1.35 }}
                      >
                        <span className="font-semibold text-[#3A3532]">{chapter.eyebrow}</span>
                        <br />
                        <span className="font-normal text-[#5A524C]">{chapter.headline}</span>
                      </div>

                      <p
                        className="text-[#141414] mb-8 font-normal min-h-[76px]"
                        style={{ fontSize: 'clamp(20px, 2.2vw, 27px)', lineHeight: 1.35 }}
                      >
                        {typewriterSubtitle}
                        <span
                          className="inline-block w-[1.5px] h-[1.05em] bg-[#141414] align-middle ml-[3px] animate-cursor-blink"
                          aria-hidden="true"
                        />
                      </p>

                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: shouldReduceMotion ? 0 : 0.4,
                          duration: shouldReduceMotion ? 0 : 0.4,
                          ease: 'easeOut',
                        }}
                        className="flex flex-col items-start gap-2.5"
                      >
                        <div className="flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            onClick={() => scrollToChapter(2)}
                            className="inline-flex items-center justify-center bg-[#141414] text-[#F3E1D3] rounded-full text-[14px] sm:text-[15px] font-normal px-5 sm:px-6 py-2.5 whitespace-nowrap hover:bg-[#2B2623] hover:-translate-y-[1px] transition-all duration-200 md:cursor-none"
                            {...interactiveHandlers}
                          >
                            Explore Selected Work
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(false)}
                            className="inline-flex items-center justify-center bg-[#141414] text-[#F3E1D3] rounded-full text-[14px] sm:text-[15px] font-normal px-5 sm:px-6 py-2.5 whitespace-nowrap hover:bg-[#2B2623] hover:-translate-y-[1px] transition-all duration-200 md:cursor-none"
                            {...interactiveHandlers}
                          >
                            Get in Touch
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopyEmail(false)}
                          className="inline-flex items-center gap-2.5 bg-transparent text-[#141414] border border-[#141414] rounded-full text-[14px] sm:text-[15px] font-normal px-5 sm:px-6 py-2.5 whitespace-nowrap hover:bg-[#141414] hover:text-[#F3E1D3] transition-colors duration-200 md:cursor-none"
                          {...interactiveHandlers}
                        >
                          <span>
                            {copied
                              ? `Copied: ${SITE_CONFIG.email}`
                              : `Reach out: ${SITE_CONFIG.email}`}
                          </span>
                          {copied ? <Check size={14} /> : <Copy size={14} />}
                        </button>
                      </motion.div>
                    </div>
                  )}

                  {chapter.id === '02-graduate' && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.35 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
                      className="space-y-5"
                    >
                      <div>
                        <p className="text-[13px] font-medium text-[#5A524C] mb-1.5">
                          02 / Education
                        </p>
                        <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#141414] leading-tight">
                          {chapter.title}
                        </h2>
                      </div>

                      <div className="bg-[#F3E1D3]/80 backdrop-blur-md border border-[#141414]/15 rounded-2xl p-6 text-[#141414] space-y-4">
                        <div>
                          <h3 className="text-[18px] font-semibold text-[#141414]">
                            {chapter.degree}
                          </h3>
                          <p className="text-[14px] text-[#5A524C] mt-1">{chapter.institution}</p>
                        </div>

                        <ul className="space-y-3 text-[14px] sm:text-[15px] leading-relaxed text-[#3A3532]">
                          {chapter.highlights?.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {chapter.id === '03-developer' && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
                      className="space-y-3.5"
                    >
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <p className="text-[13px] font-medium text-[#5A524C] mb-1">
                            03 / Engineering
                          </p>
                          <h2 className="text-[26px] sm:text-[31px] font-semibold tracking-tight text-[#141414] leading-tight">
                            {chapter.title}
                          </h2>
                        </div>
                        <a
                          href={SITE_CONFIG.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#141414] underline underline-offset-4 hover:opacity-60 transition-opacity md:cursor-none shrink-0"
                          {...interactiveHandlers}
                        >
                          GitHub
                          <ArrowUpRight size={14} />
                        </a>
                      </div>

                      {/* Interactive Architecture / Stack Lens */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {ARCHITECTURE_LAYERS.map((layer) => {
                          const active = selectedLayer === layer;
                          return (
                            <button
                              key={layer}
                              type="button"
                              onClick={() => {
                                setSelectedLayer(layer);
                                window.requestAnimationFrame(() => updateScrollRef.current());
                              }}
                              className={`px-3 py-1 rounded-full text-[12px] border transition-colors md:cursor-none ${
                                active
                                  ? 'bg-[#141414] text-[#F3E1D3] border-[#141414]'
                                  : 'bg-[#F3E1D3]/80 backdrop-blur-md border-[#141414]/18 text-[#141414] hover:border-[#141414]/50'
                              }`}
                              {...interactiveHandlers}
                            >
                              {layer}
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[62vh] overflow-y-auto pr-1">
                        {filteredProjects.map((project) => {
                          const isExpanded = expandedTradeoffId === project.id;
                          return (
                            <motion.div
                              key={project.id}
                              layout={!shouldReduceMotion}
                              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                              className="bg-[#F3E1D3]/85 backdrop-blur-md border border-[#141414]/15 rounded-2xl p-4 text-[#141414] hover:border-[#141414]/40 transition-colors flex flex-col justify-between"
                              {...interactiveHandlers}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-[11px] font-medium text-[#5A524C]">
                                    {project.category}
                                  </p>
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#141414]/8 text-[#141414]">
                                    {project.layer}
                                  </span>
                                </div>
                                <h3 className="text-[16px] font-semibold text-[#141414] mt-0.5">
                                  {project.title}
                                </h3>
                                <p className="text-[12.5px] leading-snug text-[#3A3532] mt-1.5">
                                  {project.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5 mt-2.5">
                                  {project.tags.map((t) => (
                                    <span
                                      key={t}
                                      className="text-[11px] px-2 py-0.5 rounded-full bg-[#141414]/8 text-[#141414]"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>

                                {isExpanded && (
                                  <div className="mt-3 pt-2.5 border-t border-[#141414]/12 space-y-1.5 text-[11.5px] text-[#3A3532]">
                                    <p>
                                      <strong className="text-[#141414]">Challenge:</strong>{' '}
                                      {project.challenge}
                                    </p>
                                    <p>
                                      <strong className="text-[#141414]">Decision:</strong>{' '}
                                      {project.architectureDecision}
                                    </p>
                                    <p>
                                      <strong className="text-[#141414]">Outcome:</strong>{' '}
                                      {project.outcome}
                                    </p>
                                  </div>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center gap-2 mt-3 pt-2.5 border-t border-[#141414]/10">
                                <button
                                  type="button"
                                  onClick={() => setDemoProject(project)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] text-[#F3E1D3] text-[11.5px] hover:bg-[#2B2623] transition-colors md:cursor-none"
                                >
                                  <Play size={11} />
                                  Launch Live Demo
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedTradeoffId(isExpanded ? null : project.id)
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#141414]/20 text-[11.5px] text-[#141414] hover:bg-[#141414]/8 transition-colors md:cursor-none"
                                >
                                  Tradeoffs
                                  <ChevronDown
                                    size={12}
                                    className={`transition-transform ${
                                      isExpanded ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {chapter.id === '04-sports' && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.35 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
                      className="space-y-5"
                    >
                      <div>
                        <p className="text-[13px] font-medium text-[#5A524C] mb-1.5">
                          04 / Athletics &amp; Community
                        </p>
                        <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#141414] leading-tight">
                          {chapter.title}
                        </h2>
                        <p className="text-[16px] text-[#5A524C] mt-2">{chapter.subtitle}</p>
                      </div>

                      <div className="bg-[#F3E1D3]/80 backdrop-blur-md border border-[#141414]/15 rounded-2xl p-6 text-[#141414]">
                        <ul className="space-y-3.5 text-[14px] sm:text-[15px] leading-relaxed text-[#3A3532]">
                          {chapter.highlights?.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {chapter.id === '05-theatre' && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.35 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
                      className="space-y-5"
                    >
                      <div>
                        <p className="text-[13px] font-medium text-[#5A524C] mb-1.5">
                          05 / Arts &amp; Storytelling
                        </p>
                        <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#141414] leading-tight">
                          {chapter.title}
                        </h2>
                        <p className="text-[16px] text-[#5A524C] mt-2">{chapter.subtitle}</p>
                      </div>

                      <div className="bg-[#F3E1D3]/80 backdrop-blur-md border border-[#141414]/15 rounded-2xl p-6 text-[#141414] space-y-5">
                        <ul className="space-y-3 text-[14px] sm:text-[15px] leading-relaxed text-[#3A3532]">
                          {chapter.highlights?.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-3 border-t border-[#141414]/12 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-[13px] text-[#5A524C]">
                            {SITE_CONFIG.fullName} · {SITE_CONFIG.location}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(false)}
                            className="inline-flex items-center gap-2 bg-[#141414] text-[#F3E1D3] rounded-full text-[13px] px-4 py-2 hover:bg-[#2B2623] transition-colors md:cursor-none"
                            {...interactiveHandlers}
                          >
                            <span>
                              {copied ? `Copied: ${SITE_CONFIG.email}` : SITE_CONFIG.email}
                            </span>
                            {copied ? <Check size={13} /> : <Copy size={13} />}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {/* Para-Activities & Extracurricular Gallery */}
      <ActivitiesGallery
        onInteractiveEnter={handleInteractiveEnter}
        onInteractiveLeave={handleInteractiveLeave}
        onLayoutChange={() => updateScrollRef.current()}
      />

      {/* Para-University & Para-Formation */}
      <ParaUniversitySection
        onInteractiveEnter={handleInteractiveEnter}
        onInteractiveLeave={handleInteractiveLeave}
        onLayoutChange={() => updateScrollRef.current()}
      />

      {/* Verified Certificates & Credentials */}
      <CertificatesSection
        onInteractiveEnter={handleInteractiveEnter}
        onInteractiveLeave={handleInteractiveLeave}
      />

      {/* Lazy-Mounted Project Live Demo Modal */}
      <LiveDemoModal project={demoProject} onClose={() => setDemoProject(null)} />
    </div>
  );
}
