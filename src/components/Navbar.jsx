import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import BrandMark from './BrandMark';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from '../config/academy';

const NAV_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Modules', href: '#modules' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Timings & Location', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${ACADEMY_CONFIG.brandName}, I want to book a seat / know details about the 15 Days Practical Mobile Business Training in Manali, Chennai.`
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060D1F]/90 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/25'
          : 'bg-[#060D1F]/75 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl"
          aria-label="Bright Mobile Academy Home"
        >
          <BrandMark />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] p-1 ring-1 ring-white/10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-200 hover:bg-white/[0.1] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:bg-amber-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Book Seat / WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Live Scroll Progress Bar */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 via-sky-400 to-amber-400 transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#081229]/98 backdrop-blur-xl animate-hero-1">
          <div className="mx-auto max-w-7xl space-y-2 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Seat / WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
