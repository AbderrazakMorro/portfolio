import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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
import { Header } from './components/Header';
import { ChapterIndicator } from './components/ChapterIndicator';
import { ThemeProvider } from './components/ui/ThemeProvider';
import { SkipLink } from './components/ui/SkipLink';

export interface ChapterConfig {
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

export const CHAPTERS: ChapterConfig[] = [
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

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  'All',
  'Frontend',
  'Backend',
  'Data/Infra',
  'Creative Tech',
];

export const SITE_CONFIG = {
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

function AppContent() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const bitmapsMapRef = useRef<Map<string, ImageBitmap[]>>(new Map());
  const chapterUrlsRef = useRef<Record<ChapterConfig['id'], string[]>>(resolveAllChapterUrls());
  const updateScrollRef = useRef<() => void>(() => { });

  const activeChapterRef = useRef<number>(0);
  const targetFrame = useRef<number>(0);
  const currentFrame = useRef<number>(0);
  const targetOffsetX = useRef<number>(0);
  const currentOffsetX = useRef<number>(0);

  const lastDrawnChapter = useRef<number>(-1);
  const lastDrawnIndex = useRef<number>(-1);
  const lastDrawnOffsetX = useRef<number>(Number.NaN);

  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const [selectedLayer, setSelectedLayer] = useState<ArchitectureLayer>('All');
  const [expandedTradeoffId, setExpandedTradeoffId] = useState<string | null>(null);
  const [demoProject, setDemoProject] = useState<ProjectItem | null>(null);

  const typewriterSubtitle = useTypewriter(
    CHAPTERS[0].subtitle ?? '',
    32,
    450,
    Boolean(shouldReduceMotion),
  );

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const canvas = canvasRef.current;
    if (!canvas) return;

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

      // Dark-mode overhead spotlight on character
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        const centerX = drawX + drawWidth / 2;
        const centerY = drawY + drawHeight * 0.15; // Spotlight center above character head
        const radius = Math.max(drawWidth, drawHeight) * 0.7;
        const spotlight = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        spotlight.addColorStop(0, 'rgba(243, 225, 211, 0.18)');   // Bright center (cream)
        spotlight.addColorStop(0.35, 'rgba(243, 225, 211, 0.08)'); // Mid falloff
        spotlight.addColorStop(1, 'rgba(243, 225, 211, 0)');       // Transparent edge
        ctx.globalCompositeOperation = 'lighter'; // Additive light
        ctx.fillStyle = spotlight;
        ctx.fillRect(drawX, drawY, drawWidth, drawHeight);
        ctx.globalCompositeOperation = 'source-over';
      }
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

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', handleResize);
      for (const seq of bitmapsMapRef.current.values()) {
        for (const bitmap of seq) {
          bitmap?.close();
        }
      }
      bitmapsMapRef.current.clear();
    };
  }, [shouldReduceMotion]);

  const scrollToChapter = useCallback((chapterIndex: number) => {
    const target = sectionRefs.current[chapterIndex];
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  }, [shouldReduceMotion]);

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  }, [shouldReduceMotion]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  }, []);

  const filteredProjects =
    selectedLayer === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.layer === selectedLayer);

  return (
    <div className="relative min-h-screen w-full bg-primary text-primary">
      <SkipLink />
      
      {/* Background Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 pointer-events-none mix-blend-multiply transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Header */}
      <Header
        activeChapter={activeChapter}
        onChapterChange={setActiveChapter}
        onScrollToId={scrollToId}
        sectionRefs={sectionRefs}
      />

      {/* Chapter Indicator */}
      <ChapterIndicator
        activeChapter={activeChapter}
        onChapterChange={setActiveChapter}
      />

      {/* Main Content */}
      <main id="main-content" className="relative z-10">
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
              className={`${isIntro ? 'min-h-[220vh]' : 'min-h-[240vh]'} relative`}
            >
              <div className="sticky top-0 h-screen flex items-center px-6 sm:px-10 md:px-14 pointer-events-none">
                <div
                  className={`${chapter.id === '03-developer' ? 'max-w-[590px]' : 'max-w-[540px]'} w-full pointer-events-auto ${alignClass}`}
                >
                  {chapter.id === '01-intro' && (
                    <IntroChapter
                      chapter={chapter}
                      typewriterSubtitle={typewriterSubtitle}
                      copied={copied}
                      onCopyEmail={handleCopyEmail}
                      scrollToChapter={scrollToChapter}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  )}

                  {chapter.id === '02-graduate' && (
                    <GraduateChapter chapter={chapter} shouldReduceMotion={shouldReduceMotion} />
                  )}

                  {chapter.id === '03-developer' && (
                    <DeveloperChapter
                      chapter={chapter}
                      selectedLayer={selectedLayer}
                      setSelectedLayer={setSelectedLayer}
                      filteredProjects={filteredProjects}
                      expandedTradeoffId={expandedTradeoffId}
                      setExpandedTradeoffId={setExpandedTradeoffId}
                      setDemoProject={setDemoProject}
                      updateScrollRef={updateScrollRef}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  )}

                  {chapter.id === '04-sports' && (
                    <SportsChapter chapter={chapter} shouldReduceMotion={shouldReduceMotion} />
                  )}

                  {chapter.id === '05-theatre' && (
                    <TheatreChapter
                      chapter={chapter}
                      copied={copied}
                      onCopyEmail={handleCopyEmail}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {/* Additional Sections */}
      <ActivitiesGallery
        onLayoutChange={() => updateScrollRef.current()}
      />

      <ParaUniversitySection
        onLayoutChange={() => updateScrollRef.current()}
      />

      <CertificatesSection />

      {/* Live Demo Modal */}
      <LiveDemoModal project={demoProject} onClose={() => setDemoProject(null)} />
    </div>
  );
}

// Chapter Components
function IntroChapter({
  chapter,
  typewriterSubtitle,
  copied,
  onCopyEmail,
  scrollToChapter,
  shouldReduceMotion,
}: {
  chapter: ChapterConfig;
  typewriterSubtitle: string;
  copied: boolean;
  onCopyEmail: () => void;
  scrollToChapter: (index: number) => void;
  shouldReduceMotion: boolean;
}) {
  return (
    <div>
      <div className="mb-8">
        <p className="text-display-sm font-semibold text-primary/70 mb-2">{chapter.eyebrow}</p>
        <h1 className="text-display-lg font-normal text-secondary">{chapter.headline}</h1>
      </div>

      <p className="text-display-sm font-normal text-primary mb-10 min-h-[80px] leading-snug">
        {typewriterSubtitle}
        <span className="inline-block w-[2px] h-[1.05em] bg-primary align-middle ml-2 animate-cursor-blink" aria-hidden="true" />
      </p>

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: shouldReduceMotion ? 0 : 0.4,
          duration: shouldReduceMotion ? 0 : 0.4,
          ease: 'easeOut',
        }}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => scrollToChapter(2)}
            className="btn btn-primary btn-lg"
          >
            Explore Selected Work
          </button>
          <button
            type="button"
            onClick={onCopyEmail}
            className="btn btn-secondary btn-lg"
          >
            Get in Touch
          </button>
        </div>

        <button
          type="button"
          onClick={onCopyEmail}
          className="btn btn-outline btn-lg gap-3"
        >
          <span>{copied ? `Copied: ${SITE_CONFIG.email}` : `Reach out: ${SITE_CONFIG.email}`}</span>
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
      </motion.div>
    </div>
  );
}

