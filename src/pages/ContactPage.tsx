import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Facebook,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { ORG_INFO, PROGRAMS } from '../data/organizationData';

const PHONE_NUMBERS = ['0880347240', '0778665382', '0776171272', '0888620934', '0881075249'];

const COUNTY_HUBS = [
  { county: 'Montserrado County (HQ)', detail: 'Paynesville Police Academy Road & Central Monrovia' },
  { county: 'Margibi County', detail: 'Kakata Secondary School Partnership Corridor' },
  { county: 'Bong County', detail: 'Gbarnga Civic & Rural Governance Outreach' },
  { county: 'Grand Bassa & Nimba', detail: 'Buchanan & Ganta Educator & M&E Field Teams' },
];

const REGISTRATION_ROLES = [
  'Secondary / University Student',
  'WASSCE / WAEC Candidate',
  'Classroom Teacher / Educator',
  'Volunteer Mentor / Facilitator',
];

interface SubmissionRecord {
  refId: string;
  mode: 'inquiry' | 'register';
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  county: string;
  role: string;
  programTitle: string;
  message: string;
  timestamp: string;
}

const STORAGE_KEY = 'reo_liberia_submissions_v1';
const VALID_PROGRAM_IDS = new Set([...PROGRAMS.map((p) => p.id), 'wassce-tutorial', 'general']);

function createRefId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `REO-${new Date().getFullYear()}-${num}`;
}

