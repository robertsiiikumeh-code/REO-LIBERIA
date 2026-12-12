import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Facebook, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ORG_INFO, PROGRAMS } from '../data/organizationData';

const PHONE_NUMBERS = ['0880347240', '0778665382', '0776171272', '0888620934', '0881075249'];

const COUNTY_HUBS = [
  { county: 'Montserrado County (HQ)', detail: 'Paynesville Police Academy Road & Central Monrovia' },
  { county: 'Margibi County', detail: 'Kakata Secondary School Partnership Corridor' },
  { county: 'Bong County', detail: 'Gbarnga Civic & Rural Governance Outreach' },
  { county: 'Grand Bassa & Nimba', detail: 'Buchanan & Ganta Educator & M&E Field Teams' },
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialProgram = searchParams.get('program') ?? '';

  const validProgramIds = new Set([...PROGRAMS.map((p) => p.id), 'general']);
  const safeInitialProgram = validProgramIds.has(initialProgram) ? initialProgram : 'critisap';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [programInterest, setProgramInterest] = useState(safeInitialProgram);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProgram && validProgramIds.has(initialProgram)) {
      setProgramInterest(initialProgram);
      setSubmitted(false);
    }
  }, [initialProgram]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
              Connect With REO-LIBERIA
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
              Partner, Nominate Students, or Commission an Evaluation
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0D2B24]/80 sm:text-lg">
              Reach our Monrovia headquarters for CRITISAP school enrollment, Monitoring &amp;
              Evaluation (M&amp;E) consultancies, educator workshops, or media requests.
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

            {/* Right Column: Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 shadow-sm sm:p-10">
                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E3F1EC] text-[#155E4B]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h2 className="mt-5 font-serif text-3xl font-bold text-[#0D2B24]">
                      Message Received by REO-LIBERIA
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#0D2B24]/75">
                      Thank you, <strong>{fullName}</strong>. Your inquiry regarding{' '}
                      <span className="font-semibold text-[#155E4B]">
                        {PROGRAMS.find((p) => p.id === programInterest)?.title ??
                          'General Partnership'}
                      </span>{' '}
                      has been logged. Our Monrovia coordinator will reply to{' '}
                      <strong>{email}</strong> within two business days.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-xl bg-[#0D2B24] px-5 py-2.5 text-sm font-semibold text-white"
                      >
                        Send Another Inquiry
                      </button>
                      <Link
                        to="/program"
                        className="rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-5 py-2.5 text-sm font-semibold text-[#0D2B24]"
                      >
                        Return to Programs
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#0D2B24] sm:text-3xl">
                      Send an Inquiry
                    </h2>
                    <p className="mt-2 text-sm text-[#0D2B24]/70">
                      Select the program or service area you are inquiring about so your note
                      routes directly to the right lead.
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
                            placeholder="Optional school, NGO, or ministry"
                            className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="program-interest"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                          >
                            Program / Inquiry Topic
                          </label>
                          <select
                            id="program-interest"
                            value={programInterest}
                            onChange={(e) => setProgramInterest(e.target.value)}
                            className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                          >
                            {PROGRAMS.map((prog) => (
                              <option key={prog.id} value={prog.id}>
                                {prog.acronym} — {prog.title}
                              </option>
                            ))}
                            <option value="general">General Partnership &amp; Media</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                        >
                          Message *
                        </label>
                        <textarea
                          id="message"
                          rows={5}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your school cohort, M&E evaluation timeline, or partnership goals..."
                          className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#155E4B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0D2B24] sm:w-auto"
                      >
                        <Send className="h-4 w-4" />
                        Submit Inquiry
                      </button>
                    </form>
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
