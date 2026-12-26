import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import type { TranslationBundle } from '../config/academyConfig';

interface TestimonialsSliderProps {
  t: TranslationBundle;
}

export function TestimonialsSlider({ t }: TestimonialsSliderProps) {
  const items = t.testimonials.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState<1 | 2>(() => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      return 2;
    }
    return 1;
  });

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const updateView = () => {
      const nextPerView = media.matches ? 2 : 1;
      setCardsPerView(nextPerView);
      setActiveIndex((prev) =>
        Math.min(prev, Math.max(0, items.length - nextPerView)),
      );
    };
    updateView();
    media.addEventListener('change', updateView);
    return () => media.removeEventListener('change', updateView);
  }, [items.length]);

  const maxIndex = Math.max(0, items.length - cardsPerView);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (delta > 40) {
      handleNext();
    } else if (delta < -40) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  // Slide offset calculation: each item occupies (100 / cardsPerView)% of the viewport
  const translatePercentage = -(clampedIndex * (100 / cardsPerView));

  return (
    <section
      id="testimonials"
      aria-roledescription="carousel"
      aria-label={t.testimonials.sectionTitle}
      onKeyDown={handleKeyDown}
      className="border-b border-[#EAE2D6] bg-[#FAF7F2] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
              {t.testimonials.sectionKicker}
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
              {t.testimonials.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
              {t.testimonials.sectionSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="mr-1 text-xs font-semibold text-[#475569] tabular-nums">
              {clampedIndex + 1} / {maxIndex + 1}
            </span>

            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.testimonials.prevLabel}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#EAE2D6] bg-white text-[#1E293B] transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={t.testimonials.nextLabel}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#EAE2D6] bg-white text-[#1E293B] transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Slider Track */}
        <div
          className="mt-8 overflow-hidden lg:-mx-2.5"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            data-testid="testimonial-track"
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${translatePercentage}%)` }}
          >
            {items.map((item) => {
              const categoryLabel =
                item.category === 'parent'
                  ? t.testimonials.parentBadge
                  : t.testimonials.studentBadge;

              return (
                <div
                  key={item.id}
                  className="w-full shrink-0 px-0 lg:w-1/2 lg:px-2.5"
                >
                  <figure className="flex h-full flex-col justify-between rounded-xl border border-[#EAE2D6] bg-white p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <Quote
                          className="h-6 w-6 text-[#9A3412]/70"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold text-[#475569]">
                          {categoryLabel}
                          <span aria-hidden="true"> · </span>
                          {item.context}
                        </span>
                      </div>

                      <blockquote className="mt-5 font-editorial text-lg leading-relaxed text-[#1E293B] sm:text-[1.1875rem]">
                        “{item.quote}”
                      </blockquote>
                    </div>

                    <figcaption className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-[#EAE2D6] pt-4">
                      <div>
                        <p className="text-sm font-bold text-[#1E293B]">
                          {item.authorName}
                        </p>
                        <p className="text-xs text-[#475569]">{item.role}</p>
                      </div>
                      <p className="text-xs font-semibold text-[#15803D] tabular-nums">
                        {item.outcome}
                      </p>
                    </figcaption>
                  </figure>
                </div>
              );
            })}
          </div>
        </div>

        {/* Slide Indicators */}
        <div
          role="tablist"
          aria-label="Testimonial slides"
          className="mt-6 flex items-center justify-center gap-2"
        >
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const isSelected = idx === clampedIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${t.testimonials.slideLabel} ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                  isSelected
                    ? 'w-7 bg-[#9A3412]'
                    : 'w-2.5 bg-[#D6CBB8] hover:bg-[#9A3412]/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
