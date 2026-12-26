import { ACADEMY_CONFIG, type TranslationBundle } from '../config/academyConfig';

interface AcademyFooterProps {
  t: TranslationBundle;
}

export function AcademyFooter({ t }: AcademyFooterProps) {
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
            <dl className="mt-3 space-y-2 text-sm text-[#E2E8F0]">
              <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <dt>{t.footer.monSatLabel}</dt>
                <dd className="tabular-nums font-medium">
                  {t.hallmark.scheduleCard.hoursMonSat}
                </dd>
              </div>
              <div className="flex justify-between gap-4 pt-1">
                <dt>{t.footer.sunLabel}</dt>
                <dd className="tabular-nums font-medium">
                  {t.hallmark.scheduleCard.hoursSun}
                </dd>
              </div>
            </dl>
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
                  {t.nav.hallmark}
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
