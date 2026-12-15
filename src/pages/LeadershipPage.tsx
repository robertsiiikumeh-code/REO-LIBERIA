import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { LEADERSHIP_PHOTOS, LEADERSHIP_STRUCTURE } from '../data/organizationData';

interface LightboxItem {
  image: string;
  alt: string;
  label?: string;
}

const ALL_LIGHTBOX_ITEMS: LightboxItem[] = [
  ...LEADERSHIP_PHOTOS.map((item) => ({
    image: item.image,
    alt: item.alt,
    label: `${item.name} — ${item.position}`,
  })),
  {
    image: LEADERSHIP_STRUCTURE.image,
    alt: LEADERSHIP_STRUCTURE.alt,
    label: LEADERSHIP_STRUCTURE.title,
  },
];

export default function LeadershipPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % ALL_LIGHTBOX_ITEMS.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ALL_LIGHTBOX_ITEMS.length) % ALL_LIGHTBOX_ITEMS.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activeLightboxItem =
    lightboxIndex !== null ? ALL_LIGHTBOX_ITEMS[lightboxIndex] : null;

  return (
    <div>
      {/* Editorial Page Header */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/65 bg-editorial-grid py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-[#C86D2D]/25 bg-[#FBF9F5] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
              Stewardship &amp; Governance
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
              REO-LIBERIA Leadership
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#0D2B24]/80 sm:text-lg">
              Meet the dedicated leaders and governance structure behind the Revealers Educating
              Organization (REO-LIBERIA)—advancing education, mentorship, critical thinking, and
              youth empowerment across Liberia.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0D2B24]/20 bg-white px-5 py-3 text-sm font-semibold text-[#0D2B24] shadow-xs transition hover:bg-[#FBF9F5]"
              >
                Our Mission &amp; Story
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0D2B24]"
              >
                Connect With Leadership
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Portraits Gallery */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
                Executive &amp; Core Team
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
                Our Leadership Team
              </h2>
            </div>
            <p className="text-sm text-[#0D2B24]/70">
              Select any portrait to view full size.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP_PHOTOS.map((leader, index) => (
              <figure
                key={leader.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#155E4B]/35 hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="relative block w-full overflow-hidden rounded-2xl bg-[#E5DDD0]/40 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B] focus-visible:ring-offset-2"
                  aria-label={`View full portrait: ${leader.name}, ${leader.position}`}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={leader.image}
                      alt={leader.alt}
                      loading={index < 4 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Subtle bottom depth vignette */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D2B24]/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

                  {/* Expand icon on hover */}
                  <span className="pointer-events-none absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0D2B24]/75 text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>

                  {/* Optional verified role badge (e.g., CEO) */}
                  {leader.badge && (
                    <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full border border-white/20 bg-[#0D2B24]/85 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FBF9F5] shadow-sm backdrop-blur-sm">
                      {leader.badge}
                    </span>
                  )}
                </button>

                <figcaption className="flex flex-1 flex-col justify-start px-2.5 pb-2 pt-3.5">
                  <h3 className="font-serif text-lg font-bold leading-snug text-[#0D2B24]">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-[#155E4B]">
                    {leader.position}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Official Organizational Structure */}
      <section className="border-t border-[#E5DDD0] bg-[#F2EDE4]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
              Governance &amp; Hierarchy
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
              {LEADERSHIP_STRUCTURE.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0D2B24]/75 sm:text-base">
              {LEADERSHIP_STRUCTURE.subtitle}
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white p-3 shadow-md sm:p-5">
              <button
                type="button"
                onClick={() => setLightboxIndex(LEADERSHIP_PHOTOS.length)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-[#FBF9F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B]"
                aria-label="Open full-size REO-LIBERIA Organizational Structure chart"
              >
                <img
                  src={LEADERSHIP_STRUCTURE.image}
                  alt={LEADERSHIP_STRUCTURE.alt}
                  className="mx-auto w-full max-w-3xl object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#0D2B24]/85 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-sm transition group-hover:bg-[#155E4B]">
                  <Expand className="h-3.5 w-3.5" />
                  View Full Chart
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Governance Commitments */}
      <section className="border-t border-[#E5DDD0] bg-[#0D2B24] bg-dark-grid py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <ShieldCheck className="h-6 w-6 text-[#E09F3E]" />
              <h3 className="mt-4 font-serif text-xl font-bold">Youth Safeguarding</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                Dedicated mentorship standards and ethical stewardship across every CRITISAP
                session, academic coaching program, and community outreach event.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <Users className="h-6 w-6 text-[#E09F3E]" />
              <h3 className="mt-4 font-serif text-xl font-bold">Structured Accountability</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                Clear institutional roles from executive leadership to program coordinators and
                volunteers ensure transparent, results-driven impact.
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6">
              <div>
                <h3 className="font-serif text-xl font-bold">See Our Leaders in Action</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                  Explore how REO-LIBERIA delivers transformative educational programs, mentorship,
                  and community initiatives.
                </p>
              </div>
              <Link
                to="/program"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E09F3E] hover:underline"
              >
                Explore all programs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C17]/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.label ?? activeLightboxItem.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs text-emerald-100">
                  {lightboxIndex + 1} / {ALL_LIGHTBOX_ITEMS.length}
                </span>
                {activeLightboxItem.label && (
                  <span className="font-serif text-sm font-semibold text-[#FBF9F5] sm:text-base">
                    {activeLightboxItem.label}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + ALL_LIGHTBOX_ITEMS.length) %
                      ALL_LIGHTBOX_ITEMS.length,
                  )
                }
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0D2B24]/80 text-white shadow-lg transition hover:bg-[#155E4B] sm:-left-14"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="max-h-[82vh] w-auto max-w-full rounded-2xl border border-white/15 bg-white/5 object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % ALL_LIGHTBOX_ITEMS.length)
                }
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0D2B24]/80 text-white shadow-lg transition hover:bg-[#155E4B] sm:-right-14"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
