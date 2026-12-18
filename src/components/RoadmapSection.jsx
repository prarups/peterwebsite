import React from 'react';
import {
  Wrench,
  PackageSearch,
  Store,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ACADEMY_CONFIG, BUSINESS_ROADMAP } from '../config/academy';
import Reveal from './Reveal';

const ICON_MAP = {
  Wrench,
  PackageSearch,
  Store,
  TrendingUp,
};

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="cv-auto relative overflow-hidden bg-[#060D1F] bg-navy-grid py-20 sm:py-24 scroll-mt-16"
    >
      {/* Subtle Animated Ambient Accent */}
      <div
        className="animate-ambient pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[320px] w-[640px] rounded-full hero-glow-cobalt opacity-70"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal direction="up">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/12 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-amber-300 ring-1 ring-amber-400/30">
                Shop &amp; Business Roadmap
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                From Day-1 Training to Your Own Profitable Mobile Shop
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-slate-300">
              We don&apos;t stop after teaching repairs. Our 4-stage journey guides
              you through sourcing, counter setup, and ongoing mentor support.
            </p>
          </div>
        </Reveal>

        {/* 4-Step Connected Visual Cards */}
        <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_ROADMAP.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || Wrench;
            const isGold = index === 2 || index === 3;

            return (
              <Reveal key={item.step} direction="up" delay={index * 110} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#0B152E]/95 ring-1 ring-white/12 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:ring-amber-400/50 hover:shadow-2xl hover:shadow-blue-950/70">
                  {/* Step Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060D1F]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width="900"
                      height="563"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B152E] via-[#0B152E]/35 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="rounded-lg bg-[#060D1F]/85 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-300 ring-1 ring-white/15 backdrop-blur-md">
                        {item.phase}
                      </span>
                      <span className="rounded-lg bg-amber-400 px-2 py-0.5 font-mono text-xs font-extrabold text-slate-950 transition-transform duration-300 group-hover:scale-105">
                        STEP {item.step}
                      </span>
                    </div>
                    <div
                      className={`absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl backdrop-blur-md ring-1 transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 ${
                        isGold
                          ? 'bg-[#060D1F]/85 text-amber-400 ring-amber-400/40'
                          : 'bg-[#060D1F]/85 text-blue-400 ring-blue-400/40'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Step Copy */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-lg font-bold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>

                    {/* Deliverable Pill */}
                    <div className="mt-5 border-t border-white/10 pt-4">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        Outcome
                      </p>
                      <p className="mt-1 text-xs font-semibold text-amber-300">
                        {item.deliverable}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Earning Opportunity Transparency Callout */}
        <Reveal direction="scale" delay={180}>
          <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#111F42] via-[#0F1D3D] to-[#16254B] p-6 sm:p-8 ring-1 ring-amber-400/25 shadow-2xl shadow-black/30 transition-all duration-300 hover:ring-amber-400/45">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="animate-float flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-300">
                    Income Opportunity After Practical Training &amp; Shop Setup
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white">
                    Build towards{' '}
                    <span className="text-amber-400">
                      {ACADEMY_CONFIG.earningRange} daily earning potential
                    </span>
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-300">
                    {ACADEMY_CONFIG.earningNote}
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="btn-sheen group inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:bg-amber-300 hover:-translate-y-0.5"
              >
                <span>Start Your 15-Day Plan</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
