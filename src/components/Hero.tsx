import { useEffect, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onCopy: (text: string, label: string) => void;
}

const ROLE_SUBTITLES: Record<string, string> = {
  'Full-Stack Web Developer':
    'Shipping end-to-end TypeScript, React, Node.js, and PostgreSQL/MongoDB web platforms.',
  'IT Undergraduate @ JU':
    'B.Sc. in Information Technology at Jahangirnagar University (2023–2027) & IEEE CS Treasurer.',
  'IoT & Systems Builder':
    'Connecting ESP32 & energy sensors with cloud analytics and real-time web dashboards.',
};

const QUICK_STATS = [
  { label: '5+ Projects', sub: 'Full-Stack & IoT' },
  { label: '8 Courses · 32 Modules', sub: 'Campus365 Verified' },
  { label: 'Live: Amar Haat', sub: '64-District Platform' },
];

const PARTICLES = [
  { id: 1, size: 12, x: '8%', y: '18%', duration: 7.5, delay: 0 },
  { id: 2, size: 8, x: '88%', y: '14%', duration: 8.5, delay: 0.6 },
  { id: 3, size: 14, x: '74%', y: '80%', duration: 9.5, delay: 1.1 },
  { id: 4, size: 10, x: '18%', y: '82%', duration: 7.8, delay: 0.4 },
  { id: 5, size: 6, x: '52%', y: '12%', duration: 6.8, delay: 0.9 },
  { id: 6, size: 10, x: '44%', y: '86%', duration: 8.2, delay: 0.2 },
];

