import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_CONTACT } from '../data/siteData';
import type { AppRoute } from '../types/routes';

interface ContactPageProps {
  onNavigate?: (route: AppRoute) => void;
}

interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  consent: boolean;
}

interface ContactErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  consent?: string;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[+\d\s()-]{8,}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid UK phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      next.service = 'Please select the service required.';
    }
    if (!form.consent) {
      next.consent = 'Please confirm we may contact you regarding this enquiry.';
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
    setSubmittedRef(`OL-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-[#0D1219]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-in delay-100 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Contact us
          </p>
          <h1
            className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            {['Get', 'In', 'Touch'].map((word, idx) => (
              <span
                key={word}
                className={`inline-block animate-word-pop delay-${(idx + 2) * 100} mr-[0.26em]`}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="animate-text-reveal delay-500 mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Ready for a cleaner space? Contact Overcomer Logistics Ltd today for professional cleaning services.
          </p>
        </div>
      </section>

      {/* Contact Information + Enquiry Form */}
      <section className="bg-slate-50 py-14 sm:py-20 dark:bg-[#090D12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Contact Information & Opening Hours */}
            <div className="animate-slide-in-left delay-500 space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#111720]">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                  Contact Information
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Phone</dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS_CONTACT.phoneHref}
                          className="font-mono font-medium text-slate-900 tabular-nums hover:text-emerald-700 dark:text-slate-100 dark:hover:text-emerald-400"
                        >
                          {BUSINESS_CONTACT.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">WhatsApp</dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS_CONTACT.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                        >
                          Message us on WhatsApp
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${BUSINESS_CONTACT.email}`}
                          className="text-slate-900 hover:text-emerald-700 dark:text-slate-100 dark:hover:text-emerald-400"
                        >
                          {BUSINESS_CONTACT.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</dt>
                      <dd className="mt-0.5 text-slate-900 dark:text-slate-100">
                        {BUSINESS_CONTACT.address}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                      Opening Hours
                    </h3>
                  </div>
                  <dl className="mt-4 space-y-2.5 text-sm">
                    {BUSINESS_CONTACT.hours.map((row) => (
                      <div key={row.days} className="flex items-center justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">{row.days}</dt>
                        <dd className="font-mono text-xs font-medium text-slate-900 tabular-nums dark:text-slate-100">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.a
                    href={BUSINESS_CONTACT.phoneHref}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call now</span>
                  </motion.a>
                  <motion.a
                    href={BUSINESS_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="animate-slide-in-right delay-600 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#111720]">
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col justify-between py-4"
                >
                  <div>
                    <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-7 w-7 shrink-0" />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider">Message Sent</p>
                        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                          Enquiry Reference {submittedRef}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      Thank you, <strong className="text-slate-900 dark:text-slate-100">{form.name}</strong>. Your enquiry regarding{' '}
                      <strong className="text-slate-900 dark:text-slate-100">{form.service}</strong> has been received. We reply within one working hour.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({ name: '', phone: '', email: '', service: '', message: '', consent: false });
                    }}
                    className="mt-8 inline-flex min-h-[44px] w-fit items-center justify-center rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                      Send an Enquiry
                    </h2>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Replies within one working hour during opening hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                      />
                      {errors.name && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="c-phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Phone Number *
                      </label>
                      <input
                        id="c-phone"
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
                      <label htmlFor="c-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.co.uk"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                      />
                      {errors.email && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="c-service" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Service Required *
                      </label>
                      <select
                        id="c-service"
                        required
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                      >
                        <option value="">Please choose…</option>
                        <option value="Domestic Cleaning">Domestic Cleaning</option>
                        <option value="End Of Tenancy Cleaning">End Of Tenancy Cleaning</option>
                        <option value="Builder Cleaning">Builder Cleaning</option>
                        <option value="Commercial Cleaning">Commercial Cleaning</option>
                      </select>
                      {errors.service && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.service}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Message
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Property postcode, number of rooms, preferred dates..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-700 dark:bg-[#161E29] dark:text-slate-100"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700"
                      />
                      <span>
                        I agree that Overcomer Logistics Ltd may contact me about this enquiry in line with the{' '}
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
                        </a>{' '}
                        and{' '}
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
                        </a>
                        .
                      </span>
                    </label>
                    {errors.consent && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.consent}</p>}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  >
                    Submit Request
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
