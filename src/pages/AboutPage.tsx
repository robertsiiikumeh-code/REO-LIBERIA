import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  MapPin,
  Quote,
  Target,
} from 'lucide-react';
import { IMPACT_STATS, ORG_INFO } from '../data/organizationData';

const CORE_VALUES = [
  {
    title: 'Critical Inquiry Over Rote Recall',
    description:
      'We champion constructivist learning that trains Liberian students and educators to question assumptions, test evidence, and reason independently.',
    icon: Compass,
  },
  {
    title: 'Evidence & Accountability',
    description:
      'Every project is anchored by transparent Monitoring & Evaluation indicators, honest field audits, and direct feedback to the communities involved.',
    icon: Target,
  },
  {
    title: 'Inclusive National Reach',
    description:
      'From Paynesville and Monrovia classrooms to rural schools in Bong, Nimba, and Grand Bassa, opportunity should never depend on zip code or gender.',
    icon: HeartHandshake,
  },
  {
    title: 'Civic Integrity',
    description:
      'We model fiduciary discipline, youth safeguarding, and ethical governance across every partnership and donor commitment.',
    icon: Award,
  },
];

const MILESTONES = [
  {
    year: '2018',
    title: 'Founded in Paynesville, Liberia',
    detail:
      'Established by Liberian educators and development practitioners to bridge the gap between classroom theory and analytical readiness.',
  },
  {
    year: '2024',
    title: 'Launch of CRITISAP Cohort Model',
    detail:
      'Introduced the month-long Critical Thinking Students Advancement Program across 14 Montserrado secondary schools.',
  },
  {
    year: '2022',
    title: 'Dedicated Monitoring & Evaluation Practice',
    detail:
      'Formalized our independent M&E / MEAL unit to support local NGOs, school networks, and community resilience projects with digital field data.',
  },
  {
    year: '2026',
    title: '9-County Footprint & Expanded Learning Hub',
    detail:
      'Expanded to 4,800+ student fellows, 640+ trained educators, and 34 completed Monitoring & Evaluation assessments nationwide.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                About REO-LIBERIA
              </span>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
                History of REO-LIBERIA
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#0D2B24]/85 sm:text-lg">
                The Revealers Educating Organization (<strong>REO-LIBERIA</strong>) is a nonprofit,
                education-focused organization founded on January 5, 2024, by a few young educators
                and researchers. It is committed to transforming lives through education,
                mentorship, career guidance, critical thinking, educational support, and
                professional branding.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#0D2B24]/80">
                Through innovative physical and virtual programs, REO-LIBERIA has reached over 700
                individuals, including students, teachers, and other professionals, contributing to
                educational advancement and personal development.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#0D2B24]/80">
                We believe every individual has untapped potential worth discovering, nurturing, and
                developing through services shaping, impacts connecting, and legacies defining.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/program"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D2B24] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#155E4B]"
                >
                  Explore Our Programs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/leadership"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0D2B24]/20 bg-white px-5 py-3 text-sm font-semibold text-[#0D2B24] transition hover:bg-[#FBF9F5]"
                >
                  Meet Our Leadership
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-lg">
                <img
                  src="/images/community-impact.jpg"
                  alt="Liberian youth and educator collaborating at the REO-LIBERIA community learning hub"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-[#E5DDD0] bg-white p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#155E4B]">
                    <MapPin className="h-4 w-4 text-[#C86D2D]" />
                    {ORG_INFO.headquarters}
                  </div>
                  <p className="mt-1.5 text-sm text-[#0D2B24]/75">
                    Operating across urban, peri-urban, and rural learning corridors in 9 Liberian
                    counties.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Motto */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E5DDD0] bg-[#0D2B24] p-8 text-white shadow-xs">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E09F3E] text-[#0D2B24]">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-bold">Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-emerald-100/90">
                To become a household name and a leading force in making quality education
                accessible to all.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E5DDD0] bg-white p-8 shadow-xs">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#155E4B] text-white">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-bold text-[#0D2B24]">Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-[#0D2B24]/80">
                To unlock human potential by providing transformative educational opportunities,
                impactful programs, mentorship, and support that empower every learner to excel.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-[#E5DDD0] bg-[#F2EDE4]/70 px-8 py-7 text-center shadow-xs">
            <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C86D2D]/15 text-[#C86D2D]">
              <Quote className="h-5 w-5" />
            </div>
            <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C86D2D]">
              Motto
            </p>
            <p className="mt-2 font-serif text-2xl font-bold text-[#0D2B24] sm:text-3xl">
              &ldquo;Serving to Get Prepared for the Worst&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-[#E5DDD0] bg-[#F2EDE4]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
              Core Principles
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24]">
              What Guides Every Classroom &amp; Field Audit
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-[#E5DDD0] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F1EC] text-[#155E4B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#0D2B24]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0D2B24]/75">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline & Stats */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                Institutional Journey
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24]">
                Growing From One Paynesville Classroom to Nine Counties
              </h2>

              <div className="mt-8 space-y-6 border-l-2 border-[#155E4B]/25 pl-6">
                {MILESTONES.map((item) => (
                  <div key={item.year} className="relative">
                    <span className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#155E4B] bg-[#FBF9F5]" />
                    <span className="font-mono text-xs font-semibold text-[#C86D2D]">
                      {item.year}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold text-[#0D2B24]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#0D2B24]/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 shadow-xs">
                <h3 className="font-serif text-2xl font-bold text-[#0D2B24]">
                  Snapshot of Impact
                </h3>
                <p className="mt-2 text-sm text-[#0D2B24]/75">
                  Verified outputs tracked across REO-LIBERIA’s educational and M&amp;E portfolios.
                </p>
                <div className="mt-6 space-y-4">
                  {IMPACT_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between rounded-2xl bg-[#FBF9F5] px-4 py-3.5 border border-[#E5DDD0]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0D2B24]">{stat.label}</p>
                        <p className="text-xs text-[#0D2B24]/65">{stat.note}</p>
                      </div>
                      <span className="font-serif text-2xl font-bold text-[#155E4B]">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl bg-[#E3F1EC] p-4 text-sm text-[#0D2B24]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#155E4B]" />
                    <span>
                      Looking to review our program methodologies or collaborate on an upcoming
                      evaluation?
                    </span>
                  </div>
                  <Link
                    to="/contact"
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#155E4B] hover:underline"
                  >
                    Connect with our team
                    <ArrowRight className="h-4 w-4" />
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
