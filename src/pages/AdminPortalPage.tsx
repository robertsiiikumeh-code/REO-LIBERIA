import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BarChart3,
  Check,
  Copy,
  Download,
  FileText,
  Lock,
  LogOut,
  Mail,
  Users,
} from 'lucide-react';
import { downloadCsv, readAnalytics } from '../utils/analytics';
import { ISSUED_CERTIFICATES } from '../data/certificatesData';

const ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PIN || 'REO2024';

interface StoredApplicant {
  applicantId: string;
  fullName: string;
  email: string;
  phone: string;
  county: string;
  schoolOrOrg: string;
  educationLevel: string;
  course: string;
  cohort: string;
  learningMode: string;
  submittedAt: string;
}

interface StoredInquiry {
  refId: string;
  mode: string;
  fullName: string;
  email: string;
  phone: string;
  programTitle: string;
  message: string;
  timestamp: string;
}

export default function AdminPortalPage() {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem('reo_admin_unlocked') === '1';
    } catch {
      return false;
    }
  });
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<'applicants' | 'analytics' | 'newsletter' | 'certificates'>('applicants');
  const [copiedCertId, setCopiedCertId] = useState<string | null>(null);

  const applicants = useMemo<StoredApplicant[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('reo_applicant_receipts_v1') || '[]') as StoredApplicant[];
    } catch {
      return [];
    }
  }, [unlocked, activeTab]);

  const inquiries = useMemo<StoredInquiry[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('reo_liberia_submissions_v1') || '[]') as StoredInquiry[];
    } catch {
      return [];
    }
  }, [unlocked, activeTab]);

  const subscribers = useMemo<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('reo_newsletter_emails') || '[]') as string[];
    } catch {
      return [];
    }
  }, [unlocked, activeTab]);

  const analytics = useMemo(() => readAnalytics(), [unlocked, activeTab]);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PASSCODE) {
      setUnlocked(true);
      setPinError(false);
      try {
        sessionStorage.setItem('reo_admin_unlocked', '1');
      } catch {
        // Ignore storage errors
      }
    } else {
      setPinError(true);
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPin('');
    try {
      sessionStorage.removeItem('reo_admin_unlocked');
    } catch {
      // Ignore storage errors
    }
  };

  const exportApplicantsCsv = () => {
    downloadCsv(
      'REO-LIBERIA-Applicants.csv',
      ['Applicant ID', 'Full Name', 'Email', 'Phone', 'County', 'School/Org', 'Level', 'Course', 'Cohort', 'Mode', 'Submitted At'],
      applicants.map((a) => [
        a.applicantId,
        a.fullName,
        a.email,
        a.phone,
        a.county,
        a.schoolOrOrg,
        a.educationLevel,
        a.course,
        a.cohort,
        a.learningMode,
        a.submittedAt,
      ])
    );
  };

  const exportSubscribersCsv = () => {
    downloadCsv(
      'REO-LIBERIA-Newsletter-Subscribers.csv',
      ['Email Address'],
      subscribers.map((email) => [email])
    );
  };

  const copyVerifyLink = async (certId: string) => {
    const url = `${window.location.origin}${import.meta.env.BASE_URL}verify?id=${certId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedCertId(certId);
      window.setTimeout(() => setCopiedCertId((prev) => (prev === certId ? null : prev)), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F2EDE4]/60 px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-[#E5DDD0] bg-white p-8 shadow-lg">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D2B24] text-[#E09F3E]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-center font-serif text-2xl font-bold text-[#0D2B24]">
            REO-LIBERIA Admin Dashboard
          </h1>
          <p className="mt-2 text-center text-xs leading-relaxed text-[#0D2B24]/70">
            Enter your coordinator passcode to inspect course applications, site analytics, PDF
            download counts, and export CSV reports.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
              >
                Coordinator Passcode
              </label>
              <input
                id="admin-pin"
                type="password"
                required
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setPinError(false);
                }}
                placeholder="Enter passcode"
                className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
              />
              {pinError && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  Incorrect passcode. Please try again.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0D2B24] py-3 text-sm font-semibold text-white transition hover:bg-[#155E4B]"
            >
              Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pageViewEntries = Object.entries(analytics.pageViews).sort((a, b) => b[1] - a[1]);
  const pdfDownloadEntries = Object.entries(analytics.pdfDownloads).sort((a, b) => b[1] - a[1]);

  return (
    <div className="bg-[#F2EDE4]/55 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD0] pb-6">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
              Admissions &amp; M&amp;E Portal
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-[#0D2B24]">
              REO-LIBERIA Operations Dashboard
            </h1>
          </div>
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-semibold text-[#0D2B24] transition hover:bg-[#F2EDE4]"
          >
            <LogOut className="h-3.5 w-3.5 text-[#C86D2D]" />
            Lock Dashboard
          </button>
        </div>

        {/* Summary KPI Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5">
            <Users className="h-5 w-5 text-[#155E4B]" />
            <p className="mt-3 font-serif text-3xl font-bold text-[#0D2B24]">
              {applicants.length + inquiries.length}
            </p>
            <p className="text-xs text-[#0D2B24]/65">Saved Applications &amp; Inquiries</p>
          </div>
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5">
            <BarChart3 className="h-5 w-5 text-[#C86D2D]" />
            <p className="mt-3 font-serif text-3xl font-bold text-[#0D2B24]">
              {analytics.totalViews}
            </p>
            <p className="text-xs text-[#0D2B24]/65">Tracked Page Views (This Browser)</p>
          </div>
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5">
            <FileText className="h-5 w-5 text-[#155E4B]" />
            <p className="mt-3 font-serif text-3xl font-bold text-[#0D2B24]">
              {pdfDownloadEntries.reduce((sum, [, count]) => sum + count, 0)}
            </p>
            <p className="text-xs text-[#0D2B24]/65">PDF Resource Downloads</p>
          </div>
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5">
            <Award className="h-5 w-5 text-[#C86D2D]" />
            <p className="mt-3 font-serif text-3xl font-bold text-[#0D2B24]">
              {ISSUED_CERTIFICATES.length}
            </p>
            <p className="text-xs text-[#0D2B24]/65">Verified Certificates Issued</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: 'applicants' as const, label: `Applicants (${applicants.length})` },
            { id: 'analytics' as const, label: 'Site Analytics & PDFs' },
            { id: 'newsletter' as const, label: `Newsletter (${subscribers.length})` },
            { id: 'certificates' as const, label: `Certificates (${ISSUED_CERTIFICATES.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                activeTab === tab.id
                  ? 'bg-[#0D2B24] text-white'
                  : 'border border-[#E5DDD0] bg-white text-[#0D2B24]/80 hover:bg-[#F2EDE4]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-6 rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs">
          {activeTab === 'applicants' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DDD0] pb-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#0D2B24]">
                    Course &amp; Cohort Applications
                  </h2>
                  <p className="text-xs text-[#0D2B24]/65">
                    All live submissions also route directly to <strong>robertsiiikumeh@gmail.com</strong>.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={applicants.length === 0}
                  onClick={exportApplicantsCsv}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0D2B24] disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export Applicants CSV
                </button>
              </div>

              {applicants.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#0D2B24]/60">
                  No applications recorded in this browser yet. Test the{' '}
                  <Link to="/register" className="font-semibold text-[#155E4B] hover:underline">
                    /register
                  </Link>{' '}
                  form to see entries appear here immediately.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E5DDD0] font-mono uppercase text-[#0D2B24]/60">
                        <th className="py-3 pr-4">ID</th>
                        <th className="py-3 pr-4">Applicant</th>
                        <th className="py-3 pr-4">Course &amp; Cohort</th>
                        <th className="py-3 pr-4">County</th>
                        <th className="py-3">Submitted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5DDD0]">
                      {applicants.map((a) => (
                        <tr key={a.applicantId}>
                          <td className="py-3 pr-4 font-mono font-semibold text-[#155E4B]">
                            {a.applicantId}
                          </td>
                          <td className="py-3 pr-4">
                            <p className="font-semibold text-[#0D2B24]">{a.fullName}</p>
                            <p className="text-[#0D2B24]/65">
                              {a.email} • {a.phone}
                            </p>
                          </td>
                          <td className="py-3 pr-4">
                            <p className="font-medium text-[#0D2B24]">{a.course}</p>
                            <p className="text-[#0D2B24]/65">{a.cohort}</p>
                          </td>
                          <td className="py-3 pr-4">{a.county}</td>
                          <td className="py-3 text-[#0D2B24]/65">{a.submittedAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#0D2B24]">Top Visited Pages</h2>
                {pageViewEntries.length === 0 ? (
                  <p className="mt-4 text-sm text-[#0D2B24]/60">No page views recorded yet.</p>
                ) : (
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {pageViewEntries.map(([path, count]) => (
                      <li
                        key={path}
                        className="flex items-center justify-between rounded-xl bg-[#FBF9F5] px-4 py-2.5"
                      >
                        <span className="font-mono text-xs font-semibold text-[#0D2B24]">{path}</span>
                        <span className="rounded-full bg-[#E3F1EC] px-2.5 py-0.5 font-mono text-xs font-bold text-[#155E4B]">
                          {count}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h2 className="font-serif text-xl font-bold text-[#0D2B24]">
                  PDF Resource Downloads
                </h2>
                {pdfDownloadEntries.length === 0 ? (
                  <p className="mt-4 text-sm text-[#0D2B24]/60">
                    No PDF downloads recorded in this browser yet.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {pdfDownloadEntries.map(([title, count]) => (
                      <li
                        key={title}
                        className="flex items-center justify-between gap-3 rounded-xl bg-[#FBF9F5] px-4 py-2.5"
                      >
                        <span className="text-xs font-medium text-[#0D2B24]">{title}</span>
                        <span className="rounded-full bg-[#FBF0DA] px-2.5 py-0.5 font-mono text-xs font-bold text-[#C86D2D]">
                          {count}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {activeTab === 'newsletter' && (
            <div>
              <div className="flex items-center justify-between border-b border-[#E5DDD0] pb-4">
                <h2 className="font-serif text-xl font-bold text-[#0D2B24]">
                  Newsletter Subscribers
                </h2>
                <button
                  type="button"
                  disabled={subscribers.length === 0}
                  onClick={exportSubscribersCsv}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0D2B24] disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>
              {subscribers.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#0D2B24]/60">
                  No newsletter emails saved in this browser yet.
                </p>
              ) : (
                <ul className="mt-4 space-y-2 text-sm">
                  {subscribers.map((email) => (
                    <li
                      key={email}
                      className="flex items-center gap-2.5 rounded-xl bg-[#FBF9F5] px-4 py-2.5"
                    >
                      <Mail className="h-4 w-4 text-[#155E4B]" />
                      <span>{email}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div>
              <h2 className="border-b border-[#E5DDD0] pb-4 font-serif text-xl font-bold text-[#0D2B24]">
                Issued Certificate Registry
              </h2>
              <div className="mt-4 space-y-3">
                {ISSUED_CERTIFICATES.map((cert) => (
                  <div
                    key={cert.certificateId}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5DDD0] bg-[#FBF9F5] p-4 text-xs"
                  >
                    <div>
                      <p className="font-mono font-bold text-[#155E4B]">{cert.certificateId}</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#0D2B24]">
                        {cert.recipientName} — {cert.program}
                      </p>
                      <p className="text-[#0D2B24]/65">
                        {cert.cohort} • Issued {cert.issueDate}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyVerifyLink(cert.certificateId)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-white px-3 py-1.5 font-semibold text-[#155E4B] transition hover:bg-[#E3F1EC]"
                    >
                      {copiedCertId === cert.certificateId ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Link Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Verify Link
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
