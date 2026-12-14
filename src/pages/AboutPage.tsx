import { motion } from 'motion/react';
import { CtaBand } from '../components/CtaBand';
import { ResilientImage } from '../components/ResilientImage';
import {
  ABOUT_IMAGES,
  OUR_VALUES,
  PROCESS_STEPS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* Page Banner */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-in delay-100 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            About us
          </p>
          <h1
            className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            {['Professional', 'Cleaning', 'Services', 'You', 'Can', 'Trust'].map((word, idx) => (
              <span
                key={word}
                className={`inline-block animate-word-pop delay-${(idx + 2) * 100} mr-[0.26em]`}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="animate-text-reveal delay-700 mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            At Overcomer Logistics Ltd, we believe a clean environment creates comfort, confidence and productivity.
          </p>
        </div>
      </section>

      {/* Who We Are + Photography */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#090D12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="animate-slide-in-left delay-400 space-y-4 lg:col-span-6">
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Who We Are
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                Reliable, detailed and affordable cleaning across London.
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Our mission is to provide reliable cleaning solutions that meet the needs of homeowners, landlords, businesses and property professionals. We combine professionalism, attention to detail and customer-focused service to deliver excellent cleaning results.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                We provide reliable, detailed and affordable cleaning solutions designed to create clean, fresh and comfortable spaces — whether you need regular domestic cleaning, end-of-tenancy cleaning, post-renovation cleaning or commercial cleaning.
              </p>

              {/* Our Values */}
              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                {OUR_VALUES.map((val) => (
                  <div
                    key={val.title}
                    className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111720]"
                  >
                    <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {val.index}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-50">
                      {val.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-photo-reveal delay-600 space-y-4 lg:col-span-6">
              <div className="group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <ResilientImage
                  src={ABOUT_IMAGES.team.src}
                  alt={ABOUT_IMAGES.team.alt}
                  aspectClassName="aspect-[4/3]"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                  <ResilientImage
                    src={ABOUT_IMAGES.detail.src}
                    alt={ABOUT_IMAGES.detail.alt}
                    aspectClassName="aspect-[4/3]"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                  <ResilientImage
                    src={ABOUT_IMAGES.eco.src}
                    alt={ABOUT_IMAGES.eco.alt}
                    aspectClassName="aspect-[4/3]"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Customers Trust Us */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Why Customers Trust Us
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Six reasons clients keep our number
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((reason, idx) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -2 }}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#111720]"
              >
                <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {reason.index}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {reason.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Four Steps */}
          <div className="mt-16 border-t border-slate-200 pt-14 dark:border-slate-800">
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Four steps to a clean space
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <span className="font-mono text-sm font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                    {item.step}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="mt-16 border-t border-slate-200 pt-14 dark:border-slate-800">
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Trusted across London
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#111720]"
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
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        kicker="Ready to book?"
        title="Send your details for a fixed-price quote — usually within the hour."
        description="Speak directly with our London team at 71-75 Shelton Street, WC2H 9JQ or calculate an instant estimate online."
        primaryLabel="Get A Quote"
        primaryRoute="/pricing"
        onNavigate={onNavigate}
      />
    </>
  );
}
