import { Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_CONTACT } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface CtaBandProps {
  kicker?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryRoute?: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function CtaBand({
  kicker = 'Ready when you are',
  title = 'Ready For A Cleaner Space?',
  description = 'Contact Overcomer Logistics Ltd today for professional cleaning services — reliable, detailed and affordable, with a satisfaction guarantee.',
  primaryLabel = 'Book Cleaning',
  primaryRoute = '/pricing',
  onNavigate,
}: CtaBandProps) {
  return (
    <section className="bg-white py-14 sm:py-16 dark:bg-[#0D1219]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-slate-50 p-8 sm:p-10 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-[#111720]"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              {kicker}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <motion.button
              type="button"
              onClick={() => onNavigate(primaryRoute)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              {primaryLabel}
            </motion.button>
            <motion.a
              href={BUSINESS_CONTACT.phoneHref}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <Phone className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              <span className="tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
