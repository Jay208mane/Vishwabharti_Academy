import { useState } from 'react';
import { ArrowRight, Check, GraduationCap, PhoneCall } from 'lucide-react';
import { ACADEMY_CONFIG, type TranslationBundle } from '../config/academyConfig';

interface HeroSectionProps {
  t: TranslationBundle;
  onRequestCallback: () => void;
}

export function HeroSection({ t, onRequestCallback }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-[#EAE2D6] bg-[#FAF7F2] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Editorial Headline & Actions */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="mb-3 text-xs font-semibold tracking-wider text-[#9A3412] uppercase sm:mb-4">
            {t.hero.trustBadge}
          </p>

          <h1 className="font-editorial text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] font-bold tracking-tight text-[#1E293B]">
            {t.hero.headline}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569] sm:mt-5 sm:text-lg">
            {t.hero.valueStatement}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#programs"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#9A3412] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7C2D12] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] sm:w-auto"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onRequestCallback}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#1E293B]/25 bg-white px-6 py-3 text-sm font-semibold text-[#1E293B] transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] sm:w-auto"
            >
              <PhoneCall className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </button>
          </div>

          {/* Proof Ticks */}
          <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#EAE2D6] pt-5 text-xs font-medium text-[#1E293B] sm:mt-8 sm:gap-x-6 sm:pt-6 sm:text-sm">
            {t.hero.proofTicks.map((tick) => (
              <li key={tick} className="inline-flex items-center gap-2">
                <Check
                  className="h-4 w-4 shrink-0 text-[#15803D]"
                  aria-hidden="true"
                />
                <span>{tick}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Full-Fit Classroom Photo (No Overlays, No Reduction) */}
        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-xl border border-[#EAE2D6] bg-white shadow-sm">
            {!imageError ? (
              <img
                src={ACADEMY_CONFIG.images.classroom}
                alt={t.hero.photoAlt}
                width={2368}
                height={1696}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="block h-auto w-full"
              />
            ) : (
              <div className="flex aspect-[2368/1696] w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3EDE2] to-[#EAE2D6] p-8 text-center">
                <GraduationCap
                  className="mb-3 h-12 w-12 text-[#9A3412]"
                  aria-hidden="true"
                />
                <p className="font-editorial text-lg font-bold text-[#1E293B]">
                  {t.academyName}
                </p>
                <p className="mt-1 text-sm text-[#475569]">
                  {t.hero.photoCornerBottom}
                </p>
              </div>
            )}

            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE2D6] bg-white px-4 py-3 text-xs">
              <span className="font-semibold text-[#9A3412]">
                {t.hero.photoCornerTop}
              </span>
              <span className="font-medium text-[#475569]">
                {t.hero.photoCornerBottom}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
