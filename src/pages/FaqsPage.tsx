import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CtaBand } from '../components/CtaBand';
import { BOROUGH_GROUPS, FAQ_CATEGORIES } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface FaqsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function FaqsPage({ onNavigate }: FaqsPageProps) {
  const [openKey, setOpenKey] = useState<string | null>('booking-0');
  const [activeRegion, setActiveRegion] = useState(BOROUGH_GROUPS[0].id);

  const selectedRegion =
    BOROUGH_GROUPS.find((group) => group.id === activeRegion) || BOROUGH_GROUPS[0];

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-in delay-100 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            FAQs
          </p>
          <h1
            className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            {['Frequently', 'Asked', 'Questions'].map((word, idx) => (
              <span
                key={word}
                className={`inline-block animate-word-pop delay-${(idx + 2) * 100} mr-[0.26em]`}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="animate-text-reveal delay-500 mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Everything clients ask before booking. If your question is not here, call or WhatsApp us — replies are usually within an hour.
          </p>
        </div>
      </section>

      {/* Grouped FAQ Sections + Coverage */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#090D12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Grouped FAQs */}
            <div className="animate-slide-in-left delay-500 space-y-10 lg:col-span-7">
              {FAQ_CATEGORIES.map((category) => (
                <div key={category.id}>
                  <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-50">
                    {category.title}
                  </h2>
                  <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-5 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#111720]">
                    {category.items.map((item, idx) => {
                      const key = `${category.id}-${idx}`;
                      const isOpen = openKey === key;
                      return (
                        <div key={key} className="py-1">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenKey(isOpen ? null : key)}
                            className="flex min-h-[54px] w-full items-center justify-between gap-4 py-3 text-left text-sm font-semibold text-slate-900 transition-colors hover:text-emerald-700 sm:text-base dark:text-slate-100 dark:hover:text-emerald-400"
                          >
                            <span>{item.question}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
                                isOpen ? 'rotate-180 text-emerald-700 dark:text-emerald-400' : ''
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                                className="pb-4 pr-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                              >
                                {item.answer}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* London Areas Covered */}
            <div className="animate-slide-in-right delay-600 lg:col-span-5">
              <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111720]">
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  Coverage Areas
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                  London &amp; Surrounding Boroughs
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Based at 71-75 Shelton Street, London, England, WC2H 9JQ with daily mobile teams across Greater London.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2">
                  {BOROUGH_GROUPS.map((group) => {
                    const isSelected = group.id === activeRegion;
                    return (
                      <motion.button
                        key={group.id}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveRegion(group.id)}
                        className={`flex flex-col rounded-lg border px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? 'border-emerald-700 bg-emerald-700/5 text-slate-900 dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-slate-50'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#161E29] dark:text-slate-300'
                        }`}
                      >
                        <span className="text-sm font-semibold">{group.region}</span>
                        <span className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {group.postcodes}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedRegion.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#161E29]"
                  >
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      <div>
                        <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          {selectedRegion.dispatchNote}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                          {selectedRegion.areas.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        kicker="Still deciding?"
        title="Send the details through the enquiry form for a fixed price, or speak to us directly."
        description="Free, no-obligation quotes with replies usually within an hour."
        primaryLabel="Get A Quote"
        primaryRoute="/pricing"
        onNavigate={onNavigate}
      />
    </>
  );
}
