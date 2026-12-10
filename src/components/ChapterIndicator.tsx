'use client';

import { CHAPTERS, type ChapterConfig } from '../App';
import { Button } from './ui/Button';

interface ChapterIndicatorProps {
  activeChapter: number;
  onChapterChange: (index: number) => void;
}

export function ChapterIndicator({ activeChapter, onChapterChange }: ChapterIndicatorProps) {
  return (
    <aside
      className="fixed right-6 top-1/2 -translate-y-1/2 z-[20] hidden md:flex flex-col items-center gap-3"
      aria-label="Scroll Chapter Progress"
    >
      {CHAPTERS.map((chapter: ChapterConfig, idx: number) => {
        const isActive = activeChapter === idx;
        return (
          <Button
            key={chapter.id}
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChapterChange(idx)}
            aria-label={`Jump to ${chapter.navLabel}`}
            title={chapter.navLabel}
            className="p-1.5 w-10 h-10"
          >
            <span
              className={`block rounded-full bg-primary transition-all duration-300 ease-out ${
                isActive ? 'h-6 w-2 opacity-100' : 'h-2 w-2 opacity-30 hover:opacity-60'
              }`}
            />
          </Button>
        );
      })}
    </aside>
  );
}