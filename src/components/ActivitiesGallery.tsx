'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  ACTIVITIES,
  type ActivityCategory,
  type ActivityItem,
} from '../data/activities';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';

const CATEGORIES: ActivityCategory[] = [
  'All',
  'Community & Leadership',
  'Hackathons & Events',
  'Creative Tech',
];

interface ActivitiesGalleryProps {
  onLayoutChange?: () => void;
}

export function ActivitiesGallery({ onLayoutChange }: ActivitiesGalleryProps) {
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
      className="relative z-10 px-6 sm:px-10 md:px-14 py-20 max-w-6xl mx-auto"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
        className="space-y-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-caption font-medium text-secondary mb-2">06 / Para-Activities &amp; Fieldwork</p>
            <h2 className="text-heading-xl font-semibold tracking-tight text-primary leading-tight">
              Extracurricular Gallery
            </h2>
            <p className="text-body text-secondary mt-2 max-w-2xl">
              Community initiatives, stage craft, and technical workshops beyond the editor.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter activities by category">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleFilterClick(category)}
                  className={`px-4 py-1.5 rounded-full text-caption font-medium border transition-colors ${
                    active
                      ? 'bg-primary text-bg-primary border-primary'
                      : 'bg-surface text-primary border-subtle hover:border-primary/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              layout={!shouldReduceMotion}
              onClick={() => openModal(item)}
              className="card card-interactive p-0 overflow-hidden text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]"
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between gap-2 text-caption text-secondary">
                  <span>{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="text-heading-sm font-semibold text-primary">{item.title}</h3>
                <p className="text-body-sm text-primary/70 leading-relaxed">{item.summary}</p>
                <p className="text-caption font-medium text-primary pt-2 border-t border-subtle">
                  {item.role} · {item.organization}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <Modal
        open={activeItem !== null}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title ?? ''}
        description={activeItem ? `${activeItem.role} · ${activeItem.organization} · ${activeItem.date}` : ''}
        maxWidth="xl"
      >
        {activeItem && (
          <div className="space-y-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-subtle bg-surface">
              <img
                src={activeItem.images[photoIndex] ?? activeItem.thumbnail}
                alt={`${activeItem.title} photo ${photoIndex + 1}`}
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />

              {activeItem.images.length > 1 && (
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Previous photo"
                    onClick={() =>
                      setPhotoIndex(
                        (prev) => (prev - 1 + activeItem.images.length) % activeItem.images.length,
                      )
                    }
                    className="w-10 h-10 p-0 rounded-full bg-bg-elevated/90 border border-subtle"
                  >
                    <ChevronLeft size={18} />
                  </Button>
                  <span className="px-3 py-1 rounded-full bg-bg-elevated/90 border border-subtle text-caption font-medium text-primary">
                    {photoIndex + 1} / {activeItem.images.length}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Next photo"
                    onClick={() =>
                      setPhotoIndex((prev) => (prev + 1) % activeItem.images.length)
                    }
                    className="w-10 h-10 p-0 rounded-full bg-bg-elevated/90 border border-subtle"
                  >
                    <ChevronRight size={18} />
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <p className="text-body leading-relaxed text-primary">{activeItem.summary}</p>
              <div className="flex items-start gap-3 p-5 rounded-xl bg-surface border border-subtle">
                <Sparkles size={18} className="shrink-0 mt-0.5 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-caption font-semibold tracking-wider text-secondary">
                    Key Takeaway &amp; Impact
                  </p>
                  <p className="text-body text-primary mt-1">{activeItem.impact}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}