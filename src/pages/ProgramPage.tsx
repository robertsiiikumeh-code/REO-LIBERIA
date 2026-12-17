import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import { PROGRAMS, type ProgramItem } from '../data/organizationData';

const CATEGORIES: Array<'All' | ProgramItem['category']> = [
  'All',
  'Education & Youth',
  'Career & Professional',
  'Community & Charity',
];

export default function ProgramPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProgramItem['category']>('All');
  const [query, setQuery] = useState('');

  const selectedParam = searchParams.get('selected');

  const selectedProgram = useMemo(() => {
    return PROGRAMS.find((p) => p.id === selectedParam) ?? PROGRAMS[0];
  }, [selectedParam]);

  useEffect(() => {
    if (selectedParam && !PROGRAMS.some((p) => p.id === selectedParam)) {
      setSearchParams({}, { replace: true });
    }
  }, [selectedParam, setSearchParams]);

  const filteredPrograms = useMemo(() => {
    return PROGRAMS.filter((program) => {
      const matchesCategory = categoryFilter === 'All' || program.category === categoryFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        program.title.toLowerCase().includes(q) ||
        program.acronym.toLowerCase().includes(q) ||
        program.summary.toLowerCase().includes(q) ||
        program.counties.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [categoryFilter, query]);

  const handleSelectProgram = (programId: string) => {
    setSearchParams({ selected: programId });
    const inspector = document.getElementById('program-spotlight');
    if (inspector) {
      inspector.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/70 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#155E4B]/20 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#155E4B]">
              <Layers className="h-3.5 w-3.5 text-[#C86D2D]" />
              REO-LIBERIA Program Portfolio
            </div>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
              Programs Transforming Classrooms, Data Systems &amp; Communities
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0D2B24]/80 sm:text-lg">
              Explore our active initiatives across Liberia—including our{' '}
              <strong>WASSCE/WAEC Tutorial Program</strong>,{' '}
              <strong>Critical Thinking Students Advancement Program (CRITISAP)</strong>,{' '}
              <strong>Career Expertise Motivation Program (CEMP)</strong>,{' '}
              <strong>Giveaway Charity Program</strong>, and{' '}
              <strong>Mitigating Professional Pandemics (MPP) through Professional Image and Branding (PIB)</strong>.
            </p>
          </div>

          {/* Quick Jump Pills for Flagship Programs */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/60">
              Quick Jump:
            </span>
            {PROGRAMS.map((prog) => {
              const isSelected = selectedProgram.id === prog.id;
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => handleSelectProgram(prog.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-[#155E4B] text-white shadow-xs'
                      : 'border border-[#E5DDD0] bg-white text-[#0D2B24] hover:border-[#155E4B]/40 hover:bg-[#E3F1EC]/50'
                  }`}
                >
                  {prog.acronym}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter + All Programs Grid */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Program Category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    categoryFilter === cat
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
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search WASSCE, CRITISAP, CEMP, PIB..."
                aria-label="Search programs"
                className="w-full rounded-xl border border-[#E5DDD0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0D2B24] placeholder:text-[#0D2B24]/45 focus:border-[#155E4B] focus:outline-none"
              />
            </div>
          </div>

          {filteredPrograms.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-[#D1C6B4] bg-white p-12 text-center">
              <p className="font-serif text-xl font-bold text-[#0D2B24]">
                No programs matched “{query}”
              </p>
              <p className="mt-2 text-sm text-[#0D2B24]/70">
                Try clearing your search or switching back to All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategoryFilter('All');
                }}
                className="mt-4 rounded-xl bg-[#155E4B] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPrograms.map((program) => {
                const isSelected = selectedProgram.id === program.id;
                return (
                  <article
                    key={program.id}
                    className={`flex flex-col overflow-hidden rounded-3xl border bg-white transition ${
                      isSelected
                        ? 'border-[#155E4B] ring-2 ring-[#155E4B]/20 shadow-lg'
                        : 'border-[#E5DDD0] hover:-translate-y-0.5 hover:shadow-md'
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F2EDE4]">
                      <img
                        src={program.programPageImage ?? program.image}
                        alt={program.programPageImageAlt ?? program.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#0D2B24]/90 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                          {program.acronym}
                        </span>
                        {program.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#C86D2D] px-2.5 py-1 text-[11px] font-semibold text-white">
                            <Sparkles className="h-3 w-3" />
                            Flagship
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#155E4B]">{program.category}</span>
                        <span className="font-mono text-[11px] text-[#0D2B24]/60">
                          {program.status}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-xl font-bold leading-snug text-[#0D2B24]">
                        {program.title}
                      </h2>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#0D2B24]/75">
                        {program.summary}
                      </p>

                      <div className="mt-4 space-y-1.5 border-t border-[#E5DDD0] pt-4 text-xs text-[#0D2B24]/70">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C86D2D]" />
                          <span>{program.counties}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-3.5 w-3.5 shrink-0 text-[#155E4B]" />
                          <span>{program.beneficiaries}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectProgram(program.id)}
                        className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                          isSelected
                            ? 'bg-[#155E4B] text-white'
                            : 'border border-[#155E4B]/25 bg-[#F2F8F5] text-[#155E4B] hover:bg-[#155E4B] hover:text-white'
                        }`}
                      >
                        {isSelected ? 'Viewing Details Below' : 'Inspect Full Curriculum & Outcomes'}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Deep-Dive Spotlight Inspector */}
      <section
        id="program-spotlight"
        className="scroll-mt-24 border-t border-[#E5DDD0] bg-[#F2EDE4]/70 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-sm sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#0D2B24] px-3.5 py-1 font-mono text-xs font-semibold text-white">
                    {selectedProgram.acronym}
                  </span>
                  <span className="rounded-full bg-[#E3F1EC] px-3 py-1 text-xs font-semibold text-[#155E4B]">
                    {selectedProgram.category}
                  </span>
                  <span className="rounded-full bg-[#FBF0DA] px-3 py-1 text-xs font-semibold text-[#B85C20]">
                    {selectedProgram.status}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
                  {selectedProgram.title}
                </h2>
                <p className="mt-2 text-base font-medium text-[#155E4B]">
                  {selectedProgram.subtitle}
                </p>
                <p className="mt-5 text-base leading-relaxed text-[#0D2B24]/80">
                  {selectedProgram.overview}
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C86D2D]">
                      Core Objectives
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProgram.objectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2.5 text-sm text-[#0D2B24]/80">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#155E4B]" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#155E4B]">
                      Delivery Methodology
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProgram.methodology.map((step, index) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 text-sm text-[#0D2B24]/80"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F2EDE4] font-mono text-[11px] font-bold text-[#0D2B24]">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E5DDD0]">
                  <img
                    src={selectedProgram.programPageImage ?? selectedProgram.image}
                    alt={selectedProgram.programPageImageAlt ?? selectedProgram.imageAlt}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div className="rounded-2xl border border-[#E5DDD0] bg-[#FBF9F5] p-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2B24]/60">
                    Measured Program Outcomes
                  </h3>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {selectedProgram.outcomes.map((outcome) => (
                      <div
                        key={outcome.label}
                        className="rounded-xl border border-[#E5DDD0] bg-white p-3 text-center"
                      >
                        <p className="font-serif text-xl font-bold text-[#155E4B] sm:text-2xl">
                          {outcome.value}
                        </p>
                        <p className="mt-1 text-[11px] leading-tight text-[#0D2B24]/70">
                          {outcome.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 space-y-2 border-t border-[#E5DDD0] pt-4 text-xs text-[#0D2B24]/75">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#C86D2D]" />
                      <span>
                        <strong>Cadence:</strong> {selectedProgram.cadence}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#155E4B]" />
                      <span>
                        <strong>Reach:</strong> {selectedProgram.counties}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/contact?program=${selectedProgram.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0D2B24] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#155E4B]"
                  >
                    Partner or Enroll in {selectedProgram.acronym}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/media"
                    className="inline-flex items-center justify-center rounded-xl border border-[#E5DDD0] bg-white px-4 py-3 text-sm font-semibold text-[#0D2B24] hover:bg-[#F2EDE4]"
                  >
                    Field Stories
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
