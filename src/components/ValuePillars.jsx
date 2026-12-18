import React from 'react';
import { Wrench, Store, ShieldCheck, Zap } from 'lucide-react';
import { VALUE_PILLARS } from '../config/academy';
import Reveal from './Reveal';

const ICON_MAP = {
  Wrench,
  Store,
  ShieldCheck,
  Zap,
};

export default function ValuePillars() {
  return (
    <section className="cv-auto relative bg-slate-50 py-16 sm:py-20 border-b border-slate-200/80 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal direction="up">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Why Students Choose Us
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                4 Pillars That Make You Output Ready
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Every day inside our Manali lab focuses on practical bench output,
              profitable sourcing, and real-world shop readiness.
            </p>
          </div>
        </Reveal>

        {/* 4-Card Bento Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon] || Wrench;
            const isGoldAccent = idx % 2 === 1;

            return (
              <Reveal key={pillar.id} direction="up" delay={idx * 90} className="h-full">
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300/80 hover:shadow-xl hover:shadow-slate-200/70">
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                          isGoldAccent
                            ? 'bg-amber-500/12 text-amber-600 ring-1 ring-amber-500/25'
                            : 'bg-blue-600/10 text-blue-600 ring-1 ring-blue-600/20'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="text-right">
                        <span className="block font-display text-sm font-extrabold text-slate-900">
                          {pillar.metric}
                        </span>
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          {pillar.metricLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-base font-bold leading-snug text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 h-1 w-12 rounded-full bg-slate-200 transition-all duration-500 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-amber-500" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