export default function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialProgram = searchParams.get('program') ?? '';
  const initialTab = searchParams.get('tab') === 'register' ? 'register' : 'inquiry';

  const safeInitialProgram = VALID_PROGRAM_IDS.has(initialProgram) ? initialProgram : 'critisap';

  const [mode, setMode] = useState<'inquiry' | 'register'>(initialTab);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [county, setCounty] = useState('Montserrado');
  const [applicantRole, setApplicantRole] = useState(REGISTRATION_ROLES[0]);
  const [programInterest, setProgramInterest] = useState(safeInitialProgram);
  const [message, setMessage] = useState('');
  const [latestReceipt, setLatestReceipt] = useState<SubmissionRecord | null>(null);
  const [recentSubmissions, setRecentSubmissions] = useState<SubmissionRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmissionRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (initialProgram && VALID_PROGRAM_IDS.has(initialProgram)) {
      setProgramInterest(initialProgram);
      setLatestReceipt(null);
    }
    if (searchParams.get('tab') === 'register') {
      setMode('register');
    }
  }, [initialProgram, searchParams]);

  const switchMode = (nextMode: 'inquiry' | 'register') => {
    setMode(nextMode);
    setLatestReceipt(null);
    if (nextMode === 'register') {
      setSearchParams({ tab: 'register', program: programInterest });
    } else {
      setSearchParams({});
    }
  };

  const getProgramLabel = (id: string) => {
    if (id === 'wassce-tutorial') return 'WASSCE / WAEC Tutorial Program';
    return PROGRAMS.find((p) => p.id === id)?.title ?? 'General Partnership & Media';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    if (mode === 'inquiry' && !message.trim()) return;

    const record: SubmissionRecord = {
      refId: createRefId(),
      mode,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      county,
      role: applicantRole,
      programTitle: getProgramLabel(programInterest),
      message:
        message.trim() ||
        `Cohort registration for ${getProgramLabel(programInterest)} (${applicantRole}, ${county} County).`,
      timestamp: new Date().toLocaleString(),
    };

    const updated = [record, ...recentSubmissions].slice(0, 5);
    setRecentSubmissions(updated);
    setLatestReceipt(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Storage unavailable
    }
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setOrganization('');
    setMessage('');
    setLatestReceipt(null);
  };

  const buildDispatchText = (rec: SubmissionRecord) =>
    [
      `REO-LIBERIA ${rec.mode === 'register' ? 'Cohort Registration' : 'Website Inquiry'}`,
      `Ref ID: ${rec.refId}`,
      `Name: ${rec.fullName}`,
      `Email: ${rec.email}`,
      rec.phone ? `Phone: ${rec.phone}` : null,
      rec.organization ? `School/Org: ${rec.organization}` : null,
      rec.mode === 'register' ? `Role: ${rec.role} | County: ${rec.county}` : null,
      `Program: ${rec.programTitle}`,
      `Details: ${rec.message}`,
    ]
      .filter(Boolean)
      .join('\n');

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
              Connect &amp; Register With REO-LIBERIA
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
              Partner, Register Students, or Commission an Evaluation
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0D2B24]/80 sm:text-lg">
              Reach our Monrovia headquarters for CRITISAP &amp; WASSCE cohort enrollment,
              Monitoring &amp; Evaluation (M&amp;E) consultancies, educator workshops, or media
              requests.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Interactive Form */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Channels */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 shadow-xs">
                <h2 className="font-serif text-2xl font-bold text-[#0D2B24]">
                  Headquarters &amp; Direct Lines
                </h2>
                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3F1EC] text-[#155E4B]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D2B24]">Headquarters</p>
                      <p className="mt-0.5 text-[#0D2B24]/75">{ORG_INFO.addressLine}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBF0DA] text-[#C86D2D]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D2B24]">Email Desks</p>
                      <p className="mt-0.5 text-[#0D2B24]/75">
                        General:{' '}
                        <a
                          href={`mailto:${ORG_INFO.email}`}
                          className="font-medium text-[#155E4B] hover:underline"
                        >
                          {ORG_INFO.email}
                        </a>
                      </p>
                      <p className="text-[#0D2B24]/75">
                        Programs &amp; M&amp;E:{' '}
                        <a
                          href={`mailto:${ORG_INFO.programsEmail}`}
                          className="font-medium text-[#155E4B] hover:underline"
                        >
                          {ORG_INFO.programsEmail}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3F1EC] text-[#155E4B]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D2B24]">Phone Numbers</p>
                      <p className="mt-0.5 leading-relaxed text-[#0D2B24]/75">
                        {PHONE_NUMBERS.map((num, idx) => (
                          <span key={num}>
                            <a
                              href={`tel:${num}`}
                              className="font-medium text-[#155E4B] hover:underline"
                            >
                              {num}
                            </a>
                            {idx < PHONE_NUMBERS.length - 1 ? ' / ' : ''}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBF0DA] text-[#C86D2D]">
                      <Facebook className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D2B24]">Facebook</p>
                      <p className="mt-0.5 font-medium text-[#155E4B]">
                        Revealers Educating Organization
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2EDE4] text-[#0D2B24]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D2B24]">Office Hours</p>
                      <p className="mt-0.5 text-[#0D2B24]/75">{ORG_INFO.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E5DDD0] bg-[#0D2B24] p-7 text-white">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E09F3E]">
                  County Outreach Corridors
                </span>
                <h3 className="mt-2 font-serif text-xl font-bold">Regional Coordination Desks</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {COUNTY_HUBS.map((hub) => (
                    <li
                      key={hub.county}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <p className="font-semibold text-white">{hub.county}</p>
                      <p className="mt-0.5 text-xs text-emerald-100/75">{hub.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Dual-Mode Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 shadow-sm sm:p-10">
                {/* Mode Tabs */}
                <div className="mb-7 grid grid-cols-2 gap-2 rounded-2xl bg-[#F2EDE4] p-1.5">
                  <button
                    type="button"
                    onClick={() => switchMode('inquiry')}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      mode === 'inquiry'
                        ? 'bg-[#0D2B24] text-white shadow-xs'
                        : 'text-[#0D2B24]/75 hover:text-[#0D2B24]'
                    }`}
                  >
                    <Send className="h-4 w-4" />
                    General Inquiry
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      mode === 'register'
                        ? 'bg-[#155E4B] text-white shadow-xs'
                        : 'text-[#0D2B24]/75 hover:text-[#0D2B24]'
                    }`}
                  >
                    <GraduationCap className="h-4 w-4" />
                    Student &amp; Cohort Registration
                  </button>
                </div>

                {latestReceipt ? (
                  <div className="py-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E3F1EC] text-[#155E4B]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <span className="mt-4 inline-block rounded-full bg-[#FBF0DA] px-3.5 py-1 font-mono text-xs font-bold text-[#C86D2D]">
                      Confirmation Ref: {latestReceipt.refId}
                    </span>
                    <h2 className="mt-3 font-serif text-3xl font-bold text-[#0D2B24]">
                      {latestReceipt.mode === 'register'
                        ? 'Registration Logged!'
                        : 'Inquiry Logged!'}
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#0D2B24]/75">
                      Thank you, <strong>{latestReceipt.fullName}</strong>. Your submission for{' '}
                      <span className="font-semibold text-[#155E4B]">
                        {latestReceipt.programTitle}
                      </span>{' '}
                      has been saved. Send it directly to our coordinator via WhatsApp or Email for
                      immediate confirmation:
                    </p>

                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={`https://wa.me/231880347240?text=${encodeURIComponent(
                          buildDispatchText(latestReceipt)
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D2B24]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Instantly via WhatsApp
                      </a>
                      <a
                        href={`mailto:${ORG_INFO.programsEmail}?subject=${encodeURIComponent(
                          `[${latestReceipt.refId}] ${latestReceipt.programTitle} — ${latestReceipt.fullName}`
                        )}&body=${encodeURIComponent(buildDispatchText(latestReceipt))}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-5 py-3 text-sm font-semibold text-[#0D2B24] transition hover:bg-[#F2EDE4]"
                      >
                        <Mail className="h-4 w-4 text-[#C86D2D]" />
                        Send via Email
                      </a>
                    </div>

                    <div className="mt-6 flex flex-wrap justify-center gap-3 border-t border-[#E5DDD0] pt-5">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="text-sm font-semibold text-[#155E4B] hover:underline"
                      >
                        Submit Another Form
                      </button>
                      <span className="text-[#D1C6B4]">•</span>
                      <Link
                        to="/resources"
                        className="text-sm font-semibold text-[#C86D2D] hover:underline"
                      >
                        Download Free Study Guides →
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#0D2B24] sm:text-3xl">
                      {mode === 'register'
                        ? 'Enroll in a REO-LIBERIA Cohort'
                        : 'Send an Inquiry'}
                    </h2>
                    <p className="mt-2 text-sm text-[#0D2B24]/70">
                      {mode === 'register'
                        ? 'Register a student, WASSCE candidate, educator, or volunteer mentor and receive an instant confirmation reference.'
                        : 'Select the program or service area you are inquiring about so your note routes directly to the right lead.'}
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="full-name"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                          >
                            Full Name *
                          </label>
                          <input
                            id="full-name"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="e.g., Josephine T. Bility"
                            className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email-address"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                          >
                            Email Address *
                          </label>
                          <input
                            id="email-address"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@institution.org"
                            className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="phone-number"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                          >
                            Phone / WhatsApp Number {mode === 'register' ? '*' : ''}
                          </label>
                          <input
                            id="phone-number"
                            type="tel"
                            required={mode === 'register'}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g., 0880 123 456"
                            className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="organization"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                          >
                            School / Organization
                          </label>
                          <input
                            id="organization"
                            type="text"
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                            placeholder="School name, NGO, or community"
                            className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      {mode === 'register' && (
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="applicant-role"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                            >
                              Participant Role
                            </label>
                            <select
                              id="applicant-role"
                              value={applicantRole}
                              onChange={(e) => setApplicantRole(e.target.value)}
                              className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                            >
                              {REGISTRATION_ROLES.map((role) => (
                                <option key={role} value={role}>
                                  {role}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="county-select"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                            >
                              County in Liberia
                            </label>
                            <select
                              id="county-select"
                              value={county}
                              onChange={(e) => setCounty(e.target.value)}
                              className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                            >
                              {[
                                'Montserrado',
                                'Margibi',
                                'Bong',
                                'Grand Bassa',
                                'Nimba',
                                'Lofa',
                                'Rivercess',
                                'Other / Diaspora (Virtual)',
                              ].map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="program-interest"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                        >
                          Program / Cohort Selection
                        </label>
                        <select
                          id="program-interest"
                          value={programInterest}
                          onChange={(e) => setProgramInterest(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                        >
                          <option value="wassce-tutorial">
                            WASSCE/WAEC — National Exam Tutorial Program
                          </option>
                          {PROGRAMS.map((prog) => (
                            <option key={prog.id} value={prog.id}>
                              {prog.acronym} — {prog.title}
                            </option>
                          ))}
                          <option value="general">General Partnership &amp; Media</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                        >
                          {mode === 'register' ? 'Goals / Notes (Optional)' : 'Message *'}
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          required={mode === 'inquiry'}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={
                            mode === 'register'
                              ? 'Share your grade level, preferred cohort dates, or subjects you want help with...'
                              : 'Tell us about your school cohort, M&E evaluation timeline, or partnership goals...'
                          }
                          className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#155E4B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0D2B24] sm:w-auto"
                      >
                        {mode === 'register' ? (
                          <>
                            <GraduationCap className="h-4 w-4" />
                            Complete Registration
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Submit Inquiry
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                )}

                {recentSubmissions.length > 0 && (
                  <div className="mt-8 border-t border-[#E5DDD0] pt-6">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D2B24]/60">
                      Your Recent Confirmations (Saved on This Device)
                    </p>
                    <ul className="mt-3 space-y-2 text-xs">
                      {recentSubmissions.slice(0, 3).map((item) => (
                        <li
                          key={item.refId}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FBF9F5] px-3.5 py-2.5"
                        >
                          <span>
                            <strong className="font-mono text-[#155E4B]">{item.refId}</strong> —{' '}
                            {item.programTitle}
                          </span>
                          <span className="text-[#0D2B24]/55">{item.timestamp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
