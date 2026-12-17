import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Film,
  MapPin,
  Newspaper,
  Play,
  Search,
  Share2,
  X,
} from 'lucide-react';
import { MEDIA_ITEMS, type MediaItem } from '../data/organizationData';
import { VIDEO_HIGHLIGHTS, type VideoHighlight } from '../data/featuresData';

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
      src: `${BASE}images/media/reo-certificate-awards.jpg`,
      caption: 'Student scholars proudly displaying their official REO-LIBERIA Certificates of Participation and school bags',
      tag: 'CRITISAP Awards',
      imageClassName: 'object-cover object-top',
    },
    {
      src: `${BASE}images/media/reo-classroom-facilitation.jpg`,
      caption: 'REO-LIBERIA facilitator leading an interactive classroom instruction session with secondary school students',
      tag: 'Classroom Outreach',
    },
    {
      src: `${BASE}images/media/reo-classroom-assessment.jpg`,
      caption: 'Secondary students focused on written diagnostic exercises and critical thinking worksheets in class',
      tag: 'Student Assessment',
    },
    {
      src: `${BASE}images/media/reo-cemp-handshake.jpg`,
      caption: 'REO-LIBERIA leadership and guest facilitator greeting at the Career Expertise Motivation Program (CEMP) showcase',
      tag: 'CEMP Leadership',
      imageClassName: 'object-cover object-top',
    },
    {
      src: `${BASE}images/media/reo-cemp-team-group.jpg`,
      caption: 'REO-LIBERIA facilitators, coordinators, and youth participants gathered at Career Expertise 2.0',
      tag: 'Career Expertise 2.0',
      imageClassName: 'object-cover object-top',
    },
    {
      src: `${BASE}images/media/reo-seminar-hall.jpg`,
      caption: 'Partner school students participating in an interactive REO-LIBERIA educational seminar',
      tag: 'Student Outreach',
    },
    {
      src: `${BASE}images/media/pic-1.jpeg`,
      caption: 'Students and youth participants gathered for a REO-LIBERIA educational seminar',
      tag: 'Youth Seminar',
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
      imageClassName: 'object-cover object-top',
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
  ];

export default function MediaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<'All' | MediaItem['category']>('All');
  const [search, setSearch] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoHighlight | null>(null);
  const [copiedPhoto, setCopiedPhoto] = useState(false);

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
    if (!activeArticle && lightboxIndex === null && !activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) setLightboxIndex(null);
        else if (activeVideo) setActiveVideo(null);
        else setSearchParams({});
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, lightboxIndex, activeVideo, setSearchParams]);

  const handleSharePhoto = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedPhoto(true);
      window.setTimeout(() => setCopiedPhoto(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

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
              Follow REO-LIBERIA participants and activities accross Liberia. Pictorial shown for our activities.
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
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${category === cat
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
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full ${item.imageClassName ?? 'object-cover'}`}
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
            {GALLERY_PHOTOS.map((photo, index) => (
              <figure
                key={photo.caption}
                className="group overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-xs transition hover:border-[#155E4B]/40 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B]"
                  aria-label={`View full photo: ${photo.caption}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    decoding="async"
                    className={`aspect-[4/3] w-full transition duration-300 group-hover:scale-[1.03] ${photo.imageClassName ?? 'object-cover'
                      }`}
                  />
                  <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D2B24]/80 text-white opacity-0 backdrop-blur-xs transition group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </button>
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

      {/* Event Video Highlights & Reels */}
      <section className="border-t border-[#E5DDD0] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
                <Film className="h-3.5 w-3.5 text-[#C86D2D]" />
                Event Reels &amp; Highlights
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24]">
                Watch REO-LIBERIA in Action
              </h2>
            </div>
            <a
              href="https://www.facebook.com/search/top?q=Revealers%20Educating%20Organization"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155E4B] hover:underline"
            >
              Follow our Facebook Reels
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {VIDEO_HIGHLIGHTS.map((video) => (
              <article
                key={video.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5DDD0] bg-[#FBF9F5] shadow-xs transition hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D2B24] text-left"
                  aria-label={`Preview highlight: ${video.title}`}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0D2B24]/30 transition group-hover:bg-[#0D2B24]/20">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C86D2D] text-white shadow-lg transition group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 rounded-md bg-[#0D2B24]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                    {video.duration}
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-md bg-[#E3F1EC] px-2.5 py-1 font-semibold text-[#155E4B]">
                      {video.category}
                    </span>
                    <span className="font-mono text-[#0D2B24]/60">{video.date}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-[#0D2B24]">
                    {video.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#0D2B24]/75">
                    {video.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Photo Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C17]/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_PHOTOS[lightboxIndex].caption}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs text-emerald-100">
                  {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
                <span className="rounded-full bg-[#C86D2D]/90 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                  {GALLERY_PHOTOS[lightboxIndex].tag}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSharePhoto}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {copiedPhoto ? 'Link Copied!' : 'Share'}
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0D2B24]/80 text-white shadow-lg transition hover:bg-[#155E4B] sm:-left-14"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={GALLERY_PHOTOS[lightboxIndex].src}
                alt={GALLERY_PHOTOS[lightboxIndex].caption}
                className="max-h-[75vh] w-auto max-w-full rounded-2xl border border-white/15 bg-white object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)}
                aria-label="Next photo"
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0D2B24]/80 text-white shadow-lg transition hover:bg-[#155E4B] sm:-right-14"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 max-w-2xl text-center text-sm text-emerald-100/90">
              {GALLERY_PHOTOS[lightboxIndex].caption}
            </p>
          </div>
        </div>
      )}

      {/* Video Highlight Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C17]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D2B24] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-black">
              <img
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                className="h-full w-full object-cover opacity-85"
              />
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video highlight"
                className="absolute right-4 top-4 rounded-full bg-[#0D2B24]/90 p-2 text-white hover:bg-[#155E4B]"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="absolute bottom-4 left-4 rounded-full bg-[#C86D2D] px-3 py-1 font-mono text-xs font-semibold">
                {activeVideo.category} • {activeVideo.duration}
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-serif text-2xl font-bold">{activeVideo.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                {activeVideo.summary}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <a
                  href={activeVideo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C86D2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b85c20]"
                >
                  Watch Full Reel on Facebook
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  to="/contact?tab=register"
                  onClick={() => setActiveVideo(null)}
                  className="text-sm font-semibold text-[#E09F3E] hover:underline"
                >
                  Join our next event →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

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
                className={`aspect-[16/9] w-full ${activeArticle.imageClassName ?? 'object-cover'}`}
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
