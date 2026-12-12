import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PROGRAMS } from '../data/organizationData';
import { UPCOMING_EVENTS } from '../data/featuresData';

const TRACKING_EMAIL = 'robertsiiikumeh@gmail.com';
// Optional: Once you run scripts/create-reo-google-form.gs, paste your published Google Form URL here
// (e.g., "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true")
const GOOGLE_FORM_EMBED_URL: string = '';

const COURSES = [
  { id: 'critisap', label: 'CRITISAP — Critical Thinking Students Advancement Program' },
  { id: 'wassce-tutorial', label: 'WASSCE / WAEC — National Examination Tutorial Program' },
  { id: 'cemp', label: 'CEMP — Career Expertise Motivation Program' },
  { id: 'pib', label: 'MPP / PIB — Professional Image & Personal Branding (Online)' },
  { id: 'monitoring-evaluation', label: 'M&E / MEAL — Monitoring, Evaluation & Learning Training' },
  { id: 'youth-civic-leadership', label: 'YCLA — Youth Civic & Ethical Leadership Academy' },
  { id: 'constructivist-educator-institute', label: 'CEI — Constructivist Educator & Pedagogy Institute' },
  { id: 'digital-research-literacy', label: 'DRLL — Digital & Applied Research Literacy Lab' },
];

const COHORTS = [
  'Cohort 1 — January 2027 (Opening Jan 16, 2027)',
  'Cohort 2 — February 2027 (WASSCE / WAEC Intensive)',
  'Cohort 3 — Q2 2027 (April – June)',
  'Cohort 4 — Q3 2027 (July – September)',
  'Rolling / Virtual Online Cohort',
];

const COUNTIES = [
  'Montserrado',
  'Margibi',
  'Bong',
  'Grand Bassa',
  'Nimba',
  'Lofa',
  'Rivercess',
  'Bomi',
  'Grand Cape Mount',
  'Grand Gedeh',
  'Grand Kru',
  'Gbarpolu',
  'Maryland',
  'River Gee',
  'Sinoe',
  'Diaspora / International (Virtual)',
];

const EDUCATION_LEVELS = [
  'Junior High School (Grades 7–9)',
  'Senior High School (Grades 10–12 / WASSCE Candidate)',
  'High School Graduate / Gap Year',
  'Undergraduate / College Student',
  'Classroom Teacher / Educator',
  'Early-Career Professional / Volunteer',
];

const LEARNING_MODES = [
  'In-Person — Paynesville Learning Hub (Police Academy Rd)',
  'In-Person — Partner School Campus (Kakata / Bong / Counties)',
  'Virtual / Online Session',
  'Hybrid (In-Person + Online)',
];

const REFERRAL_SOURCES = [
  'School Teacher / Principal',
  'Facebook (Revealers Educating Organization)',
  'WhatsApp / Friend Referral',
  'REO-LIBERIA Website',
  'Community Outreach / Giveaway Event',
  'Other',
];

interface ApplicantReceipt {
  applicantId: string;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dateOfBirth: string;
  county: string;
  community: string;
  schoolOrOrg: string;
  educationLevel: string;
  course: string;
  cohort: string;
  learningMode: string;
  emergencyName: string;
  emergencyRelation: string;
  emergencyPhone: string;
  referralSource: string;
  motivation: string;
  submittedAt: string;
  emailDispatched: boolean;
}

const RECEIPTS_KEY = 'reo_applicant_receipts_v1';

