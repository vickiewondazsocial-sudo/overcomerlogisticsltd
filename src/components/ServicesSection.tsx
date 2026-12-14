import { useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, type ServiceId } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  selectedService: ServiceId;
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({ selectedService, onSelectService }: ServicesSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleMobileScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const width = el.clientWidth * 0.84;
    if (width > 0) {
      const idx = Math.round(el.scrollLeft / width);
      setActiveSlide(Math.min(SERVICES.length - 1, Math.max(0, idx)));
    }
  };

  const scrollToSlide = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      setActiveSlide(idx);
    }
  };

  return (
    <section
      id="services"
      className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20 lg:py-24 dark:border-slate-800/90 dark:bg-[#090D12]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40, skewY: 2 }}
          whileInView={{ opacity: 1, y: 0, skewY: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              What we do
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50"
              style={{ textWrap: 'balance' }}
            >
              Cleaning services for every kind of space
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Whether it&apos;s a weekly home clean, a tenancy handover, a refurbishment sign-off or an office rota — we have a team and a price for it.
          </p>
        </motion.div>

        {/* Creative Mobile Horizontal Snap-Swipe Service Deck */}
        <div className="mt-8 md:hidden">
          <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Swipe services</span>
            <span className="font-mono tabular-nums">
              0{activeSlide + 1} / 0{SERVICES.length}
            </span>
          </div>

          <div
            ref={scrollRef}
            onScroll={handleMobileScroll}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111720]"
              >
                <div>
                  <div className="relative">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      aspectClassName="aspect-[4/3]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-baseline justify-between p-4 text-white">
                      <span className="font-mono text-xs font-medium text-emerald-300">
                        {service.index}
                      </span>
                      <span className="font-mono text-xs font-medium tabular-nums">
                        {service.unitLabel}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                      {service.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950"
                  >
                    <span>Explore {service.title.split(' ')[0]}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Slide Controls */}
          <div className="mt-1 flex items-center justify-center gap-2">
            {SERVICES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`View ${s.title}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  activeSlide === idx
                    ? 'w-7 bg-emerald-700 dark:bg-emerald-400'
                    : 'w-2 bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet & Desktop Asymmetric Bento Grid */}
        <div className="mt-10 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-12">
          {SERVICES.map((service, index) => {
            const isWide = index === 0 || index === 3;
            const isActive = selectedService === service.id;
            const slideX = index % 2 === 0 ? -40 : 40;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, x: slideX, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.85, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border bg-white transition-colors duration-200 dark:bg-[#111720] ${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                } ${
                  isActive
                    ? 'border-emerald-700 dark:border-emerald-500'
                    : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div className={isWide ? 'grid h-full grid-cols-1 md:grid-cols-12' : 'flex h-full flex-col'}>
                  <div className={`overflow-hidden ${isWide ? 'md:col-span-5 md:order-2' : 'w-full'}`}>
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      aspectClassName={isWide ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'}
                      className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                      isWide ? 'md:col-span-7 md:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {service.audience}
                        </span>
                        <span className="font-mono text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                          {service.unitLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        <span className="mr-2 font-mono text-lg font-medium text-emerald-700 dark:text-emerald-400">
                          {service.index}.
                        </span>
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                        {service.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                        {service.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                              strokeWidth={2}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800/80">
                      <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                        Typical visit: {service.baseHours} hrs+
                      </span>

                      <motion.button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        whileTap={{ scale: 0.96 }}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-400 ${
                          isActive
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400'
                            : 'border border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span>{isActive ? 'Loaded in Quote' : 'Learn More'}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
