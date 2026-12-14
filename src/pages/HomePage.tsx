import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CtaBand } from '../components/CtaBand';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { StandardsSection } from '../components/StandardsSection';
import { FAQ_ITEMS, type ServiceId } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface HomePageProps {
  selectedService: ServiceId;
  onSelectService: (serviceId: ServiceId) => void;
  onNavigate: (route: AppRoute, preselectService?: ServiceId) => void;
}

const HOME_PRICING_CARDS: {
  id: ServiceId;
  title: string;
  price: string;
  description: string;
  ctaLabel: string;
  targetRoute: AppRoute;
  badge?: string;
}[] = [
  {
    id: 'domestic',
    title: 'Domestic Cleaning',
    price: '£16 – £22 /hour',
    description: 'Regular weekly or one-off home cleaning. Same cleaner every visit.',
    ctaLabel: 'Book Now',
    targetRoute: '/pricing',
    badge: 'Most requested',
  },
  {
    id: 'tenancy',
    title: 'End Of Tenancy',
    price: 'From £140',
    description: 'Fixed price by property size — studio flats up to 4-bedroom flats. Deposit-friendly standard.',
    ctaLabel: 'View Pricing',
    targetRoute: '/pricing',
  },
  {
    id: 'builder',
    title: 'Builder Cleaning',
    price: '£20 – £30 /hour',
    description: 'Or a £200 daily rate. Post-construction and post-renovation finishing cleans.',
    ctaLabel: 'Get Quote',
    targetRoute: '/pricing',
  },
];

export function HomePage({ selectedService, onSelectService, onNavigate }: HomePageProps) {
  return (
    <>
      <HeroSection onRequestQuote={() => onNavigate('/pricing')} />

      <ServicesSection
        selectedService={selectedService}
        onSelectService={(id) => {
          onSelectService(id);
          onNavigate('/services', id);
        }}
      />

      <StandardsSection />

      {/* Home Pricing Preview Section */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/90 dark:bg-[#090D12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Pricing
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
                Transparent prices, not hourly guesswork
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Guide prices below — your confirmed quote depends on property size, condition and access, agreed with you upfront.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#111720] dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <span>Full pricing</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_PRICING_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#111720] dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                      {card.title}
                    </h3>
                    {card.badge && (
                      <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        {card.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 font-mono text-2xl font-medium text-slate-900 tabular-nums dark:text-slate-50">
                    {card.price}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {card.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(card.targetRoute, card.id)}
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  {card.ctaLabel}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Home FAQs Preview */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800/90 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Questions
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Frequently asked questions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/faqs')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#111720] dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <span>View All FAQs</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.question}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#111720]"
              >
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand onNavigate={(route) => onNavigate(route)} />
    </>
  );
}
