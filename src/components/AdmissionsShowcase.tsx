import { useState } from 'react';
import { Award, Building2, FileText, MessageCircle, PhoneCall, Users } from 'lucide-react';
import { ACADEMY_CONFIG, type TranslationBundle } from '../config/academyConfig';

interface AdmissionsShowcaseProps {
  t: TranslationBundle;
  onRequestCallback: () => void;
}

export function AdmissionsShowcase({
  t,
  onRequestCallback,
}: AdmissionsShowcaseProps) {
  const [bannerErr, setBannerErr] = useState(false);
  const [brochureErr, setBrochureErr] = useState(false);
  const [buildingErr, setBuildingErr] = useState(false);
  const [assemblyErr, setAssemblyErr] = useState(false);

  const whatsappDirectUrl = `https://wa.me/${ACADEMY_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    `Hello Vishwabharati Academy, Korochi. I would like admission details for ${ACADEMY_CONFIG.admissionYear}.`,
  )}`;

  return (
    <section
      id="admissions"
      className="border-b border-[#EAE2D6] bg-white py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
            {t.admissionsSection.sectionKicker}
          </p>
          <h2 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
            {t.admissionsSection.sectionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            {t.admissionsSection.sectionSubtitle}
          </p>
        </div>

        {/* Row 1: MHT-CET 2026 Toppers Banner (Landscape 2368x1696) + Topper Scorecards */}
        <div className="mt-10 rounded-xl border border-[#EAE2D6] bg-[#FAF7F2]/70 p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4 border-b border-[#EAE2D6] pb-4">
            <div>
              <h3 className="font-editorial text-lg font-bold text-[#1E293B] sm:text-xl">
                {t.admissionsSection.toppersHeading}
              </h3>
              <p className="mt-1 text-xs text-[#475569]">
                {t.admissionsSection.toppersSubheading}
              </p>
            </div>
            <Award className="h-6 w-6 shrink-0 text-[#9A3412]" aria-hidden="true" />
          </div>

          <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Full-Bleed Unclipped Result Banner */}
            <figure className="overflow-hidden rounded-lg border border-[#EAE2D6] bg-white lg:col-span-7">
              {!bannerErr ? (
                <img
                  src={ACADEMY_CONFIG.images.toppersBanner}
                  alt={t.admissionsSection.toppersHeading}
                  width={2368}
                  height={1696}
                  referrerPolicy="no-referrer"
                  onError={() => setBannerErr(true)}
                  className="block h-auto w-full"
                />
              ) : (
                <div className="flex aspect-[2368/1696] items-center justify-center p-6 text-center text-sm text-[#475569]">
                  {t.admissionsSection.toppersHeading}
                </div>
              )}
            </figure>

            {/* Accessible Topper Scores Grid */}
            <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
              {ACADEMY_CONFIG.mhtCetToppers2026.map((topper) => (
                <div
                  key={topper.rank}
                  className="flex flex-col justify-between rounded-lg border border-[#EAE2D6] bg-white px-3.5 py-3"
                >
                  <p className="text-[11px] font-semibold text-[#475569] tabular-nums">
                    #{topper.rank} · MHT-CET
                  </p>
                  <p className="mt-0.5 truncate text-xs font-bold text-[#1E293B] sm:text-sm">
                    {topper.name}
                  </p>
                  <p className="mt-1 font-editorial text-lg font-bold text-[#9A3412] tabular-nums">
                    {topper.score}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Three Portrait 4:5 (1792x2236) Visual Cards — Equal Height & Exact Natural Fit */}
        <div className="mt-10">
          <h3 className="font-editorial text-xl font-bold text-[#1E293B]">
            {t.admissionsSection.campusPhotosHeading}
          </h3>

          <div className="mt-4 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Admissions Brochure (1792x2236) */}
            <figure className="flex flex-col overflow-hidden rounded-xl border border-[#EAE2D6] bg-white">
              {!brochureErr ? (
                <img
                  src={ACADEMY_CONFIG.images.brochure}
                  alt={t.admissionsSection.brochureCaption}
                  width={1792}
                  height={2236}
                  referrerPolicy="no-referrer"
                  onError={() => setBrochureErr(true)}
                  className="block h-auto w-full"
                />
              ) : (
                <div className="flex aspect-[1792/2236] items-center justify-center bg-[#FAF7F2] p-6 text-center">
                  <FileText className="h-8 w-8 text-[#9A3412]" aria-hidden="true" />
                </div>
              )}
              <figcaption className="mt-auto border-t border-[#EAE2D6] bg-[#FAF7F2]/60 p-4 text-xs font-medium leading-relaxed text-[#475569] sm:text-sm">
                <span className="block font-semibold text-[#1E293B]">
                  {t.admissionsSection.brochureHeading}
                </span>
                <span className="mt-0.5 block">{t.admissionsSection.brochureCaption}</span>
              </figcaption>
            </figure>

            {/* Card 2: Main Campus Building (1792x2236) */}
            <figure className="flex flex-col overflow-hidden rounded-xl border border-[#EAE2D6] bg-white">
              {!buildingErr ? (
                <img
                  src={ACADEMY_CONFIG.images.campusBuilding}
                  alt={t.admissionsSection.buildingCaption}
                  width={1792}
                  height={2236}
                  referrerPolicy="no-referrer"
                  onError={() => setBuildingErr(true)}
                  className="block h-auto w-full"
                />
              ) : (
                <div className="flex aspect-[1792/2236] items-center justify-center bg-[#FAF7F2] p-6 text-center">
                  <Building2 className="h-8 w-8 text-[#9A3412]" aria-hidden="true" />
                </div>
              )}
              <figcaption className="mt-auto border-t border-[#EAE2D6] bg-[#FAF7F2]/60 p-4 text-xs font-medium leading-relaxed text-[#475569] sm:text-sm">
                {t.admissionsSection.buildingCaption}
              </figcaption>
            </figure>

            {/* Card 3: Morning Student Gathering (1792x2236) */}
            <figure className="flex flex-col overflow-hidden rounded-xl border border-[#EAE2D6] bg-white sm:col-span-2 lg:col-span-1">
              {!assemblyErr ? (
                <img
                  src={ACADEMY_CONFIG.images.studentAssembly}
                  alt={t.admissionsSection.assemblyCaption}
                  width={1792}
                  height={2236}
                  referrerPolicy="no-referrer"
                  onError={() => setAssemblyErr(true)}
                  className="block h-auto w-full"
                />
              ) : (
                <div className="flex aspect-[1792/2236] items-center justify-center bg-[#FAF7F2] p-6 text-center">
                  <Users className="h-8 w-8 text-[#9A3412]" aria-hidden="true" />
                </div>
              )}
              <figcaption className="mt-auto border-t border-[#EAE2D6] bg-[#FAF7F2]/60 p-4 text-xs font-medium leading-relaxed text-[#475569] sm:text-sm">
                {t.admissionsSection.assemblyCaption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Admissions Conversion Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h3 className="font-editorial text-xl font-bold text-[#1E293B] sm:text-2xl">
              {t.admissionsSection.ctaHeadline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
              {t.admissionsSection.ctaBody}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center shrink-0">
            <button
              type="button"
              onClick={onRequestCallback}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#9A3412] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7C2D12] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] sm:w-auto"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{t.admissionsSection.ctaPrimary}</span>
            </button>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#15803D]/35 bg-white px-5 py-3 text-sm font-semibold text-[#15803D] transition-colors duration-150 hover:border-[#15803D] hover:bg-[#15803D]/[0.05] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.admissionsSection.ctaWhatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
