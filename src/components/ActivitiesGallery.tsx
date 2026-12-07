import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  ACTIVITIES,
  type ActivityCategory,
  type ActivityItem,
} from '../data/activities';
import { ModalShell } from './ModalShell';

const CATEGORIES: ActivityCategory[] = [
  'All',
  'Community & Leadership',
  'Hackathons & Events',
  'Creative Tech',
];

interface ActivitiesGalleryProps {
  onInteractiveEnter?: () => void;
  onInteractiveLeave?: () => void;
  onLayoutChange?: () => void;
}

export function ActivitiesGallery({
  onInteractiveEnter,
  onInteractiveLeave,
  onLayoutChange,
}: ActivitiesGalleryProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>('All');
  const [activeItem, setActiveItem] = useState<ActivityItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const filtered =
    selectedCategory === 'All'
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === selectedCategory);

  const handleFilterClick = (category: ActivityCategory) => {
    setSelectedCategory(category);
    if (onLayoutChange) {
      window.requestAnimationFrame(() => onLayoutChange());
    }
  };

  const openModal = (item: ActivityItem) => {
    setActiveItem(item);
    setPhotoIndex(0);
  };

  return (
    <section
      id="activities"
      className="relative z-10 px-6 sm:px-10 md:px-14 py-24 max-w-6xl mx-auto"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
        className="space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="text-[13px] font-medium text-[#5A524C] mb-1.5">
              06 / Para-Activities &amp; Fieldwork
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-tight text-[#141414] leading-tight">
              Extracurricular Gallery
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#5A524C] mt-2 max-w-2xl">
              Community initiatives, stage craft, and technical workshops beyond the editor.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleFilterClick(category)}
                  onMouseEnter={onInteractiveEnter}
                  onMouseLeave={onInteractiveLeave}
                  className={`px-4 py-1.5 rounded-full text-[13px] border transition-colors md:cursor-none ${
                    active
                      ? 'bg-[#141414] text-[#F3E1D3] border-[#141414]'
                      : 'bg-[#F3E1D3]/80 text-[#141414] border-[#141414]/20 hover:border-[#141414]/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* CLS-Safe Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              layout={!shouldReduceMotion}
              onClick={() => openModal(item)}
              onMouseEnter={onInteractiveEnter}
              onMouseLeave={onInteractiveLeave}
              className="group text-left bg-[#F3E1D3]/85 backdrop-blur-md border border-[#141414]/15 rounded-2xl p-4 hover:border-[#141414]/45 transition-colors md:cursor-none"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#141414]/10 bg-[#EAD5C4]">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="mt-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[12px] text-[#5A524C]">
                  <span>{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="text-[18px] font-semibold text-[#141414]">{item.title}</h3>
                <p className="text-[13.5px] text-[#3A3532] leading-relaxed">{item.summary}</p>
                <p className="text-[12.5px] font-medium text-[#141414] pt-1">
                  {item.role} · {item.organization}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Accessible Lightbox Modal */}
      <ModalShell
        open={activeItem !== null}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title ?? ''}
        subtitle={
          activeItem ? `${activeItem.role} · ${activeItem.organization} · ${activeItem.date}` : ''
        }
        maxWidthClass="max-w-3xl"
      >
        {activeItem && (
          <div className="space-y-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#141414]/15 bg-[#EAD5C4]">
              <img
                src={activeItem.images[photoIndex] ?? activeItem.thumbnail}
                alt={`${activeItem.title} photo ${photoIndex + 1}`}
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />

              {activeItem.images.length > 1 && (
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setPhotoIndex(
                        (prev) => (prev - 1 + activeItem.images.length) % activeItem.images.length,
                      )
                    }
                    className="w-9 h-9 rounded-full bg-[#F3E1D3]/90 border border-[#141414]/20 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-[#F3E1D3] transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="px-3 py-1 rounded-full bg-[#F3E1D3]/90 border border-[#141414]/15 text-[12px] font-medium text-[#141414]">
                    {photoIndex + 1} / {activeItem.images.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setPhotoIndex((prev) => (prev + 1) % activeItem.images.length)
                    }
                    className="w-9 h-9 rounded-full bg-[#F3E1D3]/90 border border-[#141414]/20 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-[#F3E1D3] transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-[15px] leading-relaxed text-[#141414]">{activeItem.summary}</p>
              <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#FAF2EB] border border-[#141414]/12">
                <Sparkles size={16} className="shrink-0 mt-0.5 text-[#141414]" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#5A524C]">
                    Key Takeaway &amp; Impact
                  </p>
                  <p className="text-[14px] text-[#141414] mt-1">{activeItem.impact}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </ModalShell>
    </section>
  );
}
