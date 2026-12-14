import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CtaBand } from '../components/CtaBand';
import { ResilientImage } from '../components/ResilientImage';
import {
  ROOM_SCOPES,
  SERVICES,
  TENANCY_SIZE_PRICING,
  type ServiceId,
} from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface ServicesPageProps {
  highlightedService: ServiceId;
  onNavigate: (route: AppRoute, preselectService?: ServiceId) => void;
}

export function ServicesPage({ highlightedService, onNavigate }: ServicesPageProps) {
  const [activeRoom, setActiveRoom] = useState<(typeof ROOM_SCOPES)[number]['id']>('kitchen');
  const currentScope = ROOM_SCOPES.find((room) => room.id === activeRoom) || ROOM_SCOPES[0];

  return (
    <>
      {/* Page Banner */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-in delay-100 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Our Services
          </p>
          <h1
            className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            {['Cleaning', 'Services', 'for', 'Every', 'Need'].map((word, idx) => (
              <span
                key={word}
                className={`inline-block animate-word-pop delay-${(idx + 2) * 100} mr-[0.26em]`}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="animate-text-reveal delay-600 mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            From regular home cleaning to post-construction finishing cleans and commercial rotas — professional teams, fixed prices and a satisfaction guarantee.
          </p>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#090D12]">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, idx) => {
            const isHighlighted = highlightedService === service.id;
            const imageFirst = idx % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className={`group overflow-hidden rounded-xl border bg-white dark:bg-[#111720] ${
                  isHighlighted
                    ? 'border-emerald-700 dark:border-emerald-500'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  <div className={`overflow-hidden lg:col-span-5 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
                      className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className={`flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          {service.index}. {service.title}
                        </span>
                        <span className="font-mono text-sm font-medium text-slate-900 tabular-nums dark:text-slate-100">
                          {service.unitLabel}
                        </span>
                      </div>

                      <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                        {service.subtitle}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                        {service.longDescription}
                      </p>

                      <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Includes
                        </h3>
                        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {service.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" strokeWidth={2} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Special End-of-Tenancy Property Size Table from reference website */}
                      {service.id === 'tenancy' && (
                        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
                          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-[#161E29] dark:text-slate-200">
                            Pricing by Property Size
                          </div>
                          <div className="divide-y divide-slate-200 dark:divide-slate-800">
                            {TENANCY_SIZE_PRICING.map((row) => (
                              <div
                                key={row.propertyType}
                                className="flex items-center justify-between px-4 py-2.5 text-sm"
                              >
                                <span className="text-slate-700 dark:text-slate-300">{row.propertyType}</span>
                                <span className="font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100">
                                  {row.priceRange}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {service.audience}
                      </span>
                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onNavigate('/pricing', service.id)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                      >
                        <span>Request A Quote</span>
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Interactive Room-by-Room Protocol Inspector */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Written Checklist
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Room-by-room cleaning specification
            </h2>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 dark:border-slate-800 dark:bg-[#111720]">
            <div
              role="tablist"
              aria-label="Room cleaning protocols"
              className="flex flex-wrap gap-1.5 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-900"
            >
              {ROOM_SCOPES.map((room) => {
                const selected = room.id === activeRoom;
                return (
                  <button
                    key={room.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveRoom(room.id)}
                    className={`relative min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                      selected
                        ? 'text-slate-900 dark:text-slate-50'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="services-room-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-white shadow-xs dark:bg-[#1A2330]"
                      />
                    )}
                    <span className="relative z-10">{room.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentScope.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="pt-6"
              >
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {currentScope.standardTitle}
                </p>
                <ul className="mt-4 divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {currentScope.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-3 text-sm text-slate-700 dark:text-slate-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" strokeWidth={2.25} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <CtaBand onNavigate={(route) => onNavigate(route)} />
    </>
  );
}
