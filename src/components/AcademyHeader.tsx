import { useState } from 'react';
import { MapPin, Menu, MessageCircle, X } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  type TranslationBundle,
} from '../config/academyConfig';

interface AcademyHeaderProps {
  t: TranslationBundle;
  onOpenEnquiry: () => void;
}

export function AcademyHeader({
  t,
  onOpenEnquiry,
}: AcademyHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#programs', label: t.nav.programs },
    { href: '#hallmark', label: t.nav.hallmark },
    { href: '#timings', label: t.nav.timings },
    { href: '#location', label: t.nav.location },
    { href: '#admissions', label: t.nav.admissions },
  ];

  const whatsappQuickUrl = `https://wa.me/${ACADEMY_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    'Hello Vishwabharati Academy, Korochi. I would like admission details.',
  )}`;

  return (
    <>
      {/* Top Utility Bar (Desktop & Tablet only) */}
      <div className="hidden border-b border-[#EAE2D6] bg-[#F3EDE2] text-[#1E293B] sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-x-6 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <a
            href="#location"
            className="hidden items-center gap-1.5 text-[#475569] transition-colors hover:text-[#9A3412] lg:inline-flex"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9A3412]" aria-hidden="true" />
            <span className="truncate max-w-md">{t.utility.addressSnippet}</span>
          </a>

          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 font-medium text-[#15803D] transition-colors hover:text-[#166534] tabular-nums whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {t.utility.whatsappLabel}: {ACADEMY_CONFIG.whatsappDisplay}
            </span>
          </a>
        </div>
      </div>

      {/* Sticky Navigation Bar — 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#EAE2D6] bg-[#FAF7F2]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-4 sm:h-16 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Academy Crest + Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
          >
            <svg
              viewBox="0 0 36 36"
              className="h-8 w-8 shrink-0"
              aria-hidden="true"
            >
              <rect
                x="1.5"
                y="1.5"
                width="33"
                height="33"
                rx="7"
                fill="#FFFFFF"
                stroke="#EAE2D6"
                strokeWidth="1.5"
              />
              <path
                d="M18 9C15.2 9 12.2 10 10 11.4V24.6C12.2 23.4 15.2 22.6 18 22.6C20.8 22.6 23.8 23.4 26 24.6V11.4C23.8 10 20.8 9 18 9Z"
                fill="none"
                stroke="#1E293B"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="M18 9.2V22.5" stroke="#1E293B" strokeWidth="1.5" />
              <path
                d="M18 5.8C19.4 7.3 19.6 8.8 18 10.2C16.4 8.8 16.6 7.3 18 5.8Z"
                fill="#9A3412"
              />
            </svg>
            <span className="font-editorial text-lg font-bold tracking-tight text-[#1E293B] sm:text-xl whitespace-nowrap shrink-0">
              {t.academyName}
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Anchor Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:gap-7 md:flex"
          >
            {navItems.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#475569] underline-offset-4 transition-colors duration-150 hover:text-[#9A3412] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Solid Primary CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="hidden rounded-lg bg-[#9A3412] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7C2D12] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] sm:inline-flex"
            >
              {t.nav.applyCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? t.nav.menuCloseLabel : t.nav.menuOpenLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EAE2D6] bg-white text-[#1E293B] transition-colors hover:border-[#9A3412] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-[#EAE2D6] bg-[#FAF7F2] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E293B] transition-colors hover:bg-white hover:text-[#9A3412]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="mt-2 w-full rounded-lg bg-[#9A3412] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7C2D12]"
              >
                {t.nav.applyCta}
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