function GraduateChapter({
  chapter,
  shouldReduceMotion,
}: {
  chapter: ChapterConfig;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
      className="space-y-8"
    >
      <div>
        <p className="text-caption font-medium text-secondary mb-2">02 / Education</p>
        <h2 className="text-heading-xl font-semibold tracking-tight text-primary leading-tight">
          {chapter.title}
        </h2>
      </div>

      <div className="card card-elevated p-8 space-y-6">
        <div>
          <h3 className="text-heading-md font-semibold text-primary">{chapter.degree}</h3>
          <p className="text-body text-secondary mt-1">{chapter.institution}</p>
        </div>

        <ul className="space-y-4 text-body leading-relaxed text-primary/80">
          {chapter.highlights?.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function DeveloperChapter({
  chapter,
  selectedLayer,
  setSelectedLayer,
  filteredProjects,
  expandedTradeoffId,
  setExpandedTradeoffId,
  setDemoProject,
  updateScrollRef,
  shouldReduceMotion,
}: {
  chapter: ChapterConfig;
  selectedLayer: ArchitectureLayer;
  setSelectedLayer: (layer: ArchitectureLayer) => void;
  filteredProjects: ProjectItem[];
  expandedTradeoffId: string | null;
  setExpandedTradeoffId: (id: string | null) => void;
  setDemoProject: (project: ProjectItem | null) => void;
  updateScrollRef: { current: () => void };
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
      className="space-y-8"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-caption font-medium text-secondary mb-1">03 / Engineering</p>
          <h2 className="text-heading-xl font-semibold tracking-tight text-primary leading-tight">
            {chapter.title}
          </h2>
        </div>
        <a
          href={SITE_CONFIG.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-body-sm font-medium text-primary underline underline-offset-4 hover:opacity-60 transition-opacity shrink-0"
        >
          GitHub
          <ArrowUpRight size={16} />
        </a>
      </div>

      {/* Architecture Layer Filters */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by architecture layer">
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
              className={`px-4 py-1.5 rounded-full text-caption font-medium border transition-colors ${
                active
                  ? 'bg-primary text-bg-primary border-primary'
                  : 'bg-surface text-primary border-subtle hover:border-primary/50'
              }`}
            >
              {layer}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto pr-2">
        {filteredProjects.map((project) => {
          const isExpanded = expandedTradeoffId === project.id;
          return (
            <motion.div
              key={project.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: 'easeOut' }}
              className="card card-interactive p-6 flex flex-col"
            >
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-caption font-medium text-secondary">{project.category}</span>
                  <span className="text-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {project.layer}
                  </span>
                </div>
                <h3 className="text-heading-sm font-semibold text-primary mb-2">{project.title}</h3>
                <p className="text-body-sm leading-relaxed text-primary/70 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="text-caption px-2.5 py-0.5 rounded-full bg-primary/10 text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {isExpanded && (
                  <div className="mt-5 pt-4 border-t border-subtle space-y-3 text-body-sm text-primary/70">
                    <p><strong className="text-primary">Challenge:</strong> {project.challenge}</p>
                    <p><strong className="text-primary">Decision:</strong> {project.architectureDecision}</p>
                    <p><strong className="text-primary">Outcome:</strong> {project.outcome}</p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-subtle">
                <button
                  type="button"
                  onClick={() => setDemoProject(project)}
                  className="btn btn-primary btn-sm gap-2"
                >
                  <Play size={14} />
                  Launch Live Demo
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedTradeoffId(isExpanded ? null : project.id)}
                  className="btn btn-outline btn-sm gap-1.5"
                >
                  Tradeoffs
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ease-out ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

function SportsChapter({
  chapter,
  shouldReduceMotion,
}: {
  chapter: ChapterConfig;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
      className="space-y-8"
    >
      <div>
        <p className="text-caption font-medium text-secondary mb-1.5">04 / Athletics &amp; Community</p>
        <h2 className="text-heading-xl font-semibold tracking-tight text-primary leading-tight">
          {chapter.title}
        </h2>
        <p className="text-body text-secondary mt-2">{chapter.subtitle}</p>
      </div>

      <div className="card card-elevated p-8">
        <ul className="space-y-4 text-body leading-relaxed text-primary/80">
          {chapter.highlights?.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function TheatreChapter({
  chapter,
  copied,
  onCopyEmail,
  shouldReduceMotion,
}: {
  chapter: ChapterConfig;
  copied: boolean;
  onCopyEmail: () => void;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
      className="space-y-8"
    >
      <div>
        <p className="text-caption font-medium text-secondary mb-1.5">05 / Arts &amp; Storytelling</p>
        <h2 className="text-heading-xl font-semibold tracking-tight text-primary leading-tight">
          {chapter.title}
        </h2>
        <p className="text-body text-secondary mt-2">{chapter.subtitle}</p>
      </div>

      <div className="card card-elevated p-8 space-y-6">
        <ul className="space-y-3 text-body leading-relaxed text-primary/80">
          {chapter.highlights?.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-subtle flex flex-wrap items-center justify-between gap-4">
          <span className="text-body-sm text-secondary">
            {SITE_CONFIG.fullName} · {SITE_CONFIG.location}
          </span>
          <button
            type="button"
            onClick={onCopyEmail}
            className="btn btn-primary gap-2"
          >
            <span>{copied ? `Copied: ${SITE_CONFIG.email}` : SITE_CONFIG.email}</span>
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}