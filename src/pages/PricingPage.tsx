import { useMemo, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Mail, MessageSquare, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ADD_ON_OPTIONS,
  BUSINESS_CONTACT,
  FREQUENCIES,
  PROPERTY_SIZES,
  SERVICES,
  TENANCY_SIZE_PRICING,
  type ServiceId,
} from '../data/siteData';

import type { AppRoute } from '../types/routes';

interface PricingPageProps {
  selectedService: ServiceId;
  onSelectService: (serviceId: ServiceId) => void;
  onNavigate?: (route: AppRoute) => void;
}

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  postcode: string;
  preferredDate: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  postcode?: string;
}

export function PricingPage({ selectedService, onSelectService, onNavigate }: PricingPageProps) {
  const [hours, setHours] = useState(3);
  const [sizeId, setSizeId] = useState<(typeof PROPERTY_SIZES)[number]['id']>('2-bed');
  const [frequencyId, setFrequencyId] = useState<(typeof FREQUENCIES)[number]['id']>('one-off');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    email: '',
    phone: '',
    postcode: '',
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const service = SERVICES.find((s) => s.id === selectedService) || SERVICES[0];
    const size = PROPERTY_SIZES.find((p) => p.id === sizeId) || PROPERTY_SIZES[0];
    const freq = FREQUENCIES.find((f) => f.id === frequencyId) || FREQUENCIES[0];

    const addOnTotal = selectedAddOns.reduce((sum, id) => {
      const found = ADD_ON_OPTIONS.find((a) => a.id === id);
      return sum + (found ? found.price : 0);
    }, 0);

    let total = 0;
    if (selectedService === 'tenancy') {
      total = size.tenancyPrice + addOnTotal;
    } else if (selectedService === 'domestic' || selectedService === 'commercial') {
      total = Math.round(service.hourlyRate * hours * freq.discount) + addOnTotal;
    } else {
      total = Math.round(service.hourlyRate * Math.max(hours, 4)) + addOnTotal;
    }

    return {
      service,
      size,
      freq,
      total,
    };
  }, [selectedService, hours, sizeId, frequencyId, selectedAddOns]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid UK phone or WhatsApp number.';
    }
    if (!form.postcode.trim() || form.postcode.trim().length < 3) {
      next.postcode = 'Please enter your London postcode (e.g. WC2H 9JQ).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const code = `OL-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Overcomer Logistics, I would like to book ${estimate.service.title} (${
      selectedService === 'tenancy' ? estimate.size.label : `${hours} hrs, ${estimate.freq.label}`
    }). Instant estimate: £${estimate.total}. Postcode: ${form.postcode || 'London'}.`
  );

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-in delay-100 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Pricing &amp; Booking
          </p>
          <h1
            className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            {['Instant', 'Price', 'Calculator', '&', 'Booking'].map((word, idx) => (
              <span
                key={word}
                className={`inline-block animate-word-pop delay-${(idx + 2) * 100} mr-[0.26em]`}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="animate-text-reveal delay-600 mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Select your service, choose your property details, and get an instant price. Book in minutes — no phone tag required.
          </p>
        </div>
      </section>

      {/* Interactive Calculator + Booking Form */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#090D12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Step 1 & 2 Configurator */}
            <div className="animate-slide-in-left delay-500 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-slate-800 dark:bg-[#111720]">
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    1. Choose Your Service
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Select the cleaning service you need
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SERVICES.map((service) => {
                      const active = selectedService === service.id;
                      return (
                        <motion.button
                          key={service.id}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            onSelectService(service.id);
                            setSubmittedRef(null);
                          }}
                          className={`flex min-h-[56px] flex-col justify-between rounded-lg border p-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-400 ${
                            active
                              ? 'border-emerald-700 bg-emerald-700/5 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-300'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#161E29] dark:text-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <span className="text-sm font-semibold">{service.title}</span>
                          <span className="mt-1 font-mono text-xs opacity-80">
                            {service.unitLabel}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Property Details */}
                <div className="border-t border-slate-200 pt-6 dark:border-slate-800">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    2. Property Details
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Tell us about your property
                  </p>

                  {selectedService !== 'tenancy' && (
                    <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-[#161E29]">
                      <div>
                        <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                          Hours Needed
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Minimum 2 hours
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.9 }}
                          aria-label="Decrease hours"
                          onClick={() => setHours((h) => Math.max(2, h - 1))}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111720] dark:text-slate-200"
                        >
                          <Minus className="h-4 w-4" />
                        </motion.button>
                        <span className="w-10 text-center font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-50">
                          {hours}h
                        </span>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.9 }}
                          aria-label="Increase hours"
                          onClick={() => setHours((h) => Math.min(12, h + 1))}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111720] dark:text-slate-200"
                        >
                          <Plus className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </div>
                  )}

                  {/* Property Type */}
                  <div className="mt-4">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Property Type
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {PROPERTY_SIZES.map((size) => {
                        const active = sizeId === size.id;
                        return (
                          <motion.button
                            key={size.id}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSizeId(size.id)}
                            className={`flex min-h-[42px] items-center rounded-lg border px-3.5 py-2 text-left text-sm font-medium transition-colors ${
                              active
                                ? 'border-emerald-700 bg-emerald-700/5 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-300'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#161E29] dark:text-slate-300'
                            }`}
                          >
                            {size.label}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Frequency */}
                  {(selectedService === 'domestic' || selectedService === 'commercial') && (
                    <div className="mt-4">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Frequency
                      </label>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {FREQUENCIES.map((freq) => {
                          const active = frequencyId === freq.id;
                          return (
                            <motion.button
                              key={freq.id}
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setFrequencyId(freq.id)}
                              className={`min-h-[42px] rounded-lg border px-3 py-2 text-center text-xs font-medium transition-colors ${
                                active
                                  ? 'border-emerald-700 bg-emerald-700/5 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-300'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#161E29] dark:text-slate-300'
                              }`}
                            >
                              {freq.label}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Add-ons */}
                  <div className="mt-4">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Optional Add-Ons
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {ADD_ON_OPTIONS.map((addon) => {
                        const checked = selectedAddOns.includes(addon.id);
                        return (
                          <motion.button
                            key={addon.id}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={() => toggleAddOn(addon.id)}
                            aria-pressed={checked}
                            className={`flex min-h-[42px] items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${
                              checked
                                ? 'border-emerald-700 bg-emerald-700/5 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-300'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#161E29] dark:text-slate-300'
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                  checked
                                    ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-slate-950'
                                    : 'border-slate-300 dark:border-slate-600'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                              </span>
                              <span className="truncate">{addon.label}</span>
                            </span>
                            <span className="ml-2 font-mono text-xs tabular-nums">+£{addon.price}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Live Instant Price Readout */}
                <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#161E29]">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Instant Estimate
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={estimate.total}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="mt-1 font-mono text-3xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-slate-50"
                      >
                        £{estimate.total}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {estimate.service.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {selectedService === 'tenancy'
                        ? `${estimate.size.label} fixed package`
                        : `${hours} hrs · ${estimate.freq.label}`}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-slate-800 dark:bg-[#111720]">
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col justify-between py-2"
                >
                  <div>
                    <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-7 w-7 shrink-0" strokeWidth={1.75} />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider">
                          Booking Request Sent
                        </p>
                        <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                          Reference {submittedRef}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      Thank you, <strong className="text-slate-900 dark:text-slate-100">{form.fullName}</strong>. We have logged your{' '}
                      <strong className="text-slate-900 dark:text-slate-100">{estimate.service.title}</strong> estimate (£{estimate.total}) for{' '}
                      <span className="font-mono uppercase">{form.postcode}</span>. Replies are within one working hour.
                    </p>

                    <dl className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 px-4 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#161E29]">
                      <div className="flex justify-between py-3 text-sm">
                        <dt className="text-slate-500 dark:text-slate-400">Estimated Total</dt>
                        <dd className="font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100">
                          £{estimate.total}
                        </dd>
                      </div>
                      <div className="flex justify-between py-3 text-sm">
                        <dt className="text-slate-500 dark:text-slate-400">Email</dt>
                        <dd className="text-slate-900 dark:text-slate-100">{form.email}</dd>
                      </div>
                      <div className="flex justify-between py-3 text-sm">
                        <dt className="text-slate-500 dark:text-slate-400">Preferred Date</dt>
                        <dd className="font-mono text-slate-900 dark:text-slate-100">
                          {form.preferredDate || 'Earliest available'}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`${BUSINESS_CONTACT.whatsappHref}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Confirm via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      Modify Quote
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                      3. Your Contact &amp; Address Details
                    </h2>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Free, no obligation
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="p-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Full Name *
                      </label>
                      <input
                        id="p-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Sarah Jenkins"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                      />
                      {errors.fullName && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="p-phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Phone Number *
                      </label>
                      <input
                        id="p-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+44 7700 900123"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="p-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address *
                      </label>
                      <input
                        id="p-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.co.uk"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                      />
                      {errors.email && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="p-postcode" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        London Postcode *
                      </label>
                      <input
                        id="p-postcode"
                        type="text"
                        required
                        value={form.postcode}
                        onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                        placeholder="e.g. WC2H 9JQ"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm uppercase text-slate-900 placeholder:normal-case placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                      />
                      {errors.postcode && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.postcode}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="p-date" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Preferred Date
                    </label>
                    <input
                      id="p-date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                    />
                  </div>

                  <div>
                    <label htmlFor="p-notes" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Notes &amp; Access Arrangements
                    </label>
                    <textarea
                      id="p-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Parking, concierge key collection, specific surfaces..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  >
                    Book Cleaning (£{estimate.total} Guide)
                  </motion.button>

                  <p className="text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Website prices are guides. Final quotes are confirmed in writing subject to our{' '}
                    <a
                      href="/terms-and-conditions"
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate('/terms-and-conditions');
                        }
                      }}
                      className="font-medium text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                    >
                      Terms &amp; Conditions
                    </a>{' '}
                    and{' '}
                    <a
                      href="/privacy-policy"
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate('/privacy-policy');
                        }
                      }}
                      className="font-medium text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-slate-500 dark:text-slate-400">
                    <a href={`mailto:${BUSINESS_CONTACT.email}`} className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-200">
                      <Mail className="h-3.5 w-3.5" />
                      <span>{BUSINESS_CONTACT.email}</span>
                    </a>
                    <a
                      href={`${BUSINESS_CONTACT.whatsappHref}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-emerald-400"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Reference Guide Rate Table */}
          <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#111720]">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              End of Tenancy Pricing by Property Size
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Fixed price by property size — studio flats up to 4-bedroom flats.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {TENANCY_SIZE_PRICING.map((row) => (
                <div
                  key={row.propertyType}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#161E29]"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {row.propertyType}
                  </p>
                  <p className="mt-1.5 font-mono text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {row.priceRange}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
