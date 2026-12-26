import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  const [activeId, setActiveId] = useState<string>(EDUCATION[0].id);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="education"
      className="relative w-full overflow-hidden border-y border-[#BDC3C7]/70 bg-[#E6ECEF] py-16 sm:py-24 dark:border-[#7F8C8D]/30 dark:bg-[#243342]"
    >
      {/* Subtle diagonal line texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-45deg,rgba(44,62,80,0.035)_0px,rgba(44,62,80,0.035)_1px,transparent_1px,transparent_18px)] dark:bg-[repeating-linear-gradient(-45deg,rgba(236,240,241,0.03)_0px,rgba(236,240,241,0.03)_1px,transparent_1px,transparent_18px)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-6 md:px-12 lg:px-20 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-10 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C3E50] text-[#ECF0F1] dark:bg-[#34495E]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#2C3E50] sm:text-3xl dark:text-[#ECF0F1]">
                Education
              </h2>
              <p className="text-sm text-[#5A6B73] dark:text-[#BDC3C7]">
                Academic timeline
              </p>
            </div>
          </div>

          <div ref={timelineRef} className="relative space-y-6 pl-8">
            {/* Static track line */}
            <div
              className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-[#BDC3C7] dark:bg-[#34495E]"
              aria-hidden="true"
            />
            {/* Scroll-linked animated fill line */}
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="absolute bottom-2 left-[11px] top-2 w-0.5 origin-top bg-[#2C3E50] dark:bg-[#ECF0F1]"
              aria-hidden="true"
            />

            {EDUCATION.map((item, idx) => {
              const isSelected = activeId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="relative"
                >
                  <span
                    className={`absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all ${
                      isSelected
                        ? 'border-[#2C3E50] bg-[#2C3E50] shadow-[0_0_12px_rgba(44,62,80,0.45)] dark:border-[#ECF0F1] dark:bg-[#ECF0F1] dark:shadow-[0_0_14px_rgba(236,240,241,0.5)]'
                        : 'border-[#7F8C8D] bg-[#ECF0F1] dark:border-[#BDC3C7] dark:bg-[#243342]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected
                          ? 'bg-[#ECF0F1] dark:bg-[#2C3E50]'
                          : 'bg-[#7F8C8D] dark:bg-[#BDC3C7]'
                      }`}
                    />
                  </span>

                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`w-full rounded-2xl border p-6 text-left transition-all ${
                      isSelected
                        ? 'border-[#2C3E50] bg-white shadow-md dark:border-[#BDC3C7] dark:bg-[#34495E]'
                        : 'border-[#BDC3C7] bg-white/80 hover:border-[#7F8C8D] dark:border-[#7F8C8D]/50 dark:bg-[#2C3E50]/75 dark:hover:border-[#BDC3C7]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#2C3E50] dark:text-[#ECF0F1]">
                        {item.degree}
                      </h3>
                      <span className="rounded-full border border-[#BDC3C7] bg-[#ECF0F1] px-3 py-0.5 text-xs font-semibold text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#243342] dark:text-[#ECF0F1]">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-medium text-[#34495E] dark:text-[#BDC3C7]">
                      {item.institution}
                    </p>

                    {item.details && (
                      <p className="mt-2.5 text-sm text-[#5A6B73] dark:text-[#BDC3C7]">
                        {item.details}
                      </p>
                    )}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
