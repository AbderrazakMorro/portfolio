'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Compass } from 'lucide-react';
import { PARA_FORMATIONS, type ParaCategory } from '../data/paraformation';

const PARA_CATEGORIES: ParaCategory[] = ['All', 'Para-University', 'Para-Formation'];

interface ParaUniversitySectionProps {
  onLayoutChange?: () => void;
}

export function ParaUniversitySection({ onLayoutChange }: ParaUniversitySectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<ParaCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? PARA_FORMATIONS
      : PARA_FORMATIONS.filter((item) => item.category === selectedCategory);

  const handleFilterClick = (category: ParaCategory) => {
    setSelectedCategory(category);
    if (onLayoutChange) {
      window.requestAnimationFrame(() => onLayoutChange());
    }
  };

  return (
    <section
      id="para-formation"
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
            <p className="text-caption font-medium text-secondary mb-2">07 / Campus Life &amp; Continuous Learning</p>
            <h2 className="text-heading-xl font-semibold tracking-tight text-primary leading-tight">
              Para-University &amp; Para-Formation
            </h2>
            <p className="text-body text-secondary mt-2 max-w-2xl">
              Campus clubs, athletics, peer mentorship, and self-directed technical formations
              shaping how I build and collaborate.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {PARA_CATEGORIES.map((category) => {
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const isParaUni = item.category === 'Para-University';
            return (
              <motion.article
                key={item.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: 'easeOut' }}
                className="card card-elevated p-6 flex flex-col gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-caption font-medium bg-primary/10 text-primary">
                      {isParaUni ? <Compass size={14} /> : <BookOpen size={14} />}
                      {item.category}
                    </span>
                    <span className="text-caption font-medium text-secondary">{item.period}</span>
                  </div>

                  <div>
                    <h3 className="text-heading-sm font-semibold text-primary leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-body-sm text-secondary mt-1">
                      {item.organization} · {item.location}
                    </p>
                  </div>

                  <p className="text-body-sm leading-relaxed text-primary/70">
                    {item.description}
                  </p>

                  <ul className="space-y-2 text-body-sm leading-relaxed text-primary/70">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-subtle">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-caption px-2.5 py-0.5 rounded-full bg-primary/10 text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}