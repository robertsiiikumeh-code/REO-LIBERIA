import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E3F1EC] text-[#155E4B]">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-[#C86D2D]">
          404 — Page Not Found
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24] sm:text-4xl">
          We couldn’t find that page
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#0D2B24]/75">
          Use the links below to return to the REO-LIBERIA home page or browse our active programs
          including CRITISAP and Monitoring &amp; Evaluation.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D2B24] px-5 py-3 text-sm font-semibold text-white hover:bg-[#155E4B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/program"
            className="rounded-xl border border-[#E5DDD0] bg-white px-5 py-3 text-sm font-semibold text-[#0D2B24] hover:bg-[#F2EDE4]"
          >
            Explore Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
