import { useState } from 'react';
import {
  Briefcase,
  Calculator,
  HelpCircle,
  Home,
  Info,
  Mail,
  MessageSquare,
  Moon,
  MoreHorizontal,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_CONTACT } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface MobileBottomDockProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function MobileBottomDock({
  currentRoute,
  onNavigate,
  theme,
  onToggleTheme,
}: MobileBottomDockProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const handleGo = (route: AppRoute) => {
    setSheetOpen(false);
    onNavigate(route);
  };

  const dockItems: {
    route: AppRoute;
    label: string;
    icon: typeof Home;
    isPrimary?: boolean;
  }[] = [
    { route: '/', label: 'Home', icon: Home },
    { route: '/services', label: 'Services', icon: Briefcase },
    { route: '/pricing', label: 'Quote', icon: Calculator, isPrimary: true },
    { route: '/about-us', label: 'About', icon: Info },
  ];

  const isMoreActive =
    currentRoute === '/faqs' ||
    currentRoute === '/contact' ||
    currentRoute === '/terms-and-conditions' ||
    currentRoute === '/privacy-policy';

  return (
    <>
      {/* Creative Mobile Thumb-Zone Floating Dock (< 8% of viewport height) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-slate-200/90 bg-white/92 px-1.5 py-1 shadow-lg shadow-slate-900/10 backdrop-blur-md lg:hidden dark:border-slate-700/80 dark:bg-[#111720]/92 dark:shadow-black/40"
      >
        <div className="grid grid-cols-5 items-center gap-1">
          {dockItems.map((item) => {
            const Icon = item.icon;
            const active = currentRoute === item.route;

            if (item.isPrimary) {
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleGo(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex min-h-[46px] flex-col items-center justify-center rounded-xl px-1 py-1 transition-transform active:scale-95 ${
                    active
                      ? 'bg-emerald-800 text-white dark:bg-emerald-400 dark:text-slate-950'
                      : 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                  }`}
                >
                  <Icon className="h-[19px] w-[19px]" strokeWidth={2} />
                  <span className="mt-0.5 text-[10px] font-semibold tracking-tight">
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleGo(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex min-h-[46px] flex-col items-center justify-center rounded-xl px-1 py-1 transition-colors active:scale-95 ${
                  active
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-dock-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-emerald-700/10 dark:bg-emerald-500/15"
                  />
                )}
                <Icon className="relative z-10 h-[19px] w-[19px]" strokeWidth={active ? 2.1 : 1.75} />
                <span className="relative z-10 mt-0.5 text-[10px] font-medium tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* More / Quick Action Sheet Trigger */}
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-expanded={sheetOpen}
            className={`relative flex min-h-[46px] flex-col items-center justify-center rounded-xl px-1 py-1 transition-colors active:scale-95 ${
              isMoreActive || sheetOpen
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {isMoreActive && (
              <span className="absolute inset-0 rounded-xl bg-emerald-700/10 dark:bg-emerald-500/15" />
            )}
            <MoreHorizontal className="relative z-10 h-[19px] w-[19px]" strokeWidth={1.85} />
            <span className="relative z-10 mt-0.5 text-[10px] font-medium tracking-tight">
              More
            </span>
          </button>
        </div>
      </nav>

      {/* Slide-Up Mobile Action & Navigation Sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSheetOpen(false)}
              className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Quick Menu"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-slate-200 bg-white px-5 pt-3 pb-7 shadow-2xl dark:border-slate-800 dark:bg-[#111720]"
            >
              {/* Drag Handle */}
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />

              <div className="flex items-center justify-between pb-4">
                <div>
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    {BUSINESS_CONTACT.companyName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {BUSINESS_CONTACT.address} · {BUSINESS_CONTACT.hoursShort}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close quick menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Direct Thumb Actions */}
              <div className="grid grid-cols-2 gap-3 pb-5">
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  onClick={() => setSheetOpen(false)}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white active:scale-[0.98] dark:bg-slate-800"
                >
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSheetOpen(false)}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-4 py-3 text-sm font-medium text-white active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Navigation Links */}
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-slate-50 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#161E29]">
                <button
                  type="button"
                  onClick={() => handleGo('/faqs')}
                  className="flex min-h-[54px] w-full items-center justify-between px-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span>FAQs &amp; London Coverage</span>
                  </span>
                  <span className="text-xs text-slate-400">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('/contact')}
                  className="flex min-h-[54px] w-full items-center justify-between px-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span>Contact Us &amp; Opening Hours</span>
                  </span>
                  <span className="text-xs text-slate-400">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('/terms-and-conditions')}
                  className="flex min-h-[54px] w-full items-center justify-between px-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  <span>Terms &amp; Conditions</span>
                  <span className="text-xs text-slate-400">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('/privacy-policy')}
                  className="flex min-h-[54px] w-full items-center justify-between px-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  <span>Privacy Policy</span>
                  <span className="text-xs text-slate-400">→</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="flex min-h-[54px] w-full items-center justify-between px-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  <span className="flex items-center gap-3">
                    {theme === 'dark' ? (
                      <Sun className="h-4 w-4 text-amber-400" />
                    ) : (
                      <Moon className="h-4 w-4 text-slate-700" />
                    )}
                    <span>Appearance: {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
                  </span>
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    Switch
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
