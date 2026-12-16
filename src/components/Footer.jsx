import React from 'react';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import BrandMark from './BrandMark';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from '../config/academy';

export default function Footer() {
  const footerWaUrl = buildWhatsAppUrl(
    `Hello ${ACADEMY_CONFIG.brandName}, I would like to know about the next 15-day practical batch in Manali, Chennai.`
  );

  return (
    <footer className="bg-[#060D1F] border-t border-white/10 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand + Location + Timings */}
          <div className="space-y-3">
            <BrandMark compact />
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-400 shrink-0" />
                {ACADEMY_CONFIG.location.area}, Tamil Nadu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                {ACADEMY_CONFIG.timings.short}
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={ACADEMY_CONFIG.telHref}
              className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/[0.12]"
            >
              <Phone className="h-4 w-4 text-blue-400" />
              <span>{ACADEMY_CONFIG.displayPhone}</span>
            </a>
            <a
              href={footerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {ACADEMY_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p className="max-w-xl sm:text-right">
            *{ACADEMY_CONFIG.earningRange} daily income figures indicate practical earning
            potential after skill completion and setting up a mobile service &amp;
            trading business; individual results vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
