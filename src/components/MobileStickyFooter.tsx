import { MapPin, Phone } from 'lucide-react';
import { ACADEMY_CONFIG, type TranslationBundle } from '../config/academyConfig';

interface MobileStickyFooterProps {
  t: TranslationBundle;
}

export function MobileStickyFooter({ t }: MobileStickyFooterProps) {
  return (
    <div
      role="region"
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EAE2D6] bg-white/95 px-3 py-2 backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={ACADEMY_CONFIG.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#9A3412] px-4 py-2 text-sm font-semibold text-white transition-colors active:bg-[#7C2D12] whitespace-nowrap"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{t.mobileBar.callNow}</span>
        </a>

        <a
          href={ACADEMY_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#EAE2D6] bg-[#FAF7F2] px-4 py-2 text-sm font-semibold text-[#1E293B] transition-colors active:border-[#9A3412] whitespace-nowrap"
        >
          <MapPin className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
          <span>{t.mobileBar.getDirections}</span>
        </a>
      </div>
    </div>
  );
}
