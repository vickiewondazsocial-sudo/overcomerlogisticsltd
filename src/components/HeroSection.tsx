import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MessageSquare, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_CONTACT, HERO_IMAGE, WHY_OVERCOMER_PILLARS } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const TRUST_SIGNALS = [
  { value: '99.5%', label: 'Jobs pass first check' },
  { value: '1 Hour', label: 'Replies within one working hour' },
  { value: 'Fully Insured', label: 'Public liability cover & vetted cleaners' },
  { value: 'Fixed Prices', label: 'Free no-obligation quotes agreed upfront' },
];

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbEmail, setCbEmail] = useState('');
  const [cbError, setCbError] = useState('');
  const [cbSent, setCbSent] = useState(false);

  const handleCallbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cbName.trim() || !/^[+\d\s()-]{8,}$/.test(cbPhone.trim())) {
      setCbError('Please enter your name and a valid UK phone number.');
      return;
    }
    setCbError('');
    setCbSent(true);
  };

  return (
    <section id="home" className="border-b border-slate-200 bg-white dark:border-slate-800/90 dark:bg-[#0D1219]">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              <div className="animate-fade-in delay-100 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <span>Professional cleaning across London</span>
                <span aria-hidden="true">·</span>
                <span>71-75 Shelton Street, London, WC2H 9JQ</span>
              </div>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-900 dark:text-slate-50"
                style={{
                  fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)',
                  lineHeight: 1.05,
                  textWrap: 'balance',
                }}
              >
                <span className="inline-block animate-word-pop delay-200 mr-[0.26em]">
                  Committed
                </span>
                <span className="inline-block animate-word-pop delay-300 mr-[0.26em]">
                  To
                </span>
                <span className="relative inline-block animate-word-pop delay-400 text-emerald-700 dark:text-emerald-400">
                  Pristine
                  <svg
                    viewBox="0 0 180 20"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-emerald-700/80 dark:text-emerald-400/80"
                  >
                    <motion.path
                      d="M3 12C40 4 76 5 110 11c26 4 44 7 66 4"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.75, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                </span>
                <br />
                <span className="inline-block animate-word-pop delay-500">
                  Spaces
                </span>
              </h1>

              <p className="animate-text-reveal delay-500 mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Overcomer Logistics Ltd is dedicated to transforming homes, offices and commercial environments with professional cleaning services you can trust. We provide reliable, detailed and affordable cleaning solutions designed to create clean, fresh and comfortable spaces.
              </p>
              <p className="animate-fade-up delay-600 mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Whether you need regular domestic cleaning, end-of-tenancy cleaning, post-renovation cleaning or commercial cleaning, our experienced team delivers exceptional results with attention to every detail.
              </p>

              <div className="animate-scale-in delay-700 mt-8 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  onClick={onRequestQuote}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 dark:focus-visible:ring-emerald-400 dark:focus-visible:ring-offset-[#0D1219]"
                >
                  <span>Get A Quote</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </motion.button>

                <motion.a
                  href={BUSINESS_CONTACT.phoneHref}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:border-slate-800 dark:bg-[#111720] dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                >
                  <Phone className="h-4 w-4 text-emerald-700 dark:text-emerald-400" strokeWidth={1.75} />
                  <span>Call Now</span>
                </motion.a>

                <motion.a
                  href={BUSINESS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-emerald-700 hover:text-emerald-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:border-slate-800 dark:bg-[#111720] dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-700 dark:text-emerald-400" strokeWidth={1.75} />
                  <span>WhatsApp</span>
                </motion.a>
              </div>
            </div>

            <div className="animate-fade-up delay-800 mt-8 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:text-sm dark:border-slate-800 dark:text-slate-400">
              <span>Our Cleaning Promise:</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Free, no-obligation quotes</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Fully insured &amp; vetted cleaners</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Replies within one working hour</span>
            </div>
          </div>

          {/* Right Reference-Matched Cleaner Portrait */}
          <div className="animate-photo-reveal delay-600 lg:col-span-6">
            <div className="group relative h-full min-h-[320px] overflow-hidden rounded-xl border border-slate-200 bg-sky-100/70 dark:border-slate-800 dark:bg-[#111720]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                priority
                aspectClassName="aspect-square lg:aspect-auto lg:h-full"
                className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent"
              />
              <div className="animate-scale-in delay-1000 pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-100 sm:text-sm">
                  Domestic · End of tenancy · Builder &amp; sparkle · Commercial &amp; office
                </p>
                <span className="font-mono text-xs font-medium text-emerald-300 whitespace-nowrap shrink-0 tabular-nums">
                  99.5% pass first check
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Request a Callback Strip */}
        <div className="animate-slide-up delay-800 mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111720]">
          {cbSent ? (
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6 shrink-0" />
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    Callback requested for {cbName}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    We will call <span className="font-mono">{cbPhone}</span> within one working hour with a price—no hard sell.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCbSent(false);
                  setCbName('');
                  setCbPhone('');
                  setCbEmail('');
                }}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                New Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleCallbackSubmit}
              noValidate
              className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  Request a callback
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                  Leave your name and number — we&apos;ll call you back with a price, no hard sell. Or{' '}
                  <button
                    type="button"
                    onClick={onRequestQuote}
                    className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800 dark:text-emerald-400"
                  >
                    fill in the full enquiry form
                  </button>{' '}
                  for a fixed price.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-6">
                <input
                  type="text"
                  aria-label="Name"
                  placeholder="Name"
                  value={cbName}
                  onChange={(e) => setCbName(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100 dark:placeholder:text-slate-500"
                />
                <input
                  type="tel"
                  aria-label="Phone"
                  placeholder="Phone"
                  value={cbPhone}
                  onChange={(e) => setCbPhone(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100 dark:placeholder:text-slate-500"
                />
                <input
                  type="email"
                  aria-label="Email"
                  placeholder="Email (optional)"
                  value={cbEmail}
                  onChange={(e) => setCbEmail(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>

              <div className="lg:col-span-2">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="min-h-[44px] w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  Request My Quote
                </motion.button>
              </div>
              {cbError && (
                <p className="text-xs text-rose-600 lg:col-span-12 dark:text-rose-400">
                  {cbError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Proof Metrics Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
          {TRUST_SIGNALS.map((metric, idx) => {
            const delayClasses = ['delay-900', 'delay-1000', 'delay-1100', 'delay-1200'];
            return (
              <div
                key={metric.value}
                className={`animate-scale-in ${delayClasses[idx] || 'delay-1200'} flex flex-col gap-1`}
              >
                <span className="font-mono text-2xl font-medium tracking-tight text-slate-900 tabular-nums dark:text-slate-50">
                  {metric.value}
                </span>
                <span className="text-sm leading-snug text-slate-600 dark:text-slate-400">
                  {metric.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Why Overcomer — Professional cleaning you can trust */}
        <div className="mt-14 border-t border-slate-200 pt-12 dark:border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 36, skewY: 2 }}
            whileInView={{ opacity: 1, y: 0, skewY: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Why Overcomer
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Professional cleaning you can trust
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_OVERCOMER_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#111720] dark:hover:border-slate-700"
              >
                <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {pillar.index}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
