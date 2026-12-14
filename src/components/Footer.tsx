import type { MouseEvent } from 'react';
import { BUSINESS_CONTACT, type ServiceId } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface FooterProps {
  onNavigate: (route: AppRoute, preselectService?: ServiceId) => void;
}

const QUICK_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/services', label: 'Services' },
  { route: '/pricing', label: 'Pricing' },
  { route: '/about-us', label: 'About Us' },
  { route: '/faqs', label: 'FAQs' },
  { route: '/contact', label: 'Contact Us' },
];

const SERVICE_LINKS: { serviceId: ServiceId; label: string }[] = [
  { serviceId: 'domestic', label: 'Domestic Cleaning' },
  { serviceId: 'tenancy', label: 'End Of Tenancy Cleaning' },
  { serviceId: 'builder', label: 'Builder / Sparkle Cleaning' },
  { serviceId: 'commercial', label: 'Commercial Cleaning' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleRoute = (
    e: MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    preselectService?: ServiceId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route, preselectService);
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-50 pt-12 pb-24 sm:pt-16 lg:pb-16 dark:border-slate-800 dark:bg-[#090D12]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-10 md:grid-cols-12 dark:border-slate-800">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <a
              href="/"
              onClick={(e) => handleRoute(e, '/')}
              className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50"
            >
              {BUSINESS_CONTACT.companyName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Professional cleaning solutions tailored for every need. Reliable, detailed and affordable cleaning for homes, landlords and businesses across London — with a satisfaction guarantee on every job.
            </p>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              {BUSINESS_CONTACT.address}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {QUICK_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleRoute(e, item.route)}
                    className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Services
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {SERVICE_LINKS.map((item) => (
                <li key={item.serviceId}>
                  <a
                    href="/services"
                    onClick={(e) => handleRoute(e, '/services', item.serviceId)}
                    className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Contact
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="font-mono tabular-nums transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                >
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_CONTACT.email}`}
                  className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                >
                  {BUSINESS_CONTACT.email}
                </a>
              </li>
              <li className="pt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {BUSINESS_CONTACT.hoursShort}
              </li>
              <li>
                <a
                  href={BUSINESS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  WhatsApp — Send a message
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center dark:text-slate-500">
          <p>&copy; 2026 {BUSINESS_CONTACT.companyName}. All rights reserved. Registered in England &amp; Wales (Company No. 15119883).</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/terms-and-conditions"
              onClick={(e) => handleRoute(e, '/terms-and-conditions')}
              className="hover:text-slate-900 dark:hover:text-slate-300"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => handleRoute(e, '/privacy-policy')}
              className="hover:text-slate-900 dark:hover:text-slate-300"
            >
              Privacy Policy
            </a>
            <a href={BUSINESS_CONTACT.phoneHref} className="hover:text-slate-900 dark:hover:text-slate-300">
              Call
            </a>
            <a
              href={BUSINESS_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-slate-300"
            >
              WhatsApp
            </a>
            <a
              href="/pricing"
              onClick={(e) => handleRoute(e, '/pricing')}
              className="hover:text-slate-900 dark:hover:text-slate-300"
            >
              Get A Quote
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
