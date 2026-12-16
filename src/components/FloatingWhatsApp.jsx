import React from 'react';
import { MessageCircle } from 'lucide-react';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from '../config/academy';

export default function FloatingWhatsApp() {
  const quickUrl = buildWhatsAppUrl(
    `Hello ${ACADEMY_CONFIG.brandName}, I want details about the 15 Days Practical Mobile Business Training in Manali, Chennai.`
  );

  return (
    <a
      href={quickUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Bright Mobile Academy on WhatsApp"
      className="animate-float fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-2xl shadow-emerald-950/40 ring-2 ring-white/25 transition-all hover:bg-emerald-400 hover:scale-105 active:scale-95"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span
          className="absolute inline-flex h-full w-full rounded-full bg-white/60 opacity-75 animate-ping"
          aria-hidden="true"
        />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
