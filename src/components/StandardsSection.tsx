import { useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ABOUT_IMAGES,
  PROCESS_STEPS,
  PROMISE_BADGES,
  ROOM_SCOPES,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function StandardsSection() {
  const [activeRoom, setActiveRoom] = useState<(typeof ROOM_SCOPES)[number]['id']>('kitchen');
  const currentScope = ROOM_SCOPES.find((room) => room.id === activeRoom) || ROOM_SCOPES[0];

  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24 dark:border-slate-800/90 dark:bg-[#0D1219]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Our Promise + Team Photography */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 lg:col-span-5"
          >
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Our promise
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50"
              style={{ textWrap: 'balance' }}
            >
              Detail-orientated cleaning with a satisfaction guarantee
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Vetted, insured cleaners who turn up on time and work to a written checklist. If a space isn&apos;t right, we go back and put it right — that&apos;s the guarantee, and it&apos;s why landlords, agents and homeowners keep our number.
            </p>

            {/* Four Promise Guarantees */}
            <dl className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 sm:grid-cols-2 dark:border-slate-800">
              {PROMISE_BADGES.map((badge) => (
                <div key={badge.label}>
                  <dt className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {badge.label}
                  </dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {badge.detail}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Reference-matched team & detail photography */}
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-1">
              <motion.div
                initial={{ opacity: 0, y: 70, scale: 1.02 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
              >
                <ResilientImage
                  src={ABOUT_IMAGES.team.src}
                  alt={ABOUT_IMAGES.team.alt}
                  aspectClassName="aspect-[4/3]"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </motion.div>
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 60, scale: 1.02 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                >
                  <ResilientImage
                    src={ABOUT_IMAGES.detail.src}
                    alt={ABOUT_IMAGES.detail.alt}
                    aspectClassName="aspect-[4/3]"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 60, scale: 1.02 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.95, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                >
                  <ResilientImage
                    src={ABOUT_IMAGES.eco.src}
                    alt={ABOUT_IMAGES.eco.alt}
                    aspectClassName="aspect-[4/3]"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Six Reasons Clients Keep Our Number + Written Protocol */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Why choose us
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Six reasons clients keep our number
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((reason, idx) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -2 }}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#111720] dark:hover:border-slate-700"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {reason.index}
                    </span>
                    <h4 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                      {reason.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {reason.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Interactive Room-by-Room Protocol with Sliding layoutId Tab Indicator */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111720]">
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Written Checklist
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    Room-by-room cleaning standard
                  </h3>
                </div>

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
                        className={`relative min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 sm:text-sm dark:focus-visible:ring-emerald-400 ${
                          selected
                            ? 'text-slate-900 dark:text-slate-50'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="room-tab-indicator"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-white shadow-xs dark:bg-[#1A2330]"
                          />
                        )}
                        <span className="relative z-10">{room.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScope.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-5"
                >
                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {currentScope.standardTitle}
                  </p>
                  <ul className="mt-4 divide-y divide-slate-200/80 dark:divide-slate-800/80">
                    {currentScope.checklist.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.03 }}
                        className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-700/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                        </span>
                        <div className="flex flex-1 items-baseline justify-between gap-4">
                          <span className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                            {item}
                          </span>
                          <span className="hidden font-mono text-xs text-slate-400 tabular-nums sm:inline dark:text-slate-500">
                            0{idx + 1}
                          </span>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* How It Works — Four steps to a clean space */}
        <div className="mt-16 border-t border-slate-200 pt-14 dark:border-slate-800">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              How it works
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Four steps to a clean space
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-slate-200 pt-5 dark:border-slate-800"
              >
                <span className="font-mono text-sm font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                  {item.step}
                </span>
                <h4 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* What Our Customers Say — Trusted across London */}
        <div className="mt-16 border-t border-slate-200 pt-14 dark:border-slate-800">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                What our customers say
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Trusted across London
              </h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              99.5% jobs pass first check
            </p>
          </div>

          <div className="mt-8 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.author}
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -2 }}
                className="flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-slate-300 md:w-auto md:max-w-none md:rounded-xl dark:border-slate-800 dark:bg-[#111720] dark:hover:border-slate-700"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {item.outcome}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.author}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.role}
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
