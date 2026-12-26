import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  ExternalLink,
  FileText,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  INTERNSHIP_CERTIFICATE,
  LEADERSHIP_AND_CERTS,
} from '../data/portfolioData';

export function Leadership() {
  const prefersReducedMotion = useReducedMotion();

  const getIcon = (category: 'Leadership' | 'Certification' | 'Competition') => {
    switch (category) {
      case 'Leadership':
        return <Users className="h-5 w-5" />;
      case 'Certification':
        return <Award className="h-5 w-5" />;
      case 'Competition':
        return <ShieldCheck className="h-5 w-5" />;
    }
  };

  const certificatePdfUrl = `${import.meta.env.BASE_URL}${INTERNSHIP_CERTIFICATE.pdfFilename}`;

  return (
    <section
      id="leadership"
      className="relative w-full overflow-hidden border-b border-[#BDC3C7]/70 bg-[#F6F8F9] py-16 sm:py-24 dark:border-none dark:bg-[#34495E]"
    >
      {/* Soft radial spotlight centered behind the verified Campus365 card */}
      <div
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-96 max-w-4xl rounded-full bg-[#DCE5EC]/65 blur-3xl dark:bg-[#ECF0F1]/10"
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
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#2C3E50] sm:text-3xl dark:text-[#ECF0F1]">
                Leadership &amp; Certifications
              </h2>
              <p className="text-sm text-[#5A6B73] dark:text-[#BDC3C7]">
                Community involvement, verified credentials, and CTF competitions
              </p>
            </div>
          </div>

          {/* Highlighted Verified Internship Certificate Card with periodic shimmer sweep */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3 }}
            className="relative mb-8 overflow-hidden rounded-2xl border-2 border-[#2C3E50] bg-white/95 p-6 shadow-md backdrop-blur-md transition-shadow hover:shadow-xl sm:p-8 dark:border-[#BDC3C7] dark:bg-[#2C3E50]/90"
          >
            {/* Periodic shimmer/shine sweep */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-120%' }}
                animate={{ x: '220%' }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  repeatDelay: 4.5,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#BDC3C7]/25 to-transparent dark:via-[#ECF0F1]/15"
              />
            )}

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
              <div className="flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#2C3E50] px-2.5 py-1 text-xs font-semibold text-[#ECF0F1] dark:bg-[#ECF0F1] dark:text-[#2C3E50]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>Verified</span>
                  </span>
                  <span className="rounded-md border border-[#BDC3C7] bg-[#ECF0F1] px-2.5 py-0.5 text-xs font-semibold text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1]">
                    Internship Certificate
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5A6B73] dark:text-[#BDC3C7]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{INTERNSHIP_CERTIFICATE.date}</span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#2C3E50] sm:text-2xl dark:text-[#ECF0F1]">
                  {INTERNSHIP_CERTIFICATE.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#34495E] dark:text-[#BDC3C7]">
                  {INTERNSHIP_CERTIFICATE.issuer}
                </p>

                <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#34495E] sm:text-base dark:text-[#ECF0F1]/90">
                  {INTERNSHIP_CERTIFICATE.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5A6B73] dark:text-[#BDC3C7]">
                  <span>
                    Credential ID:{' '}
                    <strong className="font-semibold text-[#2C3E50] dark:text-[#ECF0F1]">
                      {INTERNSHIP_CERTIFICATE.credentialId}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>
                      Supervisor:{' '}
                      <strong className="font-semibold text-[#2C3E50] dark:text-[#ECF0F1]">
                        {INTERNSHIP_CERTIFICATE.supervisor}
                      </strong>
                    </span>
                  </span>
                  <span>
                    Verify:{' '}
                    <a
                      href={INTERNSHIP_CERTIFICATE.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#2C3E50] underline decoration-[#7F8C8D] underline-offset-2 transition-colors hover:text-[#34495E] dark:text-[#ECF0F1] dark:decoration-[#BDC3C7] dark:hover:text-[#BDC3C7]"
                    >
                      {INTERNSHIP_CERTIFICATE.verifyUrl}
                    </a>
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3 lg:flex-col lg:items-stretch">
                <a
                  href={certificatePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2C3E50] px-4 py-2.5 text-sm font-semibold text-[#ECF0F1] transition-colors hover:bg-[#34495E] dark:bg-[#ECF0F1] dark:text-[#2C3E50] dark:hover:bg-[#BDC3C7]"
                >
                  <FileText className="h-4 w-4" />
                  <span>View Certificate</span>
                </a>
                <a
                  href={INTERNSHIP_CERTIFICATE.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BDC3C7] bg-[#ECF0F1] px-4 py-2.5 text-sm font-semibold text-[#2C3E50] transition-colors hover:border-[#7F8C8D] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Verify Credential</span>
                </a>
              </div>
            </div>
          </motion.article>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_AND_CERTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex items-start gap-4 rounded-2xl border border-[#BDC3C7] bg-white/90 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#7F8C8D] dark:border-[#7F8C8D]/60 dark:bg-[#2C3E50]/85"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BDC3C7] bg-[#ECF0F1] text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1]">
                  {getIcon(item.category)}
                </span>
                <div>
                  <span className="inline-block rounded-md bg-[#ECF0F1] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#5A6B73] dark:bg-[#34495E] dark:text-[#BDC3C7]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold leading-snug text-[#2C3E50] sm:text-base dark:text-[#ECF0F1]">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
