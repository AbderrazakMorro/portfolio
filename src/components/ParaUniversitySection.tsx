import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Compass } from 'lucide-react';
import { PARA_FORMATIONS, type ParaCategory } from '../data/paraformation';

const PARA_CATEGORIES: ParaCategory[] = ['All', 'Para-University', 'Para-Formation'];

interface ParaUniversitySectionProps {
  onInteractiveEnter?: () => void;
  onInteractiveLeave?: () => void;
  onLayoutChange?: () => void;
}

export function ParaUniversitySection({
  onInteractiveEnter,
  onInteractiveLeave,
  onLayoutChange,
}: ParaUniversitySectionProps) {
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
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
        className="space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="text-[13px] font-medium text-[#5A524C] mb-1.5">
              07 / Campus Life &amp; Continuous Learning
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-tight text-[#141414] leading-tight">
              Para-University &amp; Para-Formation
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#5A524C] mt-2 max-w-2xl">
              Campus clubs, athletics, peer mentorship, and self-directed technical formations
              shaping how I build and collaborate.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PARA_CATEGORIES.map((category) => {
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const isParaUni = item.category === 'Para-University';
            return (
              <motion.article
                key={item.id}
                layout={!shouldReduceMotion}
                className="bg-[#F3E1D3]/85 backdrop-blur-md border border-[#141414]/15 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#141414]/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-medium bg-[#141414]/8 text-[#141414]">
                      {isParaUni ? <Compass size={13} /> : <BookOpen size={13} />}
                      {item.category}
                    </span>
                    <span className="text-[12px] font-medium text-[#5A524C]">{item.period}</span>
                  </div>

                  <div>
                    <h3 className="text-[17px] font-semibold text-[#141414] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[#5A524C] mt-1">
                      {item.organization} · {item.location}
                    </p>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-[#3A3532]">
                    {item.description}
                  </p>

                  <ul className="space-y-1.5 text-[12.5px] leading-relaxed text-[#3A3532]">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#141414]/10">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF2EB] border border-[#141414]/12 text-[#141414]"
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
