import React from 'react';
import { ACADEMY_CONFIG } from '../config/academy';
import Reveal from './Reveal';

export default function AboutSection() {
  const { about, ceo } = ACADEMY_CONFIG;

  return (
    <section
      id="about"
      className="cv-auto bg-white py-20 sm:py-24 border-b border-slate-200/80 scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Clean Founder / CEO Image Card (Minimal Content) */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-3xl bg-[#060D1F] shadow-xl shadow-slate-900/10 ring-1 ring-slate-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-950/20 hover:ring-amber-400/50">
              <div className="aspect-[4/3.8] w-full overflow-hidden">
                <img
                  src={ceo.image}
                  alt={ceo.imageAlt}
                  width="800"
                  height="730"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/90 via-[#060D1F]/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 transition-transform duration-300 group-hover:-translate-y-1">
                <span className="inline-block rounded-full bg-amber-400 px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-slate-950 shadow-sm">
                  {ceo.role}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  {ceo.name}
                </h3>
                <p className="text-xs font-medium text-slate-200">
                  {ceo.experience} • {ACADEMY_CONFIG.location.area}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Side: Simple, Crisp Academy Content */}
          <Reveal direction="right" delay={120} className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              About Us
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Learn Directly From {ceo.name} — Launch Your Own Mobile Shop
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              At{' '}
              <strong className="font-semibold text-slate-900">
                Bright Mobile Academy
              </strong>{' '}
              in Manali, Chennai, Founder &amp; CEO{' '}
              <strong className="font-semibold text-slate-900">
                {ceo.name}
              </strong>{' '}
              personally trains every student through 15 days of 100% hands-on
              practical work — covering mobile repair, scrap &amp; e-waste
              trading, low-price wholesale parts sourcing, and complete shop
              setup guidance with lifetime support.
            </p>

            <blockquote className="mt-6 border-l-4 border-amber-400 pl-4 text-sm sm:text-base font-medium italic text-slate-700">
              {ceo.quote}
            </blockquote>

            {/* Simple Clean 3-Stat Strip */}
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-slate-200 pt-6">
              {about.highlights.map((stat, idx) => (
                <Reveal key={stat.label} direction="up" delay={200 + idx * 90}>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {stat.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
