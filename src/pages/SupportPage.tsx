import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Copy,
  Gift,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { ORG_INFO } from '../data/organizationData';

const SPONSORSHIP_TIERS = [
  {
    id: 'notebooks',
    amount: 10,
    title: 'Student Learning Pack',
    impact: 'Equips 2 underprivileged students with composition notebooks, pens, and study sheets.',
    badge: 'Giveaway Charity',
  },
  {
    id: 'critisap-seat',
    amount: 25,
    title: 'CRITISAP Student Seat',
    impact: 'Sponsors one secondary scholar through a full 4-week Critical Thinking cohort.',
    badge: 'Most Popular',
  },
  {
    id: 'wassce-group',
    amount: 75,
    title: 'WASSCE Tutorial Group',
    impact: 'Covers mock exam materials and coaching for 10 national examination candidates.',
    badge: 'Exam Prep',
  },
  {
    id: 'school-workshop',
    amount: 250,
    title: 'School Outreach Workshop',
    impact: 'Funds a full-day mentorship, career guidance, and educator workshop at a partner school.',
    badge: 'School Impact',
  },
];

const PAYMENT_CHANNELS = [
  {
    id: 'momo',
    provider: 'Lonestar Cell MTN Mobile Money (MoMo)',
    number: '0880347240',
    ussd: '*156#',
    accountName: 'Revealers Educating Organization (REO-LIBERIA)',
  },
  {
    id: 'orange',
    provider: 'Orange Money Liberia',
    number: '0778665382',
    ussd: '*144#',
    accountName: 'Revealers Educating Organization (REO-LIBERIA)',
  },
];

const CAMPAIGN_GOAL_STUDENTS = 1000;
const CAMPAIGN_REACHED_STUDENTS = 720;
const CAMPAIGN_PERCENT = Math.round((CAMPAIGN_REACHED_STUDENTS / CAMPAIGN_GOAL_STUDENTS) * 100);

