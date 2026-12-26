import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  type DayKey,
  type TranslationBundle,
} from '../config/academyConfig';
import { isAcademyOpenAtIST } from '../utils/istSchedule';

interface HallmarkBentoGridProps {
  t: TranslationBundle;
  onNotifyToast: (message: string) => void;
}

const ORDERED_DAYS: DayKey[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

export function HallmarkBentoGrid({ t, onNotifyToast }: HallmarkBentoGridProps) {
  const [now, setNow] = useState(() => new Date());
  const [copiedRecently, setCopiedRecently] = useState(false);

  // Refresh IST status every 60 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const istStatus = isAcademyOpenAtIST(ACADEMY_CONFIG.weeklySchedule, now);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(ACADEMY_CONFIG.addressFull);
      } else {
        const helper = document.createElement('textarea');
        helper.value = ACADEMY_CONFIG.addressFull;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedRecently(true);
      onNotifyToast(t.hallmark.locationCard.copiedToast);
      window.setTimeout(() => setCopiedRecently(false), 2400);
    } catch {
      onNotifyToast(t.hallmark.locationCard.copyErrorToast);
    }
  };

  return (
    <section
      id="hallmark"
      className="border-b border-[#EAE2D6] bg-[#FAF7F2] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
            {t.hallmark.sectionTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
            {t.hallmark.sectionSubtitle}
          </p>
        </div>

        {/* 4-Column Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {/* Card 1: Weekly Academic Schedule (IST Dynamic Status) */}
          <article
            id="timings"
            className="flex flex-col rounded-xl border border-[#EAE2D6] bg-white p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-editorial text-lg font-bold text-[#1E293B]">
                {t.hallmark.scheduleCard.title}
              </h3>
              <Clock className="h-5 w-5 shrink-0 text-[#9A3412]" aria-hidden="true" />
            </div>

            {/* Dynamic IST Status Bar */}
            <div
              data-testid="ist-open-status"
              className={`mt-3 flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                istStatus.isOpen
                  ? 'border-[#15803D]/25 bg-[#15803D]/[0.08] text-[#15803D]'
                  : 'border-[#9A3412]/25 bg-[#9A3412]/[0.07] text-[#9A3412]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {istStatus.isOpen
                    ? t.hallmark.scheduleCard.openNowLabel
                    : t.hallmark.scheduleCard.closedNowLabel}
                </span>
              </span>
              <span className="tabular-nums text-[11px] font-medium opacity-90">
                {istStatus.istTimeDisplay}
              </span>
            </div>

            {/* 7-Day Schedule Table */}
            <table className="mt-4 w-full border-collapse text-xs sm:text-[13px]">
              <tbody className="divide-y divide-[#EAE2D6]/70">
                {ORDERED_DAYS.map((dayKey) => {
                  const isToday = istStatus.currentDayKey === dayKey;
                  const hours =
                    dayKey === 'sunday'
                      ? t.hallmark.scheduleCard.hoursSun
                      : t.hallmark.scheduleCard.hoursMonSat;

                  return (
                    <tr
                      key={dayKey}
                      data-today={isToday ? 'true' : 'false'}
                      className={
                        isToday
                          ? 'bg-[#9A3412]/[0.06] font-semibold text-[#1E293B]'
                          : 'text-[#475569]'
                      }
                    >
                      <td className="py-2 pr-2 pl-2 rounded-l">
                        <span>{t.hallmark.scheduleCard.days[dayKey]}</span>
                        {isToday && (
                          <span className="ml-1.5 text-[11px] font-semibold text-[#9A3412]">
                            ({t.hallmark.scheduleCard.todayTag})
                          </span>
                        )}
                      </td>
                      <td className="py-2 pr-2 text-right tabular-nums whitespace-nowrap rounded-r">
                        {hours}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <p className="mt-auto pt-4 text-[11px] text-[#475569]">
              {t.hallmark.scheduleCard.istCaption}
            </p>
          </article>

          {/* Card 2: Find Our Campus */}
          <article
            id="location"
            className="flex flex-col rounded-xl border border-[#EAE2D6] bg-white p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-editorial text-lg font-bold text-[#1E293B]">
                {t.hallmark.locationCard.title}
              </h3>
              <MapPin className="h-5 w-5 shrink-0 text-[#9A3412]" aria-hidden="true" />
            </div>

            <address className="mt-3 text-sm leading-relaxed text-[#475569] not-italic">
              {ACADEMY_CONFIG.addressFull}
            </address>

            {/* Stylized Campus Pin Map Preview */}
            <a
              href={ACADEMY_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hallmark.locationCard.mapLabel}
              className="group relative mt-4 block overflow-hidden rounded-lg border border-[#EAE2D6] bg-[#FAF7F2] p-3 transition-colors hover:border-[#9A3412]"
            >
              <svg
                viewBox="0 0 260 112"
                className="h-24 w-full"
                aria-hidden="true"
              >
                <rect width="260" height="112" rx="6" fill="#FAF7F2" />
                <path
                  d="M0 34H260M0 78H260M76 0V112M188 0V112"
                  stroke="#EAE2D6"
                  strokeWidth="6"
                />
                <path
                  d="M12 58C74 58 118 44 248 44"
                  stroke="#D6CBB8"
                  strokeWidth="4"
                  fill="none"
                />
                <rect
                  x="136"
                  y="14"
                  width="42"
                  height="16"
                  rx="3"
                  fill="#FFFFFF"
                  stroke="#EAE2D6"
                />
                <text
                  x="157"
                  y="25"
                  textAnchor="middle"
                  fontSize="7"
                  fill="#475569"
                  fontFamily="sans-serif"
                >
                  Amol Bakery
                </text>
                <circle cx="116" cy="52" r="14" fill="#9A3412" fillOpacity="0.14" />
                <path
                  d="M116 36C110.5 36 106 40.5 106 46C106 53.5 116 64 116 64C116 64 126 53.5 126 46C126 40.5 121.5 36 116 36Z"
                  fill="#9A3412"
                />
                <circle cx="116" cy="46" r="3.5" fill="#FFFFFF" />
              </svg>
              <div className="mt-1.5 flex items-center justify-between text-[11px] font-medium text-[#475569]">
                <span className="truncate">{t.hallmark.locationCard.landmarkNote}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-[#9A3412] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>

            <div className="mt-auto flex flex-col gap-2.5 pt-4">
              <a
                href={ACADEMY_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#9A3412] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7C2D12] whitespace-nowrap"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.hallmark.locationCard.navigateCta}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#EAE2D6] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#9A3412] hover:text-[#9A3412] whitespace-nowrap"
              >
                <Copy className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                <span>
                  {copiedRecently
                    ? t.hallmark.locationCard.copiedToast
                    : t.hallmark.locationCard.copyAddressCta}
                </span>
              </button>
            </div>
          </article>

          {/* Card 3: Curriculum & Pedagogy */}
          <article className="flex flex-col rounded-xl border border-[#EAE2D6] bg-white p-5 sm:p-6">
            <h3 className="font-editorial text-lg font-bold text-[#1E293B]">
              {t.hallmark.pedagogyCard.title}
            </h3>

            <ol className="mt-4 flex flex-1 flex-col justify-between divide-y divide-[#EAE2D6]/80">
              {t.hallmark.pedagogyCard.items.map((item, idx) => (
                <li key={item} className="flex items-start gap-3 py-3 first:pt-1 last:pb-1">
                  <span className="mt-0.5 text-xs font-bold text-[#9A3412] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span className="text-sm leading-relaxed text-[#475569]">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </article>

          {/* Card 4: Ecosystem & Trust (2x2 Mini-Grid) */}
          <article className="flex flex-col rounded-xl border border-[#EAE2D6] bg-white p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-editorial text-lg font-bold text-[#1E293B]">
                {t.hallmark.ecosystemCard.title}
              </h3>
              <ShieldCheck
                className="h-5 w-5 shrink-0 text-[#15803D]"
                aria-hidden="true"
              />
            </div>

            <div className="mt-4 grid flex-1 grid-cols-2 gap-2.5">
              {t.hallmark.ecosystemCard.items.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-lg border border-[#EAE2D6] bg-[#FAF7F2]/75 p-3"
                >
                  <p className="text-xs font-bold leading-snug text-[#1E293B]">
                    {pillar.title}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
