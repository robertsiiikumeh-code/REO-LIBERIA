import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Compass, Newspaper, Search, X } from 'lucide-react';
import { MEDIA_ITEMS, PROGRAMS } from '../data/organizationData';
import { STUDY_RESOURCES, UPCOMING_EVENTS } from '../data/featuresData';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: 'Page' | 'Program' | 'Media' | 'Resource' | 'Event';
  to: string;
}

const STATIC_PAGES: SearchEntry[] = [
  { id: 'pg-home', title: 'Home', subtitle: 'Overview, intro video, Liberia impact map & upcoming cohorts', category: 'Page', to: '/' },
  { id: 'pg-about', title: 'About Us', subtitle: 'Mission, Vision, Objectives & CEO Sam W. Wehye', category: 'Page', to: '/about' },
  { id: 'pg-leadership', title: 'Leadership', subtitle: 'Executive team portraits & organizational structure chart', category: 'Page', to: '/leadership' },
  { id: 'pg-program', title: 'Programs', subtitle: 'CRITISAP, M&E, YCLA, CEI, DRLL & CRGI', category: 'Page', to: '/program' },
  { id: 'pg-resources', title: 'Resources & Practice Quiz', subtitle: 'Downloadable WASSCE/CRITISAP study packs & interactive quiz', category: 'Page', to: '/resources' },
  { id: 'pg-media', title: 'Media & Gallery', subtitle: 'Field stories, photo archive lightbox & video highlights', category: 'Page', to: '/media' },
  { id: 'pg-support', title: 'Support & Donate', subtitle: 'Giveaway Charity sponsorship tiers & Mobile Money', category: 'Page', to: '/support' },
  { id: 'pg-register', title: 'Course & Cohort Registration Form', subtitle: 'Standard student application form tracked via robertsiiikumeh@gmail.com', category: 'Page', to: '/register' },
  { id: 'pg-verify', title: 'Verify Certificate', subtitle: 'Authenticate REO-LIBERIA CRITISAP, WASSCE & Educator certificates', category: 'Page', to: '/verify' },
  { id: 'pg-admin', title: 'Admin Operations Portal', subtitle: 'Protected applicant tracker, CSV export & site analytics', category: 'Page', to: '/admin' },
  { id: 'pg-contact', title: 'Contact & Inquiries', subtitle: 'Inquiries, school partnerships & direct contact lines', category: 'Page', to: '/contact' },
];

export default function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const allEntries = useMemo<SearchEntry[]>(() => {
    return [
      ...STATIC_PAGES,
      ...PROGRAMS.map((p) => ({
        id: `prog-${p.id}`,
        title: `${p.acronym} — ${p.title}`,
        subtitle: p.summary,
        category: 'Program' as const,
        to: `/program?selected=${p.id}`,
      })),
      ...MEDIA_ITEMS.map((m) => ({
        id: `media-${m.id}`,
        title: m.title,
        subtitle: `${m.category} • ${m.location}`,
        category: 'Media' as const,
        to: `/media?article=${m.id}`,
      })),
      ...STUDY_RESOURCES.map((r) => ({
        id: `res-${r.id}`,
        title: r.title,
        subtitle: `${r.category} • ${r.pages}`,
        category: 'Resource' as const,
        to: '/resources',
      })),
      ...UPCOMING_EVENTS.map((ev) => ({
        id: `ev-${ev.id}`,
        title: ev.title,
        subtitle: `${ev.displayDate} • ${ev.location}`,
        category: 'Event' as const,
        to: `/contact?tab=register&program=${ev.programId}`,
      })),
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 8);
    return allEntries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [allEntries, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const getIcon = (cat: SearchEntry['category']) => {
    switch (cat) {
      case 'Program':
        return <Compass className="h-4 w-4 text-[#155E4B]" />;
      case 'Media':
        return <Newspaper className="h-4 w-4 text-[#C86D2D]" />;
      case 'Resource':
        return <BookOpen className="h-4 w-4 text-[#155E4B]" />;
      case 'Event':
        return <Calendar className="h-4 w-4 text-[#C86D2D]" />;
      default:
        return <Search className="h-4 w-4 text-[#0D2B24]/60" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#081C17]/75 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search REO-LIBERIA website"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E5DDD0] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#155E4B]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, CRITISAP, WASSCE, events, study guides..."
            className="w-full bg-transparent text-sm text-[#0D2B24] placeholder:text-[#0D2B24]/45 focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-[#0D2B24]/60 hover:bg-[#F2EDE4] hover:text-[#0D2B24]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#0D2B24]/60">
              No matches found for &ldquo;{query}&rdquo;. Try searching for CRITISAP, WASSCE, M&amp;E, or Donate.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate(item.to);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition hover:bg-[#F2EDE4]"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 shrink-0">{getIcon(item.category)}</span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0D2B24]">{item.title}</p>
                        <p className="truncate text-xs text-[#0D2B24]/65">{item.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-md bg-[#E3F1EC] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#155E4B]">
                        {item.category}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#0D2B24]/45" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E5DDD0] bg-[#FBF9F5] px-5 py-2.5 text-[11px] text-[#0D2B24]/60">
          <span>Tip: Press Ctrl+K (or ⌘K) anytime to search</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