export default function SupportPage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(25);
  const [donorName, setDonorName] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedTier =
    SPONSORSHIP_TIERS.find((t) => t.amount === selectedAmount) ?? SPONSORSHIP_TIERS[1];

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello REO-LIBERIA! ${
      donorName.trim() ? `My name is ${donorName.trim()}. ` : ''
    }I would like to support the "${selectedTier.title}" ($${selectedAmount} USD) sponsorship tier. Please confirm receipt details.`
  );

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C86D2D]/25 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#C86D2D]">
              <HeartHandshake className="h-3.5 w-3.5" />
              Giveaway Charity &amp; Student Sponsorship
            </div>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
              Invest in Liberian Students &amp; Critical Thinkers
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0D2B24]/80 sm:text-lg">
              Every contribution directly funds composition notebooks for underprivileged learners,
              WASSCE/WAEC revision packs, and CRITISAP critical-thinking cohorts across Liberia.
            </p>
          </div>

          {/* 2026–2027 Sponsor-a-Scholar Progress Bar */}
          <div className="mt-8 max-w-3xl rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
                  2026–2027 Sponsor-a-Scholar Drive
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-[#0D2B24]">
                  {CAMPAIGN_REACHED_STUDENTS.toLocaleString()}+ of{' '}
                  {CAMPAIGN_GOAL_STUDENTS.toLocaleString()} Students &amp; Educators Reached
                </p>
              </div>
              <span className="rounded-full bg-[#E3F1EC] px-3 py-1 font-mono text-xs font-bold text-[#155E4B]">
                {CAMPAIGN_PERCENT}% to Milestone
              </span>
            </div>
            <div
              className="mt-3.5 h-3 w-full overflow-hidden rounded-full bg-[#F2EDE4]"
              role="progressbar"
              aria-valuenow={CAMPAIGN_PERCENT}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Sponsor-a-Scholar campaign progress"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#155E4B] to-[#C86D2D] transition-all duration-500"
                style={{ width: `${CAMPAIGN_PERCENT}%` }}
              />
            </div>
            <p className="mt-2.5 text-xs text-[#0D2B24]/70">
              Help us reach the next 280 secondary scholars with notebooks, WASSCE mock exams, and
              CRITISAP critical-thinking workshops.
            </p>
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers + Payment Channels */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Tiers */}
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#155E4B]">
                Choose Your Impact
              </span>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#0D2B24]">
                Transparent Sponsorship Tiers
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {SPONSORSHIP_TIERS.map((tier) => {
                  const active = selectedAmount === tier.amount;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedAmount(tier.amount)}
                      className={`flex flex-col rounded-3xl border p-6 text-left transition ${
                        active
                          ? 'border-[#155E4B] bg-[#E3F1EC]/60 shadow-md ring-2 ring-[#155E4B]/25'
                          : 'border-[#E5DDD0] bg-white hover:border-[#155E4B]/40'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-serif text-3xl font-bold text-[#0D2B24]">
                          ${tier.amount}
                          <span className="ml-1 font-mono text-xs font-normal text-[#0D2B24]/60">
                            USD
                          </span>
                        </span>
                        <span className="rounded-full bg-[#FBF0DA] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C86D2D]">
                          {tier.badge}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-lg font-bold text-[#0D2B24]">
                        {tier.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#0D2B24]/75">
                        {tier.impact}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 rounded-3xl border border-[#E5DDD0] bg-[#0D2B24] p-7 text-white">
                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#E09F3E]" />
                  <div>
                    <h3 className="font-serif text-xl font-bold">
                      100% Accountable Program Stewardship
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                      Every donor and institutional partner receives verified photo dispatches and
                      summary M&amp;E updates showing students reached and materials distributed.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Mobile Money & Confirmation */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 shadow-sm">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E3F1EC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#155E4B]">
                  <Smartphone className="h-3.5 w-3.5" />
                  Direct Mobile Money &amp; Partner Support
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold text-[#0D2B24]">
                  Complete Your ${selectedAmount} Pledge
                </h3>
                <p className="mt-1.5 text-sm text-[#0D2B24]/75">
                  Selected: <strong>{selectedTier.title}</strong>
                </p>

                <div className="mt-5 space-y-3">
                  {PAYMENT_CHANNELS.map((channel) => (
                    <div
                      key={channel.id}
                      className="rounded-2xl border border-[#E5DDD0] bg-[#FBF9F5] p-4"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C86D2D]">
                        {channel.provider}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <p className="font-mono text-lg font-bold text-[#0D2B24]">
                          {channel.number}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopy(channel.id, channel.number)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-white px-3 py-1.5 text-xs font-semibold text-[#155E4B] transition hover:bg-[#E3F1EC]"
                        >
                          {copiedId === channel.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0D2B24]/65">
                        <span>{channel.accountName}</span>
                        <span className="rounded-md bg-[#E3F1EC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#155E4B]">
                          Dial {channel.ussd}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="donor-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2B24]/75"
                  >
                    Your Name (Optional for Receipt)
                  </label>
                  <input
                    id="donor-name"
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g., Grace K. Dennis"
                    className="mt-2 w-full rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-4 py-2.5 text-sm text-[#0D2B24] focus:border-[#155E4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={`https://wa.me/231880347240?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#155E4B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D2B24]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirm Support via WhatsApp
                  </a>
                  <a
                    href={`mailto:${ORG_INFO.email}?subject=${encodeURIComponent(
                      `REO-LIBERIA Sponsorship: ${selectedTier.title} ($${selectedAmount})`
                    )}&body=${whatsappMessage}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-5 py-3 text-sm font-semibold text-[#0D2B24] transition hover:bg-[#F2EDE4]"
                  >
                    <Gift className="h-4 w-4 text-[#C86D2D]" />
                    Request Bank / Diaspora Transfer Details
                  </a>
                </div>

                <p className="mt-4 text-center text-xs text-[#0D2B24]/60">
                  Institutional grant or equipment donation?{' '}
                  <Link to="/contact" className="font-semibold text-[#155E4B] hover:underline">
                    Contact our HQ <ArrowRight className="inline h-3 w-3" />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
