import { useEffect, useState } from 'react';
import {
  ACADEMY_CONFIG,
  type DayKey,
  type TranslationBundle,
} from '../config/academyConfig';
import { isAcademyOpenAtIST } from '../utils/istSchedule';

interface AcademyFooterProps {
  t: TranslationBundle;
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

export function AcademyFooter({ t }: AcademyFooterProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const istStatus = isAcademyOpenAtIST(ACADEMY_CONFIG.weeklySchedule, now);

  return (
    <footer className="bg-[#1E293B] pt-12 pb-24 text-[#FAF7F2] md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-editorial text-xl font-bold text-white">
              {t.academyName}
            </p>
            <p className="mt-1 text-xs font-medium text-[#CBD5E1]">
              {t.academySubtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              {ACADEMY_CONFIG.addressFull}
            </p>
            <p className="mt-3 text-sm font-semibold text-white tabular-nums">
              {ACADEMY_CONFIG.phoneDisplay}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#FDBA74] uppercase">
              {t.footer.timingsTitle}
            </h3>
            <table className="mt-3 w-full border-collapse text-xs sm:text-[13px]">
              <tbody className="divide-y divide-white/10">
                {ORDERED_DAYS.map((dayKey) => {
                  const isToday = istStatus.currentDayKey === dayKey;
                  const hours =
                    dayKey === 'sunday'
                      ? t.hallmark.scheduleCard.hoursSun
                      : t.hallmark.scheduleCard.hoursMonSat;

                  return (
                    <tr
                      key={dayKey}
                      className={
                        isToday
                          ? 'bg-white/10 font-semibold text-white'
                          : 'text-[#E2E8F0]'
                      }
                    >
                      <td className="py-1.5 pr-2 pl-2 rounded-l">
                        <span>{t.hallmark.scheduleCard.days[dayKey]}</span>
                      </td>
                      <td className="py-1.5 pr-2 text-right tabular-nums whitespace-nowrap rounded-r">
                        {hours}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#FDBA74] uppercase">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#E2E8F0]">
              <li>
                <a href="#programs" className="hover:text-white hover:underline">
                  {t.nav.programs}
                </a>
              </li>
              <li>
                <a href="#hallmark" className="hover:text-white hover:underline">
                  {t.hallmark.sectionTitle}
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white hover:underline">
                  {t.testimonials.sectionKicker}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white hover:underline">
                  {t.nav.location}
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-white hover:underline">
                  {t.nav.admissions}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-6 text-xs text-[#94A3B8]">
          © {new Date().getFullYear()} {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
