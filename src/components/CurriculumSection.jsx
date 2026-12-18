import React from 'react';
import {
  Cpu,
  Smartphone,
  CircuitBoard,
  Store,
  Recycle,
  PackageSearch,
  MessageCircle,
  ArrowRight,
  Check,
} from 'lucide-react';
import { COURSE_MODULES } from '../config/academy';
import Reveal from './Reveal';

const ICON_MAP = {
  Cpu,
  Smartphone,
  CircuitBoard,
  Store,
  Recycle,
  PackageSearch,
};

export default function CurriculumSection({ selectedTrack, onSelectModule }) {
  return (
    <section
      id="modules"
      className="cv-auto relative bg-slate-50 py-20 sm:py-24 scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 ring-1 ring-blue-600/20">
              6 Practical Modules • Complete Business Curriculum
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything You Need to Repair, Source &amp; Profit
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
              From foundational hardware diagnostics and display replacement to
              mobile scrap trading and low-cost wholesale sourcing — click any
              module to inquire directly on WhatsApp.
            </p>
          </div>
        </Reveal>

        {/* 6-Module Bento Photo Card Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COURSE_MODULES.map((mod, idx) => {
            const Icon = ICON_MAP[mod.icon] || Cpu;
            const trackLabel = `Module ${mod.number}: ${mod.title}`;
            const isSelected = selectedTrack === trackLabel;
            const isBusinessTrack = Number(mod.number) >= 4;

            return (
              <Reveal
                key={mod.id}
                direction="up"
                delay={(idx % 3) * 100}
                className="h-full"
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-200/80 ${
                    isSelected
                      ? 'border-amber-400 ring-2 ring-amber-400/40 shadow-xl shadow-amber-100/70'
                      : 'border-slate-200/90 hover:border-blue-300'
                  }`}
                >
                  {/* Module Photo Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={mod.image}
                      alt={mod.imageAlt}
                      width="900"
                      height="563"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/80 via-[#060D1F]/20 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Top Overlay Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold backdrop-blur-md transition-transform duration-300 group-hover:scale-105 ${
                          isBusinessTrack
                            ? 'bg-amber-400/90 text-slate-950'
                            : 'bg-blue-600/90 text-white'
                        }`}
                      >
                        {mod.category}
                      </span>
                      <span className="rounded-lg bg-[#060D1F]/80 px-2.5 py-1 font-mono text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur-md">
                        {mod.number}
                      </span>
                    </div>

                    {/* Floating Icon Pill at Bottom-Left of Photo */}
                    <div
                      className={`absolute bottom-3.5 left-4 flex h-10 w-10 items-center justify-center rounded-xl backdrop-blur-md ring-1 transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 ${
                        isBusinessTrack
                          ? 'bg-[#060D1F]/85 text-amber-400 ring-amber-400/40'
                          : 'bg-[#060D1F]/85 text-blue-400 ring-blue-400/40'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-lg font-extrabold leading-snug text-slate-900 group-hover:text-blue-700 transition-colors">
                        {mod.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {mod.summary}
                      </p>

                      {/* Practical Outcomes */}
                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                        {mod.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Interactive Pre-Select Action */}
                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectModule(trackLabel)}
                        className={`group/btn flex w-full items-center justify-between rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/25'
                            : 'bg-slate-900 text-white hover:bg-blue-600'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <MessageCircle className="h-4 w-4 shrink-0" />
                          <span>
                            {isSelected
                              ? 'Selected in Inquiry Form'
                              : 'Ask About This Module'}
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