export function Hero({ onCopy }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Mouse-following radial spotlight & parallax orbs
  const spotX = useMotionValue(400);
  const spotY = useMotionValue(260);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const orbX = useTransform(smoothX, [0, 1], ['-5%', '5%']);
  const orbY = useTransform(smoothY, [0, 1], ['-5%', '5%']);
  const heroSpotlightLight = useMotionTemplate`radial-gradient(620px circle at ${spotX}px ${spotY}px, rgba(52, 73, 94, 0.08), transparent 75%)`;
  const heroSpotlightDark = useMotionTemplate`radial-gradient(620px circle at ${spotX}px ${spotY}px, rgba(189, 195, 199, 0.14), transparent 75%)`;

  // 3D portrait tilt motion values
  const portraitRotateX = useSpring(0, { stiffness: 200, damping: 22 });
  const portraitRotateY = useSpring(0, { stiffness: 200, damping: 22 });

  const currentRole = PROFILE.roles[roleIndex];

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedText(currentRole);
      return;
    }

    let timeout: number;

    if (!isDeleting && typedText.length < currentRole.length) {
      timeout = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 55);
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2100);
    } else if (isDeleting && typedText.length > 0) {
      timeout = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 28);
    } else if (isDeleting && typedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }

    return () => window.clearTimeout(timeout);
  }, [typedText, isDeleting, currentRole, prefersReducedMotion]);

  const handleSelectRole = (index: number) => {
    setRoleIndex(index);
    setIsDeleting(false);
    setTypedText(PROFILE.roles[index]);
  };

  const handleSectionMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePortraitMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    portraitRotateX.set(-y * 10);
    portraitRotateY.set(x * 10);
  };

  const handlePortraitMouseLeave = () => {
    portraitRotateX.set(0);
    portraitRotateY.set(0);
  };

  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section
      id="hero"
      onMouseMove={handleSectionMouseMove}
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden border-b border-[#BDC3C7] bg-gradient-to-br from-[#F4F7F9] via-[#E4ECF1] to-[#DCE5EC] py-14 sm:py-16 dark:border-[#34495E] dark:from-[#2C3E50] dark:via-[#1e2b37] dark:to-[#34495E]"
    >
      {/* Interactive mouse-following radial spotlight & floating translucent orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {!prefersReducedMotion && (
          <>
            <motion.div
              style={{ background: heroSpotlightLight }}
              className="absolute inset-0 dark:hidden"
            />
            <motion.div
              style={{ background: heroSpotlightDark }}
              className="absolute inset-0 hidden dark:block"
            />
          </>
        )}

        <motion.div
          style={prefersReducedMotion ? undefined : { x: orbX, y: orbY }}
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-28 -top-28 h-[28rem] w-[28rem] rounded-full bg-[#34495E]/[0.08] blur-3xl dark:bg-[#7F8C8D]/20"
        />
        <motion.div
          style={prefersReducedMotion ? undefined : { x: orbX, y: orbY }}
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }
          }
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute -bottom-32 -right-24 h-[32rem] w-[32rem] rounded-full bg-[#34495E]/[0.08] blur-3xl dark:bg-[#34495E]/70"
        />

        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -16, 0],
                    rotate: [0, 90, 180],
                    opacity: [0.22, 0.5, 0.22],
                  }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-sm border border-[#7F8C8D]/40 bg-[#34495E]/10 dark:border-[#BDC3C7]/30 dark:bg-[#ECF0F1]/10"
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20 xl:px-24">
        {/* Left Column: Modern Interactive Typography, Stats & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          {/* Top Row Badges */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BDC3C7] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#2C3E50] shadow-sm backdrop-blur-sm dark:border-[#7F8C8D]/60 dark:bg-[#34495E]/90 dark:text-[#ECF0F1]">
              <span className="relative flex h-2 w-2">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Available for Internships</span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDC3C7] bg-white/75 px-3.5 py-1.5 text-xs font-medium text-[#34495E] backdrop-blur-sm dark:border-[#7F8C8D]/60 dark:bg-[#2C3E50]/75 dark:text-[#BDC3C7]">
              <MapPin className="h-3.5 w-3.5 text-[#5A6B73] dark:text-[#BDC3C7]" />
              <span>Uttara, Dhaka, Bangladesh</span>
            </span>
          </div>

          {/* Greeting + Gradient Name */}
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5A6B73] dark:text-[#BDC3C7]">
            Hi, I&apos;m
          </p>
          <h1 className="mt-1.5 bg-gradient-to-r from-[#2C3E50] via-[#34495E] to-[#5A6B73] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl xl:text-6xl dark:from-[#ECF0F1] dark:via-[#ECF0F1] dark:to-[#BDC3C7]">
            {PROFILE.name}
          </h1>

          {/* Interactive Role Switcher */}
          <div className="mt-5 flex flex-col gap-3">
            <div className="flex min-h-[2rem] items-center gap-2 text-lg font-bold text-[#2C3E50] sm:text-xl dark:text-[#ECF0F1]">
              <span className="text-[#7F8C8D] dark:text-[#BDC3C7]">&gt;</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  className="inline-block"
                >
                  {typedText}
                </motion.span>
              </AnimatePresence>
              <span className="inline-block h-5 w-0.5 animate-pulse bg-[#34495E] dark:bg-[#ECF0F1]" />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Switch role highlight">
              {PROFILE.roles.map((role, idx) => {
                const active = idx === roleIndex;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleSelectRole(idx)}
                    className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'text-[#ECF0F1] dark:text-[#2C3E50]'
                        : 'border border-[#BDC3C7] bg-white/80 text-[#34495E] hover:border-[#7F8C8D] dark:border-[#7F8C8D] dark:bg-[#34495E]/80 dark:text-[#BDC3C7] dark:hover:text-[#ECF0F1]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="heroRolePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-[#2C3E50] dark:bg-[#ECF0F1]"
                      />
                    )}
                    <span className="relative z-10">{role}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={currentRole}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-medium text-[#5A6B73] dark:text-[#BDC3C7]"
              >
                {ROLE_SUBTITLES[currentRole]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Short Dynamic Bio */}
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#34495E] sm:text-lg dark:text-[#ECF0F1]/90">
            Building scalable full-stack web apps like{' '}
            <span className="font-semibold text-[#2C3E50] dark:text-[#ECF0F1]">
              Amar Haat
            </span>
            , production REST APIs, and connected IoT systems with clean, reliable architecture.
          </p>

          {/* Quick Impact Stats Strip */}
          <div className="mt-6 grid max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-3">
            {QUICK_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#BDC3C7]/80 bg-white/75 px-3.5 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
              >
                <p className="text-xs font-bold text-[#2C3E50] sm:text-sm dark:text-[#ECF0F1]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#5A6B73] dark:text-[#BDC3C7]">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`${baseUrl}resume.pdf`}
              download="Md_Shahriar_Shakib_Resume.pdf"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#2C3E50] px-6 py-3.5 text-sm font-semibold text-[#ECF0F1] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#34495E] focus:outline-none focus:ring-2 focus:ring-[#7F8C8D] dark:bg-[#ECF0F1] dark:text-[#2C3E50] dark:hover:bg-[#BDC3C7]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[350%] dark:via-[#2C3E50]/20"
              />
              <Download className="relative z-10 h-4 w-4" />
              <span className="relative z-10">Download Resume</span>
            </a>

            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#BDC3C7] bg-white px-4 py-3.5 text-sm font-semibold text-[#2C3E50] transition-all hover:-translate-y-0.5 hover:border-[#7F8C8D] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#BDC3C7] bg-white text-[#2C3E50] transition-all hover:-translate-y-0.5 hover:border-[#7F8C8D] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#BDC3C7] bg-white text-[#2C3E50] transition-all hover:-translate-y-0.5 hover:border-[#7F8C8D] dark:border-[#7F8C8D] dark:bg-[#34495E] dark:text-[#ECF0F1] dark:hover:border-[#BDC3C7]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          {/* Copyable Email and Phone Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#BDC3C7] bg-white/85 px-3 py-1.5 text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#34495E]/85 dark:text-[#ECF0F1]">
              <Mail className="h-3.5 w-3.5 text-[#5A6B73] dark:text-[#BDC3C7]" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-medium hover:underline"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
                aria-label="Copy email address"
                title="Copy email"
                className="ml-1 rounded p-1 text-[#5A6B73] transition-colors hover:bg-[#BDC3C7]/40 hover:text-[#2C3E50] dark:text-[#BDC3C7] dark:hover:bg-[#2C3E50] dark:hover:text-[#ECF0F1]"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#BDC3C7] bg-white/85 px-3 py-1.5 text-[#2C3E50] dark:border-[#7F8C8D] dark:bg-[#34495E]/85 dark:text-[#ECF0F1]">
              <Phone className="h-3.5 w-3.5 text-[#5A6B73] dark:text-[#BDC3C7]" />
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="font-medium hover:underline"
              >
                {PROFILE.phone}
              </a>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.phone, 'Phone number copied to clipboard')}
                aria-label="Copy phone number"
                title="Copy phone number"
                className="ml-1 rounded p-1 text-[#5A6B73] transition-colors hover:bg-[#BDC3C7]/40 hover:text-[#2C3E50] dark:text-[#BDC3C7] dark:hover:bg-[#2C3E50] dark:hover:text-[#ECF0F1]"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Large Prominent Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full max-w-md lg:max-w-[430px]"
          >
            <motion.div
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              style={{
                rotateX: portraitRotateX,
                rotateY: portraitRotateY,
                transformPerspective: 1000,
              }}
              className="group relative w-full"
            >
              {/* Animated glowing border ring */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.4, 0.78, 0.4] }
                }
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#34495E]/45 via-[#7F8C8D]/35 to-[#BDC3C7]/55 blur-md dark:from-[#7F8C8D]/45 dark:via-[#BDC3C7]/30 dark:to-[#ECF0F1]/35"
              />

              <div className="relative overflow-hidden rounded-2xl border-2 border-[#BDC3C7] bg-[#34495E] shadow-2xl dark:border-[#7F8C8D]">
                <img
                  src={`${baseUrl}profile.jpg`}
                  alt="Md. Shahriar Shakib portrait"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="border-t border-[#7F8C8D]/40 bg-[#2C3E50]/95 px-5 py-3.5 text-[#ECF0F1]">
                  <p className="text-sm font-semibold">{PROFILE.name}</p>
                  <p className="text-xs text-[#BDC3C7]">
                    Jahangirnagar University • IT
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
