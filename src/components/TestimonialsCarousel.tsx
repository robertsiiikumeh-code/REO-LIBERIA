import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/featuresData';

export default function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[activeIndex];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section
      className="border-t border-[#E5DDD0] bg-white py-16 lg:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
            Voices of Impact
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
            Stories from Students, Principals &amp; Parents
          </h2>
        </div>

        <div className="relative mt-10 rounded-3xl border border-[#E5DDD0] bg-[#FBF9F5] p-8 shadow-sm sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3F1EC] text-[#155E4B]">
            <Quote className="h-6 w-6" />
          </div>

          <blockquote className="mt-6 text-center font-serif text-xl font-medium leading-relaxed text-[#0D2B24] sm:text-2xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-7 text-center">
            <p className="font-serif text-base font-bold text-[#0D2B24]">{current.author}</p>
            <p className="mt-0.5 text-sm text-[#0D2B24]/70">
              {current.role} • {current.location}
            </p>
            <span className="mt-2.5 inline-block rounded-full bg-[#FBF0DA] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C86D2D]">
              {current.program}
            </span>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E5DDD0] pt-6">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#0D2B24] transition hover:border-[#155E4B] hover:bg-[#E3F1EC]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show testimonial from ${item.author}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeIndex ? 'w-8 bg-[#155E4B]' : 'w-2.5 bg-[#D1C6B4] hover:bg-[#155E4B]/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#0D2B24] transition hover:border-[#155E4B] hover:bg-[#E3F1EC]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
