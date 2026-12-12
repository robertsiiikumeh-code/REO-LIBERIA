import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Eye,
  Gift,
  Lightbulb,
  Quote,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';

const OBJECTIVES = [
  'Promote accessible education',
  'Empower learners through career mentorship and guidance',
  'Develop critical thinking skills',
  'Provide educational support to underprivileged learners',
  'Promote professional image and branding',
];

const PROGRAMS_LIST = [
  {
    number: '01',
    title: 'WASSCE/WAEC Tutorial Program',
    description:
      'Provides academic support to national examination candidates by reviewing examination-related contents, strengthening subject knowledge, and preparing them for successful performance in the WASSCE/WAEC examinations.',
    icon: BookOpen,
  },
  {
    number: '02',
    title: 'Critical Thinking Students Advancement Program (CRITISAP)',
    description:
      "Develops students' critical thinking, problem-solving, decision-making, and creative reasoning abilities to help them think independently and outside the box.",
    icon: Lightbulb,
  },
  {
    number: '03',
    title: 'Career Expertise Motivation Program (CEMP)',
    description:
      'Guides and motivates learners and individuals in identifying, exploring, and pursuing suitable career paths through mentorship and career development activities.',
    icon: Briefcase,
  },
  {
    number: '04',
    title: 'Giveaway Charity Program',
    description:
      'Supports underprivileged students by providing essential educational materials to promote access to learning and improve their educational experiences.',
    icon: Gift,
  },
  {
    number: '05',
    title: 'Mitigating Professional Pandemics (MPP) through Professional Image and Branding (PIB)',
    description:
      'An online professional development platform designed to help individuals build, enhance, and promote positive professional images, identities, and personal brands.',
    icon: Sparkles,
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Page Hero / Organization Overview */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                About Us
              </span>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
                The Revealers Educating Organization (REO-LIBERIA)
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#0D2B24]/85 sm:text-lg">
                The Revealers Educating Organization (<strong>REO-LIBERIA</strong>) is a nonprofit,
                education-focused organization founded on January 5, 2024, by few young educators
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
                <div className="relative">
                  <img
                    src={`${import.meta.env.BASE_URL}images/ceo-sam-wehye.jpg`}
                    alt="CEO Sam W. Wehye — REO-LIBERIA"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D2B24]/90 via-[#0D2B24]/50 to-transparent px-5 pb-4 pt-10">
                    <p className="font-serif text-lg font-bold tracking-tight text-white">
                      CEO Sam W. Wehye
                    </p>
                  </div>
                </div>
                <div className="border-t border-[#E5DDD0] bg-white p-5">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#155E4B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#C86D2D]" />
                      Founded January 5, 2024
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-[#C86D2D]" />
                      700+ Individuals Reached
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#0D2B24]/75">
                    Reaching students, teachers, and other professionals through physical and
                    virtual programs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & About REO-LIBERIA Statement */}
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

          <div className="mt-6 rounded-3xl border border-[#E5DDD0] bg-[#F2EDE4]/70 px-8 py-8 text-center shadow-xs">
            <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C86D2D]/15 text-[#C86D2D]">
              <Quote className="h-5 w-5" />
            </div>
            <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C86D2D]">
              About REO-LIBERIA
            </p>
            <p className="mx-auto mt-3 max-w-3xl font-serif text-xl font-bold leading-relaxed text-[#0D2B24] sm:text-2xl">
              &ldquo;We take you from the space of abstract to the space of concrete, help ice your
              prove then, excel potential to improve, and create the corridor for refinery
              legacy.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="border-y border-[#E5DDD0] bg-[#F2EDE4]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
              Our Purpose
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24]">Objectives</h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {OBJECTIVES.map((objective, index) => (
              <div
                key={objective}
                className="flex flex-col rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F1EC] font-mono text-sm font-bold text-[#155E4B]">
                  0{index + 1}
                </div>
                <p className="mt-4 font-serif text-base font-bold leading-snug text-[#0D2B24]">
                  {objective}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                Core Initiatives
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24]">Our Programs</h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155E4B] hover:underline"
            >
              <Award className="h-4 w-4 text-[#C86D2D]" />
              Connect with REO-LIBERIA
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS_LIST.map((program) => {
              const Icon = program.icon;
              return (
                <div
                  key={program.number}
                  className="flex flex-col rounded-3xl border border-[#E5DDD0] bg-white p-7 shadow-xs transition hover:border-[#155E4B]/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E3F1EC] text-[#155E4B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#C86D2D]">
                      Program {program.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-bold leading-snug text-[#0D2B24]">
                    {program.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#0D2B24]/80">
                    {program.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
