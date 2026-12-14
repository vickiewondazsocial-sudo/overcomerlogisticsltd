import { type MouseEvent } from 'react';
import { Moon, Phone, Sun } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { BUSINESS_CONTACT } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/services', label: 'Services' },
  { route: '/pricing', label: 'Pricing' },
  { route: '/about-us', label: 'About Us' },
  { route: '/faqs', label: 'FAQs' },
  { route: '/contact', label: 'Contact Us' },
];

export function Navbar({ currentRoute, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <header className="animate-fade-in delay-100 relative lg:sticky lg:top-0 z-40 w-full border-b border-slate-200/80 bg-slate-50/95 backdrop-blur-md transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#090D12]/95">
      <div className="mx-auto flex h-14 lg:h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="animate-slide-in-left delay-100 font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-sm dark:text-slate-50 dark:focus-visible:ring-emerald-400"
        >
          {BUSINESS_CONTACT.shortBrand}
        </a>

        {/* Zone 2: Reference website multi-page links (Desktop) */}
        <nav aria-label="Primary" className="animate-fade-in delay-200 hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`group relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-sm dark:focus-visible:ring-emerald-400 ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-700 dark:bg-emerald-400"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-emerald-700 transition-transform duration-200 ease-out group-hover:scale-x-100 dark:bg-emerald-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Phone link, Theme Toggle, Primary CTA */}
        <div className="animate-fade-in delay-300 flex items-center gap-2 shrink-0">
          <a
            href={BUSINESS_CONTACT.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-2 font-mono text-xs font-medium text-slate-700 transition-colors hover:text-emerald-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-md dark:text-slate-300 dark:hover:text-emerald-400"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
          </a>

          <a
            href={BUSINESS_CONTACT.phoneHref}
            aria-label="Call Overcomer Logistics"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-emerald-700 lg:hidden dark:border-slate-800 dark:bg-[#111720] dark:text-emerald-400"
          >
            <Phone className="h-4 w-4" strokeWidth={1.85} />
          </a>

          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileTap={{ scale: 0.92 }}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:border-slate-800 dark:bg-[#111720] dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:focus-visible:ring-emerald-400"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -45, opacity: 0, scale: 0.75 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 45, opacity: 0, scale: 0.75 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex"
                >
                  <Sun className="h-4 w-4 text-amber-400" strokeWidth={1.75} />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 45, opacity: 0, scale: 0.75 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -45, opacity: 0, scale: 0.75 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex"
                >
                  <Moon className="h-4 w-4 text-slate-700" strokeWidth={1.75} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => onNavigate('/pricing')}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 dark:focus-visible:ring-emerald-400 dark:focus-visible:ring-offset-[#090D12]"
          >
            Get A Quote
          </motion.button>
        </div>
      </div>

      {/* Scroll-progress micro hairline indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="hidden lg:block h-[2px] w-full origin-left bg-emerald-700/80 dark:bg-emerald-400/80"
      />
    </header>
  );
}
