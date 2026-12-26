import { ArrowUpRight, Check } from 'lucide-react';
import type { TranslationBundle } from '../config/academyConfig';

interface ProgramsSectionProps {
  t: TranslationBundle;
  onEnquireTrack: (defaultGrade: string) => void;
}

export function ProgramsSection({ t, onEnquireTrack }: ProgramsSectionProps) {
  const gradeMap: Record<string, string> = {
    foundation: t.callbackModal.gradeOptions[1] ?? t.callbackModal.gradeOptions[0],
    'hsc-science': t.callbackModal.gradeOptions[2] ?? t.callbackModal.gradeOptions[0],
    entrance: t.callbackModal.gradeOptions[4] ?? t.callbackModal.gradeOptions[0],
  };

  return (
    <section
      id="programs"
      className="border-b border-[#EAE2D6] bg-white py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
            {t.programs.sectionKicker}
          </p>
          <h2 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
            {t.programs.sectionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            {t.programs.sectionSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {t.programs.tracks.map((track) => (
            <article
              key={track.id}
              className="flex flex-col rounded-xl border border-[#EAE2D6] bg-[#FAF7F2]/60 p-6 transition-colors duration-150 hover:border-[#9A3412]/50"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#EAE2D6] pb-4">
                <span className="font-editorial text-2xl font-bold text-[#9A3412] tabular-nums">
                  {track.code}
                </span>
                <span className="text-right text-xs font-medium text-[#475569]">
                  {track.grades}
                </span>
              </div>

              <h3 className="mt-5 font-editorial text-xl font-bold text-[#1E293B]">
                {track.title}
              </h3>

              <p className="mt-1.5 text-xs font-semibold text-[#9A3412]">
                {track.subjects}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {track.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#EAE2D6] pt-4 text-sm text-[#1E293B]">
                {track.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => onEnquireTrack(gradeMap[track.id] ?? '')}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#EAE2D6] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B] transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
                >
                  <span>{t.programs.enquireTrackCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
