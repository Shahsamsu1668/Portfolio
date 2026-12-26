import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SKILLS, type SkillCategory } from '../data/portfolioData';

type FilterOption = 'All' | SkillCategory['category'];

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Languages',
  'Frontend',
  'Backend',
  'Database & Auth',
  'IoT',
  'Tools',
];

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((group) => group.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden border-b border-[#BDC3C7]/70 bg-[#F2F5F7] py-16 sm:py-24 dark:border-[#34495E] dark:bg-[#2C3E50]"
    >
      {/* Faint blueprint / circuit grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(44,62,80,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(44,62,80,0.055)_1px,transparent_1px)] [background-size:32px_32px] dark:bg-[linear-gradient(to_right,rgba(236,240,241,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(236,240,241,0.04)_1px,transparent_1px)]"
        aria-hidden="true"
      />
      {/* Soft corner ambient glow */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#7F8C8D]/15 blur-3xl dark:bg-[#7F8C8D]/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-6 md:px-12 lg:px-20 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C3E50] text-[#ECF0F1] dark:bg-[#34495E]">
                <Cpu className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#2C3E50] sm:text-3xl dark:text-[#ECF0F1]">
                  Technical Skills
                </h2>
                <p className="text-sm text-[#5A6B73] dark:text-[#BDC3C7]">
                  Filter by domain to explore my stack
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill categories">
              {FILTER_OPTIONS.map((option) => {
                const active = selectedCategory === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(option)}
                    className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'text-[#ECF0F1] dark:text-[#2C3E50]'
                        : 'border border-[#BDC3C7] bg-white/85 text-[#34495E] hover:border-[#7F8C8D] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skillFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#2C3E50] dark:bg-[#ECF0F1]"
                      />
                    )}
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkills.map((group, idx) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="rounded-2xl border border-[#BDC3C7]/60 bg-white p-6 shadow-[0_6px_24px_-6px_rgba(52,73,94,0.10)] transition-all hover:border-[#7F8C8D] hover:shadow-[0_10px_28px_-8px_rgba(44,62,80,0.22)] dark:border-[#7F8C8D]/60 dark:bg-[#34495E]/90 dark:hover:border-[#BDC3C7] dark:hover:shadow-[0_10px_28px_-8px_rgba(236,240,241,0.12)]"
              >
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#5A6B73] dark:text-[#BDC3C7]">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.15 }}
                      className="rounded-lg border border-[#BDC3C7] bg-[#ECF0F1] px-3 py-1.5 text-sm font-medium text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#2C3E50] dark:text-[#ECF0F1]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
