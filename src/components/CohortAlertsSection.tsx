import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  Building2,
  CheckCircle2,
  FileBarChart2,
  GraduationCap,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { ORG_INFO } from '../data/organizationData';

const PARTNER_NETWORK = [
  { name: 'Montserrado Partner High Schools', type: 'Secondary Schools' },
  { name: 'Margibi Academic Network', type: 'Regional Schools' },
  { name: 'Bong & Nimba Youth Chapters', type: 'Northern Corridor' },
  { name: 'Grand Bassa Educators Guild', type: 'Educator Mentors' },
  { name: 'Liberia Student Leaders Forum', type: 'Civic Youth Network' },
  { name: 'Community M&E Advisory Circle', type: 'Evidence & Research' },
];

export default function CohortAlertsSection() {
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('WASSCE / WAEC Tutorials');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('reo_cohort_alerts') || '[]') as Array<{
        email: string;
        interest: string;
        date: string;
      }>;
      existing.push({
        email: email.trim(),
        interest,
        date: new Date().toISOString(),
      });
      localStorage.setItem('reo_cohort_alerts', JSON.stringify(existing));
    } catch {
      // Storage unavailable
    }
    setSubscribed(true);
    setEmail('');
  };

  const whatsappChannelUrl = `https://wa.me/231880347240?text=${encodeURIComponent(
    'Hello REO-LIBERIA! Please add me to the WhatsApp Cohort Alerts broadcast for upcoming WASSCE/WAEC, CRITISAP, CEMP, and online branding sessions.'
  )}`;

  return (
    <section className="border-t border-[#E5DDD0] bg-[#FBF9F5] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Partner Schools & Network Strip */}
        <div className="rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
                <Building2 className="h-3.5 w-3.5 text-[#C86D2D]" />
                Ecosystem &amp; Institutional Trust
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#0D2B24] sm:text-3xl">
                Partner Schools, Educator Networks &amp; Impact Transparency
              </h2>
            </div>
            <Link
              to="/resources"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#155E4B]/25 bg-[#E3F1EC] px-4 py-2.5 text-xs font-semibold text-[#155E4B] transition hover:bg-[#155E4B] hover:text-white"
            >
              <FileBarChart2 className="h-4 w-4" />
              View M&amp;E &amp; Impact Reports
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNER_NETWORK.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-3 rounded-2xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E3F1EC] text-[#155E4B]">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#0D2B24]">{partner.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#0D2B24]/60">
                    {partner.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cohort Alerts: WhatsApp Channel + Email Updates */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* WhatsApp Broadcast Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#155E4B]/20 bg-gradient-to-br from-[#0D2B24] to-[#155E4B] p-7 text-white shadow-md lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4B97A]">
                <Sparkles className="h-3.5 w-3.5" />
                Instant Mobile Updates
              </div>
              <h3 className="mt-4 font-serif text-2xl font-bold leading-snug sm:text-3xl">
                Join REO-LIBERIA Cohort Alerts on WhatsApp
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/85">
                Get immediate mobile notices when WASSCE/WAEC revision clinics, CRITISAP cohorts,
                scholarship giveaways, and online professional branding sessions open.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E09F3E] px-5 py-3 text-sm font-bold text-[#0D2B24] transition hover:bg-[#F4B97A]"
              >
                <MessageCircle className="h-4 w-4" />
                Join WhatsApp Alerts
              </a>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Apply Directly
              </Link>
            </div>
          </div>

          {/* Email Cohort Alert Form */}
          <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 shadow-xs lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF0DA] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C86D2D]">
              <Bell className="h-3.5 w-3.5" />
              Email &amp; Institutional Briefings
            </div>
            <h3 className="mt-3 font-serif text-2xl font-bold text-[#0D2B24]">
              Never Miss a Cohort Opening or Impact Brief
            </h3>
            <p className="mt-2 text-sm text-[#0D2B24]/75">
              Subscribe for quarterly program schedules, free WASSCE/CRITISAP study pack releases,
              and annual M&amp;E impact reports from {ORG_INFO.name}.
            </p>

            {subscribed ? (
              <div
                className="mt-6 rounded-2xl border border-[#155E4B]/25 bg-[#E3F1EC] p-5"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#155E4B]" />
                  <div>
                    <p className="text-sm font-bold text-[#0D2B24]">
                      You&apos;re subscribed to REO-LIBERIA Cohort Alerts!
                    </p>
                    <p className="mt-1 text-xs text-[#0D2B24]/75">
                      Interest saved: <strong>{interest}</strong>. You can also connect instantly
                      on WhatsApp for real-time cohort schedules.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubscribed(false)}
                      className="mt-3 text-xs font-semibold text-[#155E4B] underline"
                    >
                      Register another email
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label htmlFor="cohort-alert-email" className="sr-only">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D2B24]/45" />
                    <input
                      id="cohort-alert-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.name@example.com"
                      className="w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] py-3 pl-10 pr-3.5 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <div className="sm:col-span-4">
                  <label htmlFor="cohort-alert-interest" className="sr-only">
                    Program interest
                  </label>
                  <select
                    id="cohort-alert-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-3.5 py-3 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  >
                    <option>WASSCE / WAEC Tutorials</option>
                    <option>CRITISAP Cohort</option>
                    <option>CEMP Career Mentorship</option>
                    <option>Professional Branding (PIB)</option>
                    <option>Partner &amp; Impact Reports</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#155E4B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0D2B24]"
                  >
                    Notify Me
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
