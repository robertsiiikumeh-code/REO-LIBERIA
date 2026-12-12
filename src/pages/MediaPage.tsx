import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Newspaper, Search, X } from 'lucide-react';
import { MEDIA_ITEMS, type MediaItem } from '../data/organizationData';

const MEDIA_CATEGORIES: Array<'All' | MediaItem['category']> = [
  'All',
  'Field Story',
  'M&E Brief',
  'Press Release',
  'Photo Dispatch',
];

const BASE = import.meta.env.BASE_URL;

const GALLERY_PHOTOS: Array<{
  src: string;
  caption: string;
  tag: string;
  imageClassName?: string;
}> = [
  {
    src: `${BASE}images/media/pic-1.jpeg`,
    caption: 'Students and youth participants gathered for a REO-LIBERIA educational seminar',
    tag: 'Youth Seminar',
  },
  {
    src: `${BASE}images/media/pic-2.jpeg`,
    caption: 'Partner school students participating in an interactive REO-LIBERIA learning session',
    tag: 'Student Outreach',
  },
  {
    src: `${BASE}images/media/pic-3.jpeg`,
    caption: 'REO-LIBERIA facilitators and students celebrating after a community program',
    tag: 'Community Event',
  },
  {
    src: `${BASE}images/media/pic-4.jpeg`,
    caption: 'REO-LIBERIA team members and facilitators at a Revealers Educating Organization showcase',
    tag: 'REO Team',
  },
  {
    src: `${BASE}images/media/pic-5.jpeg`,
    caption: 'Young scholars smiling during a REO-LIBERIA school mentorship visit',
    tag: 'School Outreach',
    imageClassName: 'object-cover object-top',
  },
  {
    src: `${BASE}images/media/pic-6.jpeg`,
    caption: 'Students holding composition notebooks distributed during a REO-LIBERIA outreach drive',
    tag: 'Learning Support',
    imageClassName: 'object-cover object-top',
  },
  {
    src: `${BASE}images/media/logo.jpeg`,
    caption: 'Official Emblem — Revealers Educating Organization (REO-LIBERIA), Est. 2024',
    tag: 'Official Brand',
    imageClassName: 'object-contain bg-white p-3',
  },
  {
    src: `${BASE}images/hero-critisap.jpg`,
    caption: 'CRITISAP Student Critical Thinking Seminar — Paynesville, Montserrado',
    tag: 'CRITISAP',
  },
  {
    src: `${BASE}images/monitoring-evaluation.jpg`,
    caption: 'Field M&E Consultation with School Principals — Bong & Margibi Corridor',
    tag: 'Monitoring & Evaluation',
  },
  {
    src: `${BASE}images/community-impact.jpg`,
    caption: 'Youth Digital & Applied Research Lab — Monrovia Learning Hub',
    tag: 'Digital Literacy',
  },
  {
    src: `${BASE}images/leadership-team.jpg`,
    caption: 'Quarterly Strategic Planning & Governance Review — Monrovia HQ',
    tag: 'Leadership',
  },
];

export default function MediaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<'All' | MediaItem['category']>('All');
  const [search, setSearch] = useState('');

  const articleParam = searchParams.get('article');
  const activeArticle = useMemo(
    () => MEDIA_ITEMS.find((item) => item.id === articleParam) ?? null,
    [articleParam]
  );

  const filteredMedia = useMemo(() => {
    return MEDIA_ITEMS.filter((item) => {
      const matchCategory = category === 'All' || item.category === category;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.programTag.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [category, search]);

  const openArticle = (id: string) => setSearchParams({ article: id });
  const closeArticle = () => setSearchParams({});

  useEffect(() => {
    if (articleParam && !MEDIA_ITEMS.some((item) => item.id === articleParam)) {
      setSearchParams({}, { replace: true });
    }
  }, [articleParam, setSearchParams]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchParams({});
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, setSearchParams]);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#155E4B]/20 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#155E4B]">
              <Newspaper className="h-3.5 w-3.5 text-[#C86D2D]" />
              Media, Briefs &amp; Field Dispatches
            </div>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
              Stories &amp; Evidence from Across Liberia
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0D2B24]/80 sm:text-lg">
              Follow CRITISAP student showcases, Monitoring &amp; Evaluation synthesis briefs, press
              announcements, and photo dispatches from our county field teams.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Stories */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              {MEDIA_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    category === cat
                      ? 'bg-[#0D2B24] text-white'
                      : 'border border-[#E5DDD0] bg-white text-[#0D2B24]/80 hover:bg-[#F2EDE4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D2B24]/50" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search briefs, CRITISAP..."
                aria-label="Search media articles"
                className="w-full rounded-xl border border-[#E5DDD0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0D2B24] placeholder:text-[#0D2B24]/45 focus:border-[#155E4B] focus:outline-none"
              />
            </div>
          </div>

          {filteredMedia.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-[#D1C6B4] bg-white p-12 text-center">
              <p className="font-serif text-xl font-bold text-[#0D2B24]">No dispatches found</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearch('');
                }}
                className="mt-4 rounded-xl bg-[#155E4B] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Show All Media
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {filteredMedia.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-xs transition hover:shadow-md"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#F2EDE4]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#0D2B24]/90 px-3 py-1 text-xs font-semibold text-white">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#0D2B24]/65">
                      <span className="rounded-md bg-[#E3F1EC] px-2.5 py-1 font-semibold text-[#155E4B]">
                        {item.programTag}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.date}
                      </span>
                      <span>• {item.readTime}</span>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#0D2B24]">
                      {item.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#0D2B24]/75">
                      {item.excerpt}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E5DDD0] pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#0D2B24]/70">
                        <MapPin className="h-3.5 w-3.5 text-[#C86D2D]" />
                        {item.location}
                      </span>
                      <button
                        type="button"
                        onClick={() => openArticle(item.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155E4B] hover:text-[#C86D2D]"
                      >
                        Read full story
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Field Photo Gallery */}
      <section className="border-t border-[#E5DDD0] bg-[#F2EDE4]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                Field Archive
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24]">
                Snapshots from Classrooms &amp; Counties
              </h2>
            </div>
            <Link
              to="/contact"
              className="text-sm font-semibold text-[#155E4B] hover:underline"
            >
              Press &amp; media inquiries →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.caption}
                className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className={`aspect-[4/3] w-full ${photo.imageClassName ?? 'object-cover'}`}
                />
                <figcaption className="p-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C86D2D]">
                    {photo.tag}
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#0D2B24]/80">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2B24]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={closeArticle}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E5DDD0] bg-[#FBF9F5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
              <button
                type="button"
                onClick={closeArticle}
                aria-label="Close article"
                className="absolute right-4 top-4 rounded-full bg-[#0D2B24]/85 p-2 text-white transition hover:bg-[#0D2B24]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-md bg-[#E3F1EC] px-2.5 py-1 font-semibold text-[#155E4B]">
                  {activeArticle.category}
                </span>
                <span className="font-mono text-[#0D2B24]/60">{activeArticle.date}</span>
                <span className="text-[#0D2B24]/60">• {activeArticle.location}</span>
              </div>

              <h2
                id="article-modal-title"
                className="mt-3 font-serif text-2xl font-bold text-[#0D2B24] sm:text-3xl"
              >
                {activeArticle.title}
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#0D2B24]/85">
                {activeArticle.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DDD0] pt-5">
                <Link
                  to="/program"
                  onClick={closeArticle}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155E4B] hover:underline"
                >
                  Explore related program
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={closeArticle}
                  className="rounded-xl bg-[#0D2B24] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Close Dispatch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
