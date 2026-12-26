import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactProps {
  onCopy: (text: string, label: string) => void;
}

export function Contact({ onCopy }: ContactProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#E2E8ED] pb-20 pt-16 text-[#2C3E50] sm:pb-28 sm:pt-24 dark:bg-[#1b2733] dark:text-[#ECF0F1]"
    >
      {/* Top transition wave in Dark Mode only (Light Mode uses crisp section boundary) */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 hidden -translate-y-[1px] overflow-hidden leading-none dark:block"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14"
        >
          <path
            d="M0,32 C320,76 1120,-8 1440,36 L1440,0 L0,0 Z"
            className="fill-[#34495E]"
          />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-[1600px] px-6 md:px-12 lg:px-20 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C3E50] text-[#ECF0F1] dark:bg-[#34495E]">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#2C3E50] sm:text-3xl dark:text-[#ECF0F1]">
                  Get in Touch
                </h2>
                <p className="text-sm text-[#5A6B73] dark:text-[#BDC3C7]">
                  Let&apos;s connect for software engineering roles and collaborations
                </p>
              </div>
            </div>

            {/* Gentle pulsing status badge */}
            <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-[#BDC3C7] bg-white px-4 py-1.5 text-xs font-semibold text-[#2C3E50] shadow-sm dark:border-[#7F8C8D]/50 dark:bg-[#34495E]/80 dark:text-[#ECF0F1]">
              <span className="relative flex h-2.5 w-2.5">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2C3E50] opacity-50 dark:bg-[#ECF0F1] dark:opacity-60" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2C3E50] dark:bg-[#ECF0F1]" />
              </span>
              <span>Open for Internships / Opportunities</span>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Direct Contact Cards */}
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center justify-between rounded-2xl border border-[#BDC3C7]/70 bg-white p-4 shadow-sm dark:border-[#7F8C8D]/40 dark:bg-[#34495E]/90">
                <div className="flex items-center gap-3.5 overflow-hidden">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF0F1] text-[#2C3E50] dark:bg-[#2C3E50] dark:text-[#ECF0F1]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6B73] dark:text-[#BDC3C7]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-semibold text-[#2C3E50] hover:underline dark:text-[#ECF0F1]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
                  aria-label="Copy email address"
                  className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#BDC3C7] text-[#34495E] transition-colors hover:bg-[#ECF0F1] dark:border-[#7F8C8D]/60 dark:text-[#ECF0F1] dark:hover:bg-[#2C3E50]"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#BDC3C7]/70 bg-white p-4 shadow-sm dark:border-[#7F8C8D]/40 dark:bg-[#34495E]/90">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF0F1] text-[#2C3E50] dark:bg-[#2C3E50] dark:text-[#ECF0F1]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6B73] dark:text-[#BDC3C7]">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-[#2C3E50] hover:underline dark:text-[#ECF0F1]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.phone, 'Phone number copied to clipboard')}
                  aria-label="Copy phone number"
                  className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#BDC3C7] text-[#34495E] transition-colors hover:bg-[#ECF0F1] dark:border-[#7F8C8D]/60 dark:text-[#ECF0F1] dark:hover:bg-[#2C3E50]"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border border-[#BDC3C7]/70 bg-white p-4 shadow-sm dark:border-[#7F8C8D]/40 dark:bg-[#34495E]/90">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF0F1] text-[#2C3E50] dark:bg-[#2C3E50] dark:text-[#ECF0F1]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6B73] dark:text-[#BDC3C7]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#2C3E50] dark:text-[#ECF0F1]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#BDC3C7]/70 bg-white py-3 text-sm font-semibold text-[#2C3E50] transition-colors hover:border-[#7F8C8D] dark:border-[#7F8C8D]/40 dark:bg-[#34495E]/90 dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#BDC3C7]/70 bg-white py-3 text-sm font-semibold text-[#2C3E50] transition-colors hover:border-[#7F8C8D] dark:border-[#7F8C8D]/40 dark:bg-[#34495E]/90 dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Mailto Message Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#BDC3C7]/70 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-[#7F8C8D]/40 dark:bg-[#34495E]/90"
            >
              <h3 className="text-lg font-bold text-[#2C3E50] dark:text-[#ECF0F1]">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-[#5A6B73] dark:text-[#BDC3C7]">
                Opens your default email client pre-filled with your message.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#34495E] dark:text-[#BDC3C7]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#BDC3C7] bg-[#F7F9FA] px-3.5 py-2.5 text-sm text-[#2C3E50] placeholder-[#5A6B73] focus:border-[#2C3E50] focus:outline-none dark:border-[#7F8C8D]/60 dark:bg-[#2C3E50] dark:text-[#ECF0F1] dark:placeholder-[#7F8C8D] dark:focus:border-[#ECF0F1]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#34495E] dark:text-[#BDC3C7]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship / Collaboration"
                    className="w-full rounded-xl border border-[#BDC3C7] bg-[#F7F9FA] px-3.5 py-2.5 text-sm text-[#2C3E50] placeholder-[#5A6B73] focus:border-[#2C3E50] focus:outline-none dark:border-[#7F8C8D]/60 dark:bg-[#2C3E50] dark:text-[#ECF0F1] dark:placeholder-[#7F8C8D] dark:focus:border-[#ECF0F1]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#34495E] dark:text-[#BDC3C7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-[#BDC3C7] bg-[#F7F9FA] px-3.5 py-2.5 text-sm text-[#2C3E50] placeholder-[#5A6B73] focus:border-[#2C3E50] focus:outline-none dark:border-[#7F8C8D]/60 dark:bg-[#2C3E50] dark:text-[#ECF0F1] dark:placeholder-[#7F8C8D] dark:focus:border-[#ECF0F1]"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2C3E50] px-5 py-3 text-sm font-semibold text-[#ECF0F1] transition-colors hover:bg-[#34495E] focus:outline-none focus:ring-2 focus:ring-[#7F8C8D] dark:bg-[#ECF0F1] dark:text-[#2C3E50] dark:hover:bg-[#BDC3C7]"
              >
                <Send className="h-4 w-4" />
                <span>Send via Email</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
