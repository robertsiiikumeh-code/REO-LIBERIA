import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, MapPin, ShieldCheck, Users } from 'lucide-react';
import { LEADERSHIP_TEAM, type LeaderProfile } from '../data/organizationData';

const DEPARTMENTS: Array<'All' | LeaderProfile['department']> = [
  'All',
  'Executive Leadership',
  'Programs & M&E',
  'Advisory Board',
];

export default function LeadershipPage() {
  const [activeDept, setActiveDept] = useState<'All' | LeaderProfile['department']>('All');

  const filteredLeaders =
    activeDept === 'All'
      ? LEADERSHIP_TEAM
      : LEADERSHIP_TEAM.filter((leader) => leader.department === activeDept);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                Stewardship &amp; Governance
              </span>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
                Experienced Liberian Educators, Evaluators &amp; Civic Stewards
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#0D2B24]/80">
                RIO Liberia is led by practitioners who combine deep Liberian classroom roots with
                rigorous Monitoring &amp; Evaluation standards, transparent financial governance, and
                county-wide community trust.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0D2B24]/20 bg-white px-5 py-3 text-sm font-semibold text-[#0D2B24] transition hover:bg-[#FBF9F5]"
                >
                  Our Mission &amp; Story
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D2B24]"
                >
                  Request Leadership Briefing
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-lg">
                <img
                  src="/images/leadership-team.jpg"
                  alt="RIO Liberia executive and program leadership collaborating in Monrovia"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Directory */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#0D2B24] sm:text-3xl">
                Executive, Program &amp; Advisory Directory
              </h2>
              <p className="mt-1 text-sm text-[#0D2B24]/70">
                Filter by leadership unit to view roles, county bases, and academic focus areas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Department Filter">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveDept(dept)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    activeDept === dept
                      ? 'bg-[#0D2B24] text-white shadow-xs'
                      : 'border border-[#E5DDD0] bg-white text-[#0D2B24]/80 hover:bg-[#F2EDE4]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredLeaders.map((leader) => (
              <article
                key={leader.id}
                className="flex flex-col rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-serif text-lg font-bold ${leader.accentColor}`}
                    >
                      {leader.initials}
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C86D2D]">
                        {leader.department}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-[#0D2B24]">
                        {leader.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm font-semibold text-[#155E4B]">{leader.role}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#0D2B24]/75">
                  {leader.bio}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {leader.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg bg-[#F2EDE4] px-2.5 py-1 text-xs font-medium text-[#0D2B24]"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="mt-5 space-y-1.5 border-t border-[#E5DDD0] pt-4 text-xs text-[#0D2B24]/70">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#155E4B]" />
                    <span>{leader.education}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#C86D2D]" />
                      {leader.location}
                    </span>
                    <span className="font-mono text-[11px]">{leader.tenure}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Governance Commitments */}
      <section className="border-t border-[#E5DDD0] bg-[#0D2B24] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <ShieldCheck className="h-6 w-6 text-[#E09F3E]" />
              <h3 className="mt-4 font-serif text-xl font-bold">Youth Safeguarding</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                Mandatory safeguarding training and vetted mentor ratios across all CRITISAP
                camps, school visits, and regional tournaments.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <Users className="h-6 w-6 text-[#E09F3E]" />
              <h3 className="mt-4 font-serif text-xl font-bold">Independent Oversight</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                Quarterly board reviews evaluate programmatic outcomes, county equity metrics, and
                annual financial audit compliance.
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6">
              <div>
                <h3 className="font-serif text-xl font-bold">See Our Leaders in Action</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                  Explore how our leadership teams execute CRITISAP, M&amp;E audits, and educator
                  training across nine Liberian counties.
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
    </div>
  );
}
