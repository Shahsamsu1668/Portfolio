import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar, NAV_SECTIONS } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Leadership } from './components/Leadership';
import { Contact } from './components/Contact';
import { Toast } from './components/Toast';
import { PROFILE } from './data/portfolioData';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const stored = window.localStorage.getItem('theme');
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    for (const section of NAV_SECTIONS) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleCopy = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setToastMessage(label);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#ECF0F1] text-[#2C3E50] transition-colors duration-300 dark:bg-[#2C3E50] dark:text-[#ECF0F1]">
        <ScrollProgress />
        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <main>
          <Hero onCopy={handleCopy} />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Leadership />
          <Contact onCopy={handleCopy} />
        </main>

        <footer className="relative w-full bg-[#2C3E50] pb-8 pt-12 text-center text-xs text-[#BDC3C7] dark:border-t dark:border-[#7F8C8D]/25 dark:bg-[#1b2733] dark:pt-6">
          {/* Curved SVG wave divider transitioning Contact (#E2E8ED) into deep #2C3E50 footer in Light Mode */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-0 -translate-y-[1px] overflow-hidden leading-none dark:hidden"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 56"
              preserveAspectRatio="none"
              className="block h-8 w-full sm:h-11"
            >
              <path
                d="M0,24 C360,64 1080,-8 1440,28 L1440,0 L0,0 Z"
                className="fill-[#E2E8ED]"
              />
            </svg>
          </div>
          <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12 lg:px-20 xl:px-24">
            <p className="text-[#ECF0F1]">
              &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
            </p>
          </div>
        </footer>

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}

export default App;
