import React from 'react';
import { MessageCircle, ArrowDownRight, ChevronDown } from 'lucide-react';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from '../config/academy';

export default function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${ACADEMY_CONFIG.brandName}, I'm interested in the 15 Days Practical Mobile Business Training in Manali, Chennai. Please share batch dates and fee details.`
  );

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[86vh] items-center justify-center overflow-hidden bg-[#060D1F] py-24 sm:py-32"
    >
      {/* Clear, Vivid Full-Bleed Background Image with Slow Cinematic Ken Burns Drift */}
      <img
        src={ACADEMY_CONFIG.images.heroLab}
        alt="Hands-on smartphone repair training lab at Bright Mobile Academy, Manali, Chennai"
        width="1344"
        height="756"
        fetchPriority="high"
        decoding="async"
        className="animate-hero-kenburns absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Light, Balanced Scrim so the Background Photo Stays Clearly Visible */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#060D1F]/45 via-[#060D1F]/40 to-[#060D1F]/80"
        aria-hidden="true"
      />

      {/* Minimal, Uncluttered Center Copy with Staggered Entrance */}
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="animate-hero-1 mb-4 inline-flex items-center gap-2 rounded-full bg-[#060D1F]/65 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-amber-300 ring-1 ring-amber-400/35 backdrop-blur-md">
          Bright Mobile Academy • {ACADEMY_CONFIG.location.area}
        </p>

        <h1 className="animate-hero-1 font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
          <span className="sr-only">Bright Mobile Academy — </span>
          15 Days Practical{' '}
          <span className="animate-gold-shimmer bg-clip-text text-transparent">
            Mobile Business
          </span>{' '}
          Training
        </h1>

        <p className="animate-hero-2 mx-auto mt-5 max-w-2xl text-base font-semibold text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-xl">
          Mobile Repair &nbsp;|&nbsp; Scrap &amp; E-Waste &nbsp;|&nbsp;{' '}
          <span className="text-amber-300">
            {ACADEMY_CONFIG.earningRange} Daily Potential*
          </span>
        </p>

        <div className="animate-hero-3 mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href={heroWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-amber-400 px-8 py-4 text-sm sm:text-base font-extrabold text-slate-950 shadow-2xl shadow-black/40 transition-all duration-300 hover:bg-amber-300 hover:-translate-y-1 hover:shadow-amber-400/30 active:translate-y-0"
          >
            <MessageCircle className="h-5 w-5" />
            <span>Book Seat on WhatsApp</span>
          </a>

          <a
            href="#modules"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#060D1F]/55 px-8 py-4 text-sm sm:text-base font-semibold text-white ring-1 ring-white/40 backdrop-blur-md transition-all duration-300 hover:bg-[#060D1F]/75 hover:-translate-y-1 hover:ring-amber-300/60"
          >
            <span>Explore Modules</span>
            <ArrowDownRight className="h-4 w-4 text-amber-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>
        </div>
      </div>

      {/* Subtle Animated Scroll-Down Icon Cue (Zero Extra Text) */}
      <a
        href="#about"
        aria-label="Scroll down"
        className="animate-bounce absolute bottom-6 left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/20 hover:text-amber-300"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  );
}
