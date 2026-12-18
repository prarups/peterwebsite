import React, { useState, useRef, useEffect } from 'react';
import {
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
  Send,
  ShieldCheck,
  Navigation,
  Sparkles,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  INQUIRY_TRACK_OPTIONS,
  buildWhatsAppUrl,
} from '../config/academy';
import Reveal from './Reveal';

const BATCH_PREFERENCES = [
  'Morning Slot (10:00 AM – 1:00 PM)',
  'Afternoon Slot (2:00 PM – 5:00 PM)',
  'Evening Slot (5:30 PM – 9:00 PM)',
  'Full-Day Intensive Practical',
];

export default function ContactSection({
  selectedTrack,
  onTrackChange,
  highlightTrigger,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [batchSlot, setBatchSlot] = useState(BATCH_PREFERENCES[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');
  const [isHighlighted, setIsHighlighted] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  const nameInputRef = useRef(null);
  const mapContainerRef = useRef(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || shouldLoadMap) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  useEffect(() => {
    if (!highlightTrigger) return;
    setIsHighlighted(true);
    const focusTimer = setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
    const clearTimer = setTimeout(() => setIsHighlighted(false), 1200);
    return () => {
      clearTimeout(focusTimer);
      clearTimeout(clearTimer);
    };
  }, [highlightTrigger]);

  const buildFormattedMessage = () => {
    const cleanName = name.trim() || 'Prospective Student';
    const cleanPhone = phone.trim() || 'Not provided';
    const lines = [
      `Hello ${ACADEMY_CONFIG.brandName} (Manali, Chennai),`,
      '',
      `I would like to inquire about joining the training program.`,
      `• Name: ${cleanName}`,
      `• Phone: ${cleanPhone}`,
      `• Selected Track: ${selectedTrack}`,
      `• Preferred Timing: ${batchSlot}`,
    ];
    if (notes.trim()) {
      lines.push(`• Message: ${notes.trim()}`);
    }
    lines.push('', 'Please share upcoming batch dates, fee details, and Manali lab location.');
    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your name so our team can address you properly.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    const waUrl = buildWhatsAppUrl(buildFormattedMessage());
    setSubmittedWaUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="cv-auto relative bg-white py-20 sm:py-24 scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal direction="up">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 ring-1 ring-blue-600/20">
              Timings, Location &amp; Instant Admission Inquiry
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Visit Our Manali Lab or Book Directly on WhatsApp
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Open every day of the week ({ACADEMY_CONFIG.timings.hours}). Submit
              your details on the right to launch a pre-filled WhatsApp inquiry
              with zero waiting.
            </p>
          </div>
        </Reveal>

        {/* Main Split Bento Layout */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Timings, Location + Map, Guarantees */}
          <Reveal direction="left" className="space-y-6 lg:col-span-6">
            {/* Timings & Direct Contact Bento Row */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200/90 bg-slate-50 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 ring-1 ring-amber-500/25">
                  <Clock className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Institute Timings
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-slate-900">
                  {ACADEMY_CONFIG.timings.hours}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-blue-700">
                  {ACADEMY_CONFIG.timings.days}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {ACADEMY_CONFIG.timings.batchNote}
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200/90 bg-slate-50 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600 ring-1 ring-blue-600/20">
                  <Phone className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Direct Call / WhatsApp
                </p>
                <a
                  href={ACADEMY_CONFIG.telHref}
                  className="mt-1 block font-display text-lg font-extrabold text-slate-900 hover:text-blue-600 transition"
                >
                  {ACADEMY_CONFIG.displayPhone}
                </a>
                <p className="mt-0.5 text-sm font-semibold text-amber-600">
                  Instant Seat &amp; Fee Info
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Walk in for a free practical lab visit and syllabus counseling
                  in Manali.
                </p>
              </div>
            </div>

            {/* Manali, Chennai Location Card with Lab Visual + Embeddable Map */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
              {/* Lab Photo Strip */}
              <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                <img
                  src={ACADEMY_CONFIG.images.heroLab}
                  alt="Bright Mobile Academy practical mobile repair training lab in Manali, Chennai"
                  width="1344"
                  height="756"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/85 via-[#060D1F]/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-950">
                    Walk-In Lab Visit Welcome
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-white/90">
                    Manali • Chennai
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#060D1F] text-amber-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                        Training Center Location
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                        {ACADEMY_CONFIG.location.area}, Tamil Nadu
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {ACADEMY_CONFIG.location.fullAddress}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {ACADEMY_CONFIG.location.landmark}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={ACADEMY_CONFIG.location.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-blue-600"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Clean Embeddable Map Block (Deferred Until Scrolled Near Viewport) */}
              <div
                ref={mapContainerRef}
                className="relative h-56 w-full border-t border-slate-200 bg-slate-100"
              >
                {shouldLoadMap ? (
                  <iframe
                    title="Bright Mobile Academy — Manali, Chennai Location Map"
                    src={ACADEMY_CONFIG.location.mapEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs font-medium text-slate-500">
                    Loading Manali, Chennai map…
                  </div>
                )}
              </div>
            </div>

            {/* Key Guarantees Card */}
            <div className="rounded-3xl bg-[#060D1F] p-6 text-white">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-amber-400" />
                <h3 className="font-display text-base font-bold">
                  Academy Guarantees Included With Every Batch
                </h3>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  '100% Practical Training from Day 1',
                  'Full Guidance Until Starting Your Own Shop',
                  'Business Setup & Lifetime Mentor Support',
                  'Output-Ready Repair, Scrap & Wholesale Skills',
                ].map((guarantee) => (
                  <div
                    key={guarantee}
                    className="flex items-start gap-2 rounded-2xl bg-white/[0.05] px-3.5 py-2.5 text-xs leading-snug text-slate-200 ring-1 ring-white/10"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{guarantee}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Client-Side WhatsApp Inquiry Form */}
          <Reveal direction="right" delay={120} className="lg:col-span-6">
            <div
              className={`rounded-3xl border border-slate-200/90 bg-slate-50/90 p-6 sm:p-8 shadow-xl shadow-slate-200/60 transition-all ${
                isHighlighted ? 'animate-form-highlight border-amber-400' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Direct WhatsApp Inquiry • Instant Reply
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                    Reserve Your Seat or Request Syllabus
                  </h3>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 ring-1 ring-emerald-500/25">
                  <MessageCircle className="h-5 w-5" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Full Name <span className="text-amber-600">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="student-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your full name"
                    className="mt-1.5 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="student-phone"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Phone / WhatsApp Number{' '}
                    <span className="text-amber-600">*</span>
                  </label>
                  <input
                    id="student-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your 10-digit mobile number"
                    className="mt-1.5 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10"
                  />
                </div>

                {/* Selected Track Dropdown */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="selected-track"
                      className="block text-sm font-bold text-slate-800"
                    >
                      Selected Track / Module
                    </label>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600">
                      <Sparkles className="h-3 w-3" />
                      Synced with Module Cards
                    </span>
                  </div>
                  <select
                    id="selected-track"
                    value={selectedTrack}
                    onChange={(e) => onTrackChange(e.target.value)}
                    className="mt-1.5 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-medium text-slate-900 shadow-xs transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10"
                  >
                    {INQUIRY_TRACK_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Batch Slot */}
                <div>
                  <label
                    htmlFor="batch-slot"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Preferred Practical Timing
                  </label>
                  <select
                    id="batch-slot"
                    value={batchSlot}
                    onChange={(e) => setBatchSlot(e.target.value)}
                    className="mt-1.5 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-slate-900 shadow-xs transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10"
                  >
                    {BATCH_PREFERENCES.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Question */}
                <div>
                  <label
                    htmlFor="student-notes"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Optional Note / Goal
                  </label>
                  <textarea
                    id="student-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Planning to open a mobile shop next month, want fee & batch details..."
                    className="mt-1.5 block w-full resize-none rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10"
                  />
                </div>

                {/* Validation Error */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
                  >
                    {error}
                  </div>
                )}

                {/* Live WhatsApp Message Preview */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Pre-Filled WhatsApp Message Preview
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    &ldquo;Hello {ACADEMY_CONFIG.brandName}, I&apos;m{' '}
                    <span className="font-semibold text-slate-900">
                      {name.trim() || '[Your Name]'}
                    </span>{' '}
                    interested in{' '}
                    <span className="font-semibold text-blue-700">
                      {selectedTrack}
                    </span>{' '}
                    ({batchSlot}). Please share upcoming batch dates &amp; fee
                    details.&rdquo;
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn-sheen group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-amber-400 px-6 py-4 text-sm sm:text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:bg-amber-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  <span>Send Inquiry on WhatsApp</span>
                </button>

                {submittedWaUrl && (
                  <p className="text-center text-xs font-medium text-emerald-700">
                    WhatsApp opened in a new tab with your details pre-filled!
                    If it was blocked by your browser,{' '}
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-bold"
                    >
                      click here to open WhatsApp
                    </a>{' '}
                    or call{' '}
                    <a
                      href={ACADEMY_CONFIG.telHref}
                      className="underline font-bold"
                    >
                      {ACADEMY_CONFIG.displayPhone}
                    </a>
                    .
                  </p>
                )}

                <p className="text-center text-[11px] text-slate-500">
                  100% client-side inquiry — your details go directly to our
                  official WhatsApp chat with zero spam.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
