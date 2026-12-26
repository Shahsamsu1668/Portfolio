import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Target } from 'lucide-react';
import { ABOUT } from '../data/portfolioData';

export function About() {
  const [selectedStrength, setSelectedStrength] = useState<string>(ABOUT.strengths[0]);

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden border-b border-[#BDC3C7]/70 bg-[#F7F9FA] py-16 sm:py-24 dark:border-[#2C3E50] dark:bg-[#34495E]"
    >
      {/* Subtle dot-matrix background pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(127,140,141,0.15)_1px,transparent_1px)] [background-size:22px_22px] dark:bg-[radial-gradient(rgba(236,240,241,0.08)_1px,transparent_1px)]"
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
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C3E50] text-[#ECF0F1] dark:bg-[#2C3E50]">
              <Target className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#2C3E50] sm:text-3xl dark:text-[#ECF0F1]">
                About &amp; Objective
              </h2>
              <p className="text-sm text-[#5A6B73] dark:text-[#BDC3C7]">
                Background, career focus, and core strengths
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Bio card: slide-in from left */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-[#BDC3C7]/60 bg-white p-6 shadow-sm backdrop-blur-md sm:p-8 lg:col-span-7 dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-base leading-relaxed text-[#34495E] sm:text-lg dark:text-[#ECF0F1]">
                {ABOUT.objective}
              </p>
            </motion.div>

            {/* Strengths card: slide-in from right */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded-2xl border border-[#BDC3C7]/60 bg-white p-6 shadow-sm backdrop-blur-md sm:p-8 lg:col-span-5 dark:border-white/10 dark:bg-white/5"
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#5A6B73] dark:text-[#BDC3C7]">
                <Sparkles className="h-4 w-4" />
                <span>Core Strengths</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {ABOUT.strengths.map((strength, idx) => {
                  const active = selectedStrength === strength;
                  return (
                    <motion.button
                      key={strength}
                      type="button"
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                      whileHover={{ y: -2 }}
                      onClick={() => setSelectedStrength(strength)}
                      className={`rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#2C3E50] bg-[#2C3E50] text-[#ECF0F1] shadow-sm dark:border-[#ECF0F1] dark:bg-[#ECF0F1] dark:text-[#2C3E50]'
                          : 'border-[#BDC3C7] bg-[#ECF0F1]/90 text-[#2C3E50] hover:border-[#7F8C8D] dark:border-[#7F8C8D]/60 dark:bg-[#2C3E50]/80 dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]'
                      }`}
                    >
                      {strength}
                    </motion.button>
                  );
                })}
              </div>

              <p className="mt-5 text-xs text-[#5A6B73] dark:text-[#BDC3C7]">
                Highlighted focus:{' '}
                <span className="font-semibold text-[#2C3E50] dark:text-[#ECF0F1]">
                  {selectedStrength}
                </span>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
