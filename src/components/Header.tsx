'use client';

import { useState, type RefObject } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { X, Menu } from 'lucide-react';
import { Button } from './ui/Button';
import { ThemeToggle } from './ui/ThemeToggle';
import { SITE_CONFIG, CHAPTERS, type ChapterConfig } from '../App';

interface HeaderProps {
  activeChapter: number;
  onChapterChange: (index: number) => void;
  onScrollToId: (id: string) => void;
  sectionRefs: RefObject<(HTMLElement | null)[]>;
}

export function Header({
  activeChapter,
  onChapterChange,
  onScrollToId,
  sectionRefs,
}: HeaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToChapter = (chapterIndex: number) => {
    const target = sectionRefs.current[chapterIndex];
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
    onChapterChange(chapterIndex);
    setMobileMenuOpen(false);
  };

  const handleScrollToId = (id: string) => {
    onScrollToId(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[30] px-6 sm:px-10 md:px-14 py-4 bg-primary/80 backdrop-blur-md border-b border-subtle">
      <div className="flex items-center justify-between gap-4">
        {/* Logo */}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' })}
          aria-label={`${SITE_CONFIG.name} home`}
          className="flex items-center gap-2 p-0"
        >
          <img
            src="/logoabde.png"
            alt={`${SITE_CONFIG.name} logo`}
            className="h-9 sm:h-10 w-auto max-w-[160px] object-contain mix-blend-multiply transition-transform duration-200 hover:scale-105"
          />
        </Button>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Chapter Navigation"
        >
          {CHAPTERS.map((chapter: ChapterConfig, idx: number) => (
            <Button
              key={chapter.id}
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => scrollToChapter(idx)}
              className={`relative px-3 py-2 text-body-sm font-medium transition-colors ${
                activeChapter === idx
                  ? 'text-primary'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              {chapter.navLabel}
              <span
                className={`absolute left-0 bottom-0 h-[2px] w-full bg-primary origin-left transition-transform duration-300 ease-out ${
                  activeChapter === idx ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                }`}
              />
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => handleScrollToId('activities')}
            className="relative px-3 py-2 text-body-sm font-medium text-secondary hover:text-primary transition-colors"
          >
            Gallery
            <span className="absolute left-0 bottom-0 h-[2px] w-full bg-primary origin-left scale-x-0 hover:scale-x-100 transition-transform duration-300 ease-out" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => handleScrollToId('para-formation')}
            className="relative px-3 py-2 text-body-sm font-medium text-secondary hover:text-primary transition-colors"
          >
            Para-Formation
            <span className="absolute left-0 bottom-0 h-[2px] w-full bg-primary origin-left scale-x-0 hover:scale-x-100 transition-transform duration-300 ease-out" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => handleScrollToId('certificates')}
            className="relative px-3 py-2 text-body-sm font-medium text-secondary hover:text-primary transition-colors"
          >
            Credentials
            <span className="absolute left-0 bottom-0 h-[2px] w-full bg-primary origin-left scale-x-0 hover:scale-x-100 transition-transform duration-300 ease-out" />
          </Button>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => handleScrollToId('certificates')}
            className="gap-2"
          >
            Get in touch
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="md:hidden w-10 h-10 p-0"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: 'easeOut' }}
          className="md:hidden overflow-hidden border-t border-subtle mt-4 pt-4"
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile Chapter Navigation">
            {CHAPTERS.map((chapter: ChapterConfig, idx: number) => (
              <Button
                key={chapter.id}
                type="button"
                variant="ghost"
                size="md"
                className={`w-full justify-start px-4 py-3 text-body font-medium ${
                  activeChapter === idx ? 'text-primary' : 'text-secondary'
                }`}
                onClick={() => scrollToChapter(idx)}
              >
                {chapter.navLabel}
              </Button>
            ))}
            <Button
              type="button"
              variant="ghost"
              size="md"
              className="w-full justify-start px-4 py-3 text-body font-medium text-secondary"
              onClick={() => handleScrollToId('activities')}
            >
              Gallery
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="md"
              className="w-full justify-start px-4 py-3 text-body font-medium text-secondary"
              onClick={() => handleScrollToId('para-formation')}
            >
              Para-Formation
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="md"
              className="w-full justify-start px-4 py-3 text-body font-medium text-secondary"
              onClick={() => handleScrollToId('certificates')}
            >
              Credentials
            </Button>
            <div className="flex items-center gap-2 pt-2 border-t border-subtle">
              <ThemeToggle />
              <Button
                type="button"
                variant="primary"
                size="md"
                className="flex-1"
                onClick={() => {
                  handleScrollToId('certificates');
                  setMobileMenuOpen(false);
                }}
              >
                Get in touch
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </header>
  );
}