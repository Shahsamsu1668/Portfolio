import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#34495E] bg-[#2C3E50]/95 text-[#ECF0F1] backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-3.5 md:px-12 lg:px-20 xl:px-24">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="group flex items-center gap-3 text-lg font-bold tracking-tight text-[#ECF0F1] transition-opacity hover:opacity-95"
        >
          <img
            src={`${import.meta.env.BASE_URL}profile.jpg`}
            alt="Md. Shahriar Shakib"
            className="h-9 w-9 rounded-full border border-[#BDC3C7]/40 object-cover object-top transition-all duration-300 group-hover:scale-105 group-hover:border-[#ECF0F1]/80 group-hover:shadow-[0_0_12px_rgba(236,240,241,0.35)]"
          />
          <span className="hidden sm:inline">Shahriar Shakib</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(section.id);
                }}
                className={`relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#34495E] text-[#ECF0F1]'
                    : 'text-[#BDC3C7] hover:bg-[#34495E]/60 hover:text-[#ECF0F1]'
                }`}
              >
                {section.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#ECF0F1]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#7F8C8D]/60 bg-[#34495E] text-[#ECF0F1] transition-colors hover:border-[#BDC3C7] hover:bg-[#34495E]/80 focus:outline-none focus:ring-2 focus:ring-[#BDC3C7]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#7F8C8D]/60 bg-[#34495E] text-[#ECF0F1] transition-colors hover:border-[#BDC3C7] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#34495E] bg-[#2C3E50] md:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col space-y-1 px-6 py-3">
              {NAV_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(section.id);
                    }}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#34495E] text-[#ECF0F1]'
                        : 'text-[#BDC3C7] hover:bg-[#34495E]/60 hover:text-[#ECF0F1]'
                    }`}
                  >
                    {section.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
