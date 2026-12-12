import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Printer,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ISSUED_CERTIFICATES, type CertificateRecord } from '../data/certificatesData';

const BASE = import.meta.env.BASE_URL;

export default function VerifyCertificatePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('id') ?? '';

  const [queryId, setQueryId] = useState(initialId);
  const [searched, setSearched] = useState(Boolean(initialId));
  const [result, setResult] = useState<CertificateRecord | null>(() => {
    if (!initialId) return null;
    const normalized = initialId.trim().toUpperCase();
    return ISSUED_CERTIFICATES.find((c) => c.certificateId.toUpperCase() === normalized) ?? null;
  });

  useEffect(() => {
    if (!initialId) return;
    const normalized = initialId.trim().toUpperCase();
    setQueryId(initialId);
    setSearched(true);
    setResult(
      ISSUED_CERTIFICATES.find((c) => c.certificateId.toUpperCase() === normalized) ?? null
    );
  }, [initialId]);

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    const normalized = queryId.trim().toUpperCase();
    if (!normalized) return;
    setSearchParams({ id: normalized });
    setSearched(true);
    const match =
      ISSUED_CERTIFICATES.find((c) => c.certificateId.toUpperCase() === normalized) ?? null;
    setResult(match);
  };

  const quickLookup = (id: string) => {
    setQueryId(id);
    setSearchParams({ id });
    setSearched(true);
    setResult(ISSUED_CERTIFICATES.find((c) => c.certificateId === id) ?? null);
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-18">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#155E4B]/20 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#155E4B]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C86D2D]" />
            Official Credential Verification
          </div>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
            Verify a REO-LIBERIA Certificate
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#0D2B24]/80">
            Schools, universities, employers, and alumni can confirm the authenticity of any
            CRITISAP, WASSCE Tutorial, CEMP, or Educator Institute certificate issued by The
            Revealers Educating Organization.
          </p>

          <form
            onSubmit={handleVerify}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D2B24]/50" />
              <input
                type="text"
                value={queryId}
                onChange={(e) => setQueryId(e.target.value)}
                placeholder="Enter Certificate ID (e.g. REO-CERT-2026-001)"
                aria-label="Certificate ID"
                className="w-full rounded-xl border border-[#E5DDD0] bg-white py-3.5 pl-11 pr-4 font-mono text-sm uppercase text-[#0D2B24] placeholder:normal-case placeholder:text-[#0D2B24]/45 focus:border-[#155E4B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#0D2B24] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#155E4B]"
            >
              Verify ID
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#0D2B24]/65">
            <span>Sample IDs:</span>
            {ISSUED_CERTIFICATES.map((cert) => (
              <button
                key={cert.certificateId}
                type="button"
                onClick={() => quickLookup(cert.certificateId)}
                className="rounded-lg border border-[#E5DDD0] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#155E4B] transition hover:border-[#155E4B] hover:bg-[#E3F1EC]"
              >
                {cert.certificateId}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Output */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {!searched ? (
            <div className="rounded-3xl border border-dashed border-[#D1C6B4] bg-white p-10 text-center">
              <Award className="mx-auto h-10 w-10 text-[#155E4B]" />
              <h2 className="mt-4 font-serif text-2xl font-bold text-[#0D2B24]">
                Ready to Verify
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#0D2B24]/70">
                Enter the Certificate ID printed on the bottom-right corner of a REO-LIBERIA
                certificate, or click one of the sample IDs above to preview a verified record.
              </p>
            </div>
          ) : result ? (
            <div className="overflow-hidden rounded-3xl border-2 border-[#155E4B] bg-white shadow-xl">
              {/* Verified Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0D2B24] px-6 py-4 text-white">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    {result.status} • Authentic Credential
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Verification
                </button>
              </div>

              {/* Digital Certificate Body */}
              <div className="p-8 text-center sm:p-10">
                <img
                  src={`${BASE}images/logo.jpeg`}
                  alt="REO-LIBERIA Official Seal"
                  className="mx-auto h-20 w-20 rounded-full border border-[#E5DDD0] bg-white p-1 shadow-xs"
                />
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C86D2D]">
                  The Revealers Educating Organization (REO-LIBERIA)
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24]">
                  {result.recipientName}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#155E4B]">{result.distinction}</p>

                <div className="mt-7 grid gap-4 rounded-2xl border border-[#E5DDD0] bg-[#FBF9F5] p-5 text-left text-sm sm:grid-cols-2">
                  <div>
                    <span className="font-mono text-[11px] uppercase text-[#0D2B24]/55">
                      Program Completed
                    </span>
                    <p className="mt-0.5 font-semibold text-[#0D2B24]">{result.program}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase text-[#0D2B24]/55">
                      Cohort
                    </span>
                    <p className="mt-0.5 font-semibold text-[#0D2B24]">{result.cohort}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase text-[#0D2B24]/55">
                      Certificate ID
                    </span>
                    <p className="mt-0.5 font-mono font-bold text-[#155E4B]">
                      {result.certificateId}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase text-[#0D2B24]/55">
                      Issue Date &amp; Location
                    </span>
                    <p className="mt-0.5 font-semibold text-[#0D2B24]">
                      {result.issueDate} • {result.county}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-xs text-[#0D2B24]/60">
                  Verified directly against the REO-LIBERIA official credential registry. Questions?{' '}
                  <Link to="/contact" className="font-semibold text-[#155E4B] hover:underline">
                    Contact our Admissions Office
                  </Link>
                  .
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-red-200 bg-white p-10 text-center shadow-xs">
              <XCircle className="mx-auto h-10 w-10 text-red-500" />
              <h2 className="mt-4 font-serif text-2xl font-bold text-[#0D2B24]">
                Certificate ID Not Found
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#0D2B24]/75">
                No verified record matched <strong className="font-mono">{queryId}</strong>. Double
                check the spelling or{' '}
                <Link to="/contact" className="font-semibold text-[#155E4B] hover:underline">
                  contact REO-LIBERIA
                </Link>{' '}
                for manual verification.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
