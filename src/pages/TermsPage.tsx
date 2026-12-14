import { motion } from 'motion/react';
import { CtaBand } from '../components/CtaBand';
import { BUSINESS_CONTACT, TERMS_SECTIONS } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface TermsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <>
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-in delay-100 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Legal &amp; Booking Terms
          </p>
          <h1
            className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            {['Terms', 'and', 'Conditions'].map((word, idx) => (
              <span
                key={word}
                className={`inline-block animate-word-pop delay-${(idx + 2) * 100} mr-[0.26em]`}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="animate-text-reveal delay-500 mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Clear terms for domestic, end of tenancy, builder/sparkle and commercial cleaning booked with {BUSINESS_CONTACT.companyName}.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#090D12]">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          {TERMS_SECTIONS.map((section, idx) => (
            <motion.article
              key={section.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: Math.min(idx * 0.03, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111720]"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {section.index}.
                </span>
                <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-50">
                  {section.title}
                </h2>
              </div>

              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {section.paragraphs.map((p) => (
                  <p key={p}>
                    {p}{' '}
                    {section.hasPrivacyLink && (
                      <button
                        type="button"
                        onClick={() => onNavigate('/privacy-policy')}
                        className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800 dark:text-emerald-400"
                      >
                        See our Privacy Policy.
                      </button>
                    )}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <CtaBand
        kicker="Questions about our terms?"
        title="Speak with our London team or calculate an instant quote."
        description="Contact info@overcomerlogisticsltd.com or call +44 7735 379338 before booking."
        primaryLabel="Get A Quote"
        primaryRoute="/pricing"
        onNavigate={onNavigate}
      />
    </>
  );
}
