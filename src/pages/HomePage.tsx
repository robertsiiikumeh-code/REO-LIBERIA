import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { IMPACT_STATS, MEDIA_ITEMS, PROGRAMS } from '../data/organizationData';
import IntroVideoPlayer from '../components/IntroVideoPlayer';
import LiberiaImpactMap from '../components/LiberiaImpactMap';
import EventsSection from '../components/EventsSection';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import CohortAlertsSection from '../components/CohortAlertsSection';
import { ANDROID_APK_DOWNLOAD_URL } from '../components/InstallAppBanner';

export default function HomePage() {
  const flagshipPrograms = PROGRAMS;
  const latestMedia = MEDIA_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5DDD0] bg-[#FBF9F5] bg-editorial-grid">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#155E4B]/20 bg-[#E3F1EC] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#155E4B]">
                <Sparkles className="h-3.5 w-3.5 text-[#C86D2D]" />
                Monrovia &amp; 9 Counties Across Liberia
              </div>

              <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.1] text-[#0D2B24] sm:text-5xl lg:text-[3.4rem]">
                Cultivating Start Doing{' '}
                <span className="text-[#155E4B]">and Mitigating</span> Stop Dreaming
              </h1>

              {/* Organization Motto Callout */}
              <div className="mt-5 max-w-xl rounded-2xl border border-[#C86D2D]/30 bg-gradient-to-r from-[#0D2B24] to-[#155E4B] px-5 py-4 text-white shadow-md">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F4B97A]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4B97A]">
                      Our Motto
                    </p>
                    <p className="mt-1 font-serif text-lg font-bold italic leading-snug tracking-wide text-white sm:text-xl">
                      &ldquo;Servicing To Get Prepared For The Worst&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 max-w-xl space-y-3 text-base leading-relaxed text-[#0D2B24]/75 sm:text-lg">
                <p>
                  REO-LIBERIA is the mitochondrion of life&apos;s discoveries, where impacts
                  connect, services shape, and legacies define.
                </p>
                <p>
                  We offer valuable programs anchored in consistent values, transforming
                  professions and empowering individuals to move from STOP DREAMING to START DOING.
                </p>
                <p>
                  At REO-LIBERIA, we believe that credentials may open doors, but potential,
                  competence, and consistent performance keep you in the room.
                </p>
                <p>
                  We don&apos;t just inspire dreams; we nurture potential, build capacity, shape
                  professional identities, and create opportunities for meaningful impact.
                </p>
                <p>Welcome to the Hub of Legacy on the Continent!</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/program"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D2B24] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#155E4B]"
                >
                  Explore Our Programs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/program?selected=critisap"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C86D2D]/40 bg-white px-5 py-3.5 text-sm font-semibold text-[#C86D2D] transition hover:bg-[#FBF0DA]"
                >
                  Discover CRITISAP
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={ANDROID_APK_DOWNLOAD_URL}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#155E4B]/30 bg-[#E3F1EC] px-5 py-3.5 text-sm font-semibold text-[#155E4B] transition hover:bg-[#155E4B] hover:text-white"
                >
                  <Smartphone className="h-4 w-4" />
                  Download Android App
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5DDD0] pt-7">
                <div>
                  <p className="font-serif text-2xl font-bold text-[#0D2B24] sm:text-3xl">4,800+</p>
                  <p className="mt-1 text-xs font-medium text-[#0D2B24]/70">
                    CRITISAP Student Fellows
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#155E4B] sm:text-3xl">34</p>
                  <p className="mt-1 text-xs font-medium text-[#0D2B24]/70">
                    M&amp;E Impact Audits
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#C86D2D] sm:text-3xl">9</p>
                  <p className="mt-1 text-xs font-medium text-[#0D2B24]/70">
                    Liberian Counties Served
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-xl">
                  <img
                    src={`${import.meta.env.BASE_URL}images/home-critisap-hero.jpg`}
                    alt="REO-LIBERIA educators and students gathered for a CRITISAP inter-school program session"
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[16/11] w-full object-cover object-center"
                  />
                </div>

                {/* Floating Field Note Card */}
                <div className="mt-4 rounded-2xl border border-[#E5DDD0] bg-white p-4 shadow-lg sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C86D2D]">
                      Flagship Cohort • Active
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <p className="mt-1.5 font-serif text-base font-semibold text-[#0D2B24]">
                    CRITISAP Inter-School Advancement
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#0D2B24]/70">
                    48 partner schools building analytical debate, constructivism, and research
                    skills.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction to REO-LIBERIA & Interactive Video Presentation */}
      <section className="border-b border-[#E5DDD0] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                Introduction to REO-LIBERIA
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
                Transforming Lives Through Education, Mentorship &amp; Critical Thinking
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#0D2B24]/80">
                Founded on January 5, 2024, by few young educators and researchers, The Revealers
                Educating Organization (<strong>REO-LIBERIA</strong>) has reached over 700
                students, teachers, and professionals through physical and virtual programs. Watch
                our interactive narrated introduction below.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#0D2B24]/20 bg-[#FBF9F5] px-5 py-3 text-sm font-semibold text-[#0D2B24] transition hover:border-[#155E4B] hover:bg-[#E3F1EC]"
            >
              Read Full Story
              <ArrowRight className="h-4 w-4 text-[#155E4B]" />
            </Link>
          </div>

          <div className="mt-10">
            <IntroVideoPlayer />
          </div>
        </div>
      </section>

      {/* Strategic Pillars Strip */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E3F1EC] text-[#155E4B]">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-bold text-[#0D2B24]">
                Constructivist Education
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0D2B24]/75">
                Through CRITISAP and our Educator Institute, learners actively test ideas, debate
                evidence, and co-create real civic solutions.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBF0DA] text-[#C86D2D]">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-bold text-[#0D2B24]">
                Monitoring &amp; Evaluation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0D2B24]/75">
                Independent baseline surveys, digital ODK field audits, and participatory
                scorecards that keep programs accountable to communities.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D2B24]/10 text-[#0D2B24]">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-bold text-[#0D2B24]">
                Ethical Youth Leadership
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0D2B24]/75">
                Preparing emerging Liberian changemakers with public accountability, digital
                literacy, and community stewardship skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Showcase */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                Program Portfolio
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
                Programs Built for Measurable Transformation
              </h2>
            </div>
            <Link
              to="/program"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155E4B] hover:text-[#0D2B24]"
            >
              View all {PROGRAMS.length} programs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {flagshipPrograms.map((program) => (
              <article
                key={program.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F2EDE4]">
                  <img
                    src={program.image}
                    alt={program.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full bg-[#0D2B24]/90 px-3 py-1 font-mono text-xs font-semibold text-white">
                      {program.acronym}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-[#155E4B]">
                      {program.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-serif text-2xl font-bold text-[#0D2B24]">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#0D2B24]/75">
                    {program.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#E5DDD0] pt-4 text-xs text-[#0D2B24]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#C86D2D]" />
                      {program.counties}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#155E4B]" />
                      {program.beneficiaries}
                    </span>
                  </div>

                  <div className="mt-5">
                    <Link
                      to={`/program?selected=${program.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#155E4B] transition group-hover:text-[#C86D2D]"
                    >
                      Explore program details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats Band */}
      <section className="bg-[#0D2B24] bg-dark-grid py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F3E]">
                Verified Field Footprint
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
                Accountable to Every Student &amp; County We Serve
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-emerald-100/80">
                Every REO-LIBERIA initiative pairs grassroots implementation with transparent
                Monitoring &amp; Evaluation metrics—ensuring communities see real academic,
                civic, and institutional gains.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0D2B24] transition hover:bg-[#FBF0DA]"
                >
                  About Our Mission
                </Link>
                <Link
                  to="/leadership"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Meet Leadership
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {IMPACT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <p className="font-serif text-3xl font-bold text-[#E09F3E] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-base font-semibold text-white">{stat.label}</p>
                  <p className="mt-1 text-xs text-emerald-100/70">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>

          <LiberiaImpactMap />
        </div>
      </section>

      <EventsSection />

      <TestimonialsCarousel />

      {/* Latest Media & Dispatches */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
                Media &amp; Field Reports
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
                Stories, Briefs &amp; Dispatches from the Field
              </h2>
            </div>
            <Link
              to="/media"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155E4B] hover:text-[#0D2B24]"
            >
              Visit Media Center
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestMedia.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white transition hover:shadow-md"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`aspect-[16/10] w-full ${item.imageClassName ?? 'object-cover'}`}
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-md bg-[#E3F1EC] px-2.5 py-1 font-semibold text-[#155E4B]">
                      {item.category}
                    </span>
                    <span className="font-mono text-[#0D2B24]/60">{item.date}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-[#0D2B24]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#0D2B24]/75">
                    {item.excerpt}
                  </p>
                  <Link
                    to={`/media?article=${item.id}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86D2D] hover:underline"
                  >
                    Read dispatch
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CohortAlertsSection />

      {/* Partnership Callout */}
      <section className="border-t border-[#E5DDD0] bg-[#F2EDE4] py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#155E4B] shadow-xs">
            <ShieldCheck className="h-4 w-4 text-[#C86D2D]" />
            Schools • NGOs • Development Partners
          </div>
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
            Bring CRITISAP or M&amp;E Rigor to Your Institution
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#0D2B24]/75">
            Whether you are nominating secondary students for the next CRITISAP cohort or seeking
            an independent Monitoring &amp; Evaluation partner in Liberia, our team is ready to
            collaborate.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0D2B24]"
            >
              Contact REO-LIBERIA
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/program"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0D2B24]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#0D2B24] transition hover:bg-[#FBF9F5]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#155E4B]" />
              Browse Program Catalog
            </Link>
            <a
              href={ANDROID_APK_DOWNLOAD_URL}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D2B24] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C86D2D]"
            >
              <Download className="h-4 w-4 text-[#E09F3E]" />
              Download Android App (.apk)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
