import React from 'react';
import { ACADEMY_CONFIG } from '../config/academy';

export default function BrandMark({ compact = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-lg shadow-black/35 ring-2 ring-amber-400/50 transition-transform duration-300 group-hover:scale-105">
        <img
          src={ACADEMY_CONFIG.images.logo}
          alt="Bright Mobile Academy (BMA) Official Logo"
          width="48"
          height="48"
          decoding="async"
          className="h-full w-full rounded-full object-cover"
        />
      </div>
      <div className="leading-tight">
        <span className="block font-display text-sm sm:text-base font-extrabold tracking-tight text-white">
          BRIGHT MOBILE{' '}
          <span className="text-amber-400">ACADEMY</span>
        </span>
        {!compact && (
          <span className="block text-[11px] font-medium tracking-wide text-slate-300">
            Learn • Practice • Grow
          </span>
        )}
      </div>
    </div>
  );
}
