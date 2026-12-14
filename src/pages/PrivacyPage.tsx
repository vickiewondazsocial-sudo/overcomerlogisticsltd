import { motion } from 'motion/react';
import { CtaBand } from '../components/CtaBand';
import { BUSINESS_CONTACT, PRIVACY_SECTIONS } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface PrivacyPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <>
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-in delay-100 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Data Protection &amp; UK GDPR
          </p>
          <h1
            className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            {['Privacy', 'Policy'].map((word, idx) => (
              <span
                key={word}
                className={`inline-block animate-word-pop delay-${(idx + 2) * 100} mr-[0.26em]`}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="animate-text-reveal delay-500 mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            How {BUSINESS_CONTACT.companyName} ({BUSINESS_CONTACT.address}) collects, uses, protects and stores your personal information.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#090D12]">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          {PRIVACY_SECTIONS.map((section, idx) => (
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

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.paragraphs.length > 0 && (
                <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </section>

      <CtaBand
        kicker="Data protection enquiries"
        title="Need to access, update, or delete your details?"
        description="Email info@overcomerlogisticsltd.com or call +44 7735 379338."
        primaryLabel="Contact Us"
        primaryRoute="/contact"
        onNavigate={onNavigate}
      />
    </>
  );
}
