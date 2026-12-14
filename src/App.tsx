import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { MobileBottomDock } from './components/MobileBottomDock';
import { Navbar } from './components/Navbar';
import type { ServiceId } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqsPage } from './pages/FaqsPage';
import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicesPage } from './pages/ServicesPage';
import { TermsPage } from './pages/TermsPage';
import { normalizeRoute, ROUTE_TITLES, type AppRoute } from './types/routes';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );
  const [selectedService, setSelectedService] = useState<ServiceId>('domestic');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('overcomer-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: AppRoute, preselectService?: ServiceId) => {
    if (preselectService) {
      setSelectedService(preselectService);
    }
    if (window.location.pathname !== route) {
      window.history.pushState(null, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#090D12] dark:text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          currentRoute={currentRoute}
          onNavigate={(route) => navigate(route)}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentRoute === '/' && (
                <HomePage
                  selectedService={selectedService}
                  onSelectService={setSelectedService}
                  onNavigate={navigate}
                />
              )}
              {currentRoute === '/services' && (
                <ServicesPage
                  highlightedService={selectedService}
                  onNavigate={navigate}
                />
              )}
              {currentRoute === '/pricing' && (
                <PricingPage
                  selectedService={selectedService}
                  onSelectService={setSelectedService}
                  onNavigate={navigate}
                />
              )}
              {currentRoute === '/about-us' && <AboutPage onNavigate={navigate} />}
              {currentRoute === '/faqs' && <FaqsPage onNavigate={navigate} />}
              {currentRoute === '/contact' && <ContactPage onNavigate={navigate} />}
              {currentRoute === '/terms-and-conditions' && <TermsPage onNavigate={navigate} />}
              {currentRoute === '/privacy-policy' && <PrivacyPage onNavigate={navigate} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />

        <MobileBottomDock
          currentRoute={currentRoute}
          onNavigate={(route) => navigate(route)}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />
      </div>
    </MotionConfig>
  );
}