function generateApplicantId(): string {
  const num = Math.floor(10000 + Math.random() * 90000);
  return `REO-APP-${new Date().getFullYear()}-${num}`;
}

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialProgram = searchParams.get('program') ?? '';

  const matchedCourse =
    COURSES.find((c) => c.id === initialProgram)?.label ??
    (PROGRAMS.some((p) => p.id === initialProgram)
      ? COURSES.find((c) => c.id === initialProgram)?.label ?? COURSES[0].label
      : COURSES[0].label);

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [county, setCounty] = useState('Montserrado');
  const [community, setCommunity] = useState('');
  const [schoolOrOrg, setSchoolOrOrg] = useState('');
  const [educationLevel, setEducationLevel] = useState(EDUCATION_LEVELS[1]);
  const [course, setCourse] = useState(matchedCourse);
  const [cohort, setCohort] = useState(COHORTS[0]);
  const [learningMode, setLearningMode] = useState(LEARNING_MODES[0]);
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyRelation, setEmergencyRelation] = useState('Parent / Guardian');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [referralSource, setReferralSource] = useState(REFERRAL_SOURCES[0]);
  const [motivation, setMotivation] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ApplicantReceipt | null>(null);
  const [savedReceipts, setSavedReceipts] = useState<ApplicantReceipt[]>(() => {
    try {
      const raw = localStorage.getItem(RECEIPTS_KEY);
      return raw ? (JSON.parse(raw) as ApplicantReceipt[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (initialProgram) {
      const found = COURSES.find((c) => c.id === initialProgram);
      if (found) setCourse(found.label);
    }
  }, [initialProgram]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !consentChecked) return;

    setSubmitting(true);
    const applicantId = generateApplicantId();
    const submittedAt = new Date().toLocaleString();

    let emailDispatched = false;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TRACKING_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[${applicantId}] New REO-LIBERIA Course Registration — ${fullName.trim()}`,
          _template: 'table',
          _captcha: 'false',
          'Applicant ID': applicantId,
          'Full Name': fullName.trim(),
          'Email Address': email.trim(),
          'Phone / WhatsApp': phone.trim(),
          Gender: gender || 'Not specified',
          'Date of Birth': dateOfBirth || 'Not specified',
          County: county,
          'Community / Address': community.trim() || 'Not specified',
          'School / Organization': schoolOrOrg.trim(),
          'Education Level / Role': educationLevel,
          'Selected Course': course,
          'Selected Cohort': cohort,
          'Learning Mode': learningMode,
          'Emergency Contact Name': emergencyName.trim(),
          'Emergency Relationship': emergencyRelation,
          'Emergency Phone': emergencyPhone.trim(),
          'Heard About REO Via': referralSource,
          'Motivation & Learning Goals': motivation.trim(),
          'Consent & Code of Conduct': 'Agreed',
          'Submitted At': submittedAt,
        }),
      });
      if (res.ok) {
        emailDispatched = true;
      }
    } catch {
      // Offline or blocked; local receipt + WhatsApp/Email fallback still works
    }

    const newReceipt: ApplicantReceipt = {
      applicantId,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      gender: gender || 'Not specified',
      dateOfBirth: dateOfBirth || 'Not specified',
      county,
      community: community.trim(),
      schoolOrOrg: schoolOrOrg.trim(),
      educationLevel,
      course,
      cohort,
      learningMode,
      emergencyName: emergencyName.trim(),
      emergencyRelation,
      emergencyPhone: emergencyPhone.trim(),
      referralSource,
      motivation: motivation.trim(),
      submittedAt,
      emailDispatched,
    };

    const nextReceipts = [newReceipt, ...savedReceipts].slice(0, 5);
    setSavedReceipts(nextReceipts);
    setReceipt(newReceipt);
    setSubmitting(false);

    try {
      localStorage.setItem(RECEIPTS_KEY, JSON.stringify(nextReceipts));
    } catch {
      // Storage unavailable
    }
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setGender('');
    setDateOfBirth('');
    setCommunity('');
    setSchoolOrOrg('');
    setEmergencyName('');
    setEmergencyPhone('');
    setMotivation('');
    setConsentChecked(false);
    setReceipt(null);
  };

  const buildSummaryText = (r: ApplicantReceipt) =>
    [
      'REO-LIBERIA COURSE & COHORT REGISTRATION',
      `Applicant ID: ${r.applicantId}`,
      `Full Name: ${r.fullName}`,
      `Email: ${r.email}`,
      `Phone/WhatsApp: ${r.phone}`,
      `Gender: ${r.gender} | DOB: ${r.dateOfBirth}`,
      `Location: ${r.community ? `${r.community}, ` : ''}${r.county} County`,
      `School/Org: ${r.schoolOrOrg} (${r.educationLevel})`,
      `Course: ${r.course}`,
      `Cohort: ${r.cohort}`,
      `Mode: ${r.learningMode}`,
      `Emergency Contact: ${r.emergencyName} (${r.emergencyRelation}) — ${r.emergencyPhone}`,
      `Goals: ${r.motivation}`,
    ].join('\n');

  return (
    <div className="bg-[#F2EDE4]/55 pb-20">
      {/* Top Banner (Google Form Header Style) */}
      <section className="border-b border-[#E5DDD0] bg-[#0D2B24] py-12 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E09F3E]/15 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#E09F3E]">
            <ClipboardList className="h-3.5 w-3.5" />
            Official Course &amp; Cohort Application Form
          </div>
          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
            REO-LIBERIA Student &amp; Applicant Registration
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-emerald-100/85 sm:text-base">
            Complete this standard application form to enroll in a REO-LIBERIA course and cohort
            (CRITISAP, WASSCE/WAEC Tutorials, CEMP, PIB, M&amp;E, or Youth Leadership). All
            submissions are tracked directly by our admissions desk at{' '}
            <strong className="text-white">{TRACKING_EMAIL}</strong>.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-emerald-100/80">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E09F3E]" />
              Fields marked with * are required
            </span>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 font-semibold text-[#E09F3E] hover:underline"
            >
              Need a general inquiry instead? Go to Contact →
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-8 max-w-3xl px-4 sm:px-6">
        {/* Optional Embedded Google Form Alternative (if configured) */}
        {GOOGLE_FORM_EMBED_URL && (
          <div className="mb-8 overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E5DDD0] bg-[#E3F1EC]/60 px-6 py-4">
              <span className="text-sm font-semibold text-[#155E4B]">
                Official Embedded Google Form
              </span>
              <a
                href={GOOGLE_FORM_EMBED_URL.replace('?embedded=true', '')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#155E4B] hover:underline"
              >
                Open in Google Forms
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <iframe
              src={GOOGLE_FORM_EMBED_URL}
              title="REO-LIBERIA Official Google Registration Form"
              className="h-[780px] w-full border-0"
            >
              Loading Google Form…
            </iframe>
          </div>
        )}

        {receipt ? (
          /* Confirmation Receipt Card */
          <div className="overflow-hidden rounded-3xl border-t-8 border-[#155E4B] bg-white p-8 shadow-md sm:p-10">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E3F1EC] text-[#155E4B]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <span className="mt-4 inline-block rounded-full bg-[#FBF0DA] px-4 py-1 font-mono text-xs font-bold text-[#C86D2D]">
                Applicant Tracking ID: {receipt.applicantId}
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-[#0D2B24]">
                Application Submitted Successfully
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#0D2B24]/75">
                Thank you, <strong>{receipt.fullName}</strong>! Your registration for{' '}
                <strong className="text-[#155E4B]">{receipt.course}</strong> ({receipt.cohort}) has
                been recorded{' '}
                {receipt.emailDispatched
                  ? `and sent to our admissions tracker (${TRACKING_EMAIL}).`
                  : `on this device. Click below to send a copy directly to ${TRACKING_EMAIL} or WhatsApp.`}
              </p>
            </div>

            <div className="mt-7 rounded-2xl border border-[#E5DDD0] bg-[#FBF9F5] p-5 text-xs text-[#0D2B24]/85">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <span className="font-mono uppercase text-[#0D2B24]/55">Applicant</span>
                  <p className="mt-0.5 font-semibold text-[#0D2B24]">{receipt.fullName}</p>
                </div>
                <div>
                  <span className="font-mono uppercase text-[#0D2B24]/55">Course &amp; Cohort</span>
                  <p className="mt-0.5 font-semibold text-[#0D2B24]">{receipt.course}</p>
                  <p className="text-[#0D2B24]/70">{receipt.cohort}</p>
                </div>
                <div>
                  <span className="font-mono uppercase text-[#0D2B24]/55">Contact</span>
                  <p className="mt-0.5">{receipt.email} • {receipt.phone}</p>
                </div>
                <div>
                  <span className="font-mono uppercase text-[#0D2B24]/55">Location &amp; School</span>
                  <p className="mt-0.5">{receipt.schoolOrOrg} • {receipt.county} County</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${TRACKING_EMAIL}?subject=${encodeURIComponent(
                  `[${receipt.applicantId}] Course Registration — ${receipt.fullName}`
                )}&body=${encodeURIComponent(buildSummaryText(receipt))}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D2B24] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#155E4B]"
              >
                <Mail className="h-4 w-4" />
                Email Copy to Admissions
              </a>
              <a
                href={`https://wa.me/231880347240?text=${encodeURIComponent(
                  buildSummaryText(receipt)
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Confirm on WhatsApp
              </a>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-4 border-t border-[#E5DDD0] pt-5 text-sm">
              <button
                type="button"
                onClick={resetForm}
                className="font-semibold text-[#155E4B] hover:underline"
              >
                Submit Another Application
              </button>
              <span className="text-[#D1C6B4]">•</span>
              <Link to="/resources" className="font-semibold text-[#C86D2D] hover:underline">
                Download Free PDF Study Guides →
              </Link>
            </div>
          </div>
        ) : (
          /* Standard Multi-Section Google-Form-Style Application */
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1: Personal Information */}
            <fieldset className="rounded-3xl border border-[#E5DDD0] border-t-4 border-t-[#155E4B] bg-white p-6 shadow-xs sm:p-8">
              <legend className="sr-only">Section 1: Applicant Personal Information</legend>
              <div className="flex items-center gap-2.5 border-b border-[#E5DDD0] pb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E3F1EC] font-mono text-xs font-bold text-[#155E4B]">
                  1
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#0D2B24]">
                    Applicant Personal Information
                  </h2>
                  <p className="text-xs text-[#0D2B24]/65">
                    Provide accurate identification details for your official REO-LIBERIA cohort
                    record.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="reg-fullname"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Full Legal Name *
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="First, Middle Initial, Last Name"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 0880 123 456 / 0778 123 456"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-gender"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Gender *
                  </label>
                  <select
                    id="reg-gender"
                    required
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  >
                    <option value="">Select gender...</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-dob"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Date of Birth *
                  </label>
                  <input
                    id="reg-dob"
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-county"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    County of Residence *
                  </label>
                  <select
                    id="reg-county"
                    required
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  >
                    {COUNTIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-community"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Community / Neighborhood *
                  </label>
                  <input
                    id="reg-community"
                    type="text"
                    required
                    value={community}
                    onChange={(e) => setCommunity(e.target.value)}
                    placeholder="e.g., Paynesville, Sinkor, Kakata"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </fieldset>

            {/* Section 2: Academic & Course/Cohort Selection */}
            <fieldset className="rounded-3xl border border-[#E5DDD0] border-t-4 border-t-[#C86D2D] bg-white p-6 shadow-xs sm:p-8">
              <legend className="sr-only">Section 2: Academic Background, Course &amp; Cohort</legend>
              <div className="flex items-center gap-2.5 border-b border-[#E5DDD0] pb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FBF0DA] font-mono text-xs font-bold text-[#C86D2D]">
                  2
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#0D2B24]">
                    Academic Background, Course &amp; Cohort Selection
                  </h2>
                  <p className="text-xs text-[#0D2B24]/65">
                    Select the exact REO-LIBERIA course, upcoming cohort, and preferred delivery
                    format.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-school"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    School / University / Organization *
                  </label>
                  <input
                    id="reg-school"
                    type="text"
                    required
                    value={schoolOrOrg}
                    onChange={(e) => setSchoolOrOrg(e.target.value)}
                    placeholder="Current or most recent institution"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-level"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Education Level / Role *
                  </label>
                  <select
                    id="reg-level"
                    required
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  >
                    {EDUCATION_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="reg-course"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Course / Program Applying For *
                  </label>
                  <select
                    id="reg-course"
                    required
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  >
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.label}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-cohort"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Target Cohort Cycle *
                  </label>
                  <select
                    id="reg-cohort"
                    required
                    value={cohort}
                    onChange={(e) => setCohort(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  >
                    {COHORTS.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-mode"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Preferred Learning Mode *
                  </label>
                  <select
                    id="reg-mode"
                    required
                    value={learningMode}
                    onChange={(e) => setLearningMode(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  >
                    {LEARNING_MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>

            {/* Section 3: Parent / Guardian & Emergency Contact */}
            <fieldset className="rounded-3xl border border-[#E5DDD0] border-t-4 border-t-[#0D2B24] bg-white p-6 shadow-xs sm:p-8">
              <legend className="sr-only">Section 3: Emergency Contact Information</legend>
              <div className="flex items-center gap-2.5 border-b border-[#E5DDD0] pb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F2EDE4] font-mono text-xs font-bold text-[#0D2B24]">
                  3
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#0D2B24]">
                    Parent / Guardian or Emergency Contact
                  </h2>
                  <p className="text-xs text-[#0D2B24]/65">
                    Required for student safeguarding and cohort attendance communication.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="reg-em-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Contact Full Name *
                  </label>
                  <input
                    id="reg-em-name"
                    type="text"
                    required
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    placeholder="Parent / Guardian name"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-em-rel"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Relationship *
                  </label>
                  <input
                    id="reg-em-rel"
                    type="text"
                    required
                    value={emergencyRelation}
                    onChange={(e) => setEmergencyRelation(e.target.value)}
                    placeholder="e.g., Mother, Father, Mentor"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-em-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Emergency Phone *
                  </label>
                  <input
                    id="reg-em-phone"
                    type="tel"
                    required
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    placeholder="e.g., 0776 000 000"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </fieldset>

            {/* Section 4: Motivation & Safeguarding Consent */}
            <fieldset className="rounded-3xl border border-[#E5DDD0] border-t-4 border-t-[#E09F3E] bg-white p-6 shadow-xs sm:p-8">
              <legend className="sr-only">Section 4: Statement of Interest &amp; Consent</legend>
              <div className="flex items-center gap-2.5 border-b border-[#E5DDD0] pb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FBF0DA] font-mono text-xs font-bold text-[#C86D2D]">
                  4
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#0D2B24]">
                    Statement of Interest &amp; Declaration
                  </h2>
                  <p className="text-xs text-[#0D2B24]/65">
                    Help our facilitators tailor mentorship and track cohort impact.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="reg-referral"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    How did you hear about REO-LIBERIA? *
                  </label>
                  <select
                    id="reg-referral"
                    required
                    value={referralSource}
                    onChange={(e) => setReferralSource(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  >
                    {REFERRAL_SOURCES.map((src) => (
                      <option key={src} value={src}>
                        {src}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-motivation"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/80"
                  >
                    Why do you want to join this course &amp; cohort? *
                  </label>
                  <textarea
                    id="reg-motivation"
                    rows={4}
                    required
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    placeholder="Share your learning goals, subjects you want to improve, or how you hope to apply this training in your school or community..."
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 rounded-2xl border border-[#E5DDD0] bg-[#FBF9F5] p-4 text-xs leading-relaxed text-[#0D2B24]/85">
                  <input
                    type="checkbox"
                    required
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#155E4B] accent-[#155E4B]"
                  />
                  <span>
                    <strong>Applicant Declaration &amp; Safeguarding Consent *:</strong> I confirm
                    that the information submitted above is accurate. I agree to abide by
                    REO-LIBERIA’s student code of conduct and authorize REO-LIBERIA admissions (
                    {TRACKING_EMAIL}) to contact me regarding cohort placement and program updates.
                  </span>
                </label>
              </div>
            </fieldset>

            {/* Submit Bar */}
            <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs sm:flex-row">
              <div className="flex items-center gap-2.5 text-xs text-[#0D2B24]/70">
                <UserCheck className="h-4 w-4 shrink-0 text-[#155E4B]" />
                <span>
                  Tracked automatically via <strong>{TRACKING_EMAIL}</strong>
                </span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#155E4B] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D2B24] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Registration
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Upcoming Cohort Dates Quick Reference */}
        <div className="mt-10 rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C86D2D]">
            <GraduationCap className="h-4 w-4" />
            Upcoming Cohort Calendar
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {UPCOMING_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-[#E5DDD0] bg-[#FBF9F5] p-3.5 text-xs"
              >
                <p className="font-semibold text-[#0D2B24]">{ev.title}</p>
                <p className="mt-1 text-[#155E4B]">
                  {ev.displayDate} • {ev.spots}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Receipts History */}
        {savedReceipts.length > 0 && (
          <div className="mt-6 rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D2B24]/60">
              Your Recent Applications (Saved on This Device)
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {savedReceipts.slice(0, 3).map((item) => (
                <li
                  key={item.applicantId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FBF9F5] px-4 py-2.5"
                >
                  <span>
                    <strong className="font-mono text-[#155E4B]">{item.applicantId}</strong> —{' '}
                    {item.course} ({item.cohort})
                  </span>
                  <span className="text-[#0D2B24]/55">{item.submittedAt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
