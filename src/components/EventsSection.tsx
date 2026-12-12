import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CalendarPlus, Clock, MapPin, Sparkles } from 'lucide-react';
import { UPCOMING_EVENTS, type UpcomingEvent } from '../data/featuresData';

function getTimeRemaining(targetISO: string) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function downloadEventIcs(event: UpcomingEvent) {
  const start = new Date(event.dateISO);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//REO-LIBERIA//Events//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@reoliberia.org`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description}`,
    `LOCATION:${event.location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function EventsSection() {
  const nextEvent = UPCOMING_EVENTS[0];
  const [countdown, setCountdown] = useState(() => getTimeRemaining(nextEvent.dateISO));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(nextEvent.dateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [nextEvent.dateISO]);

  return (
    <section className="border-t border-[#E5DDD0] bg-[#F2EDE4]/65 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Live Countdown Banner */}
        <div className="overflow-hidden rounded-3xl border border-[#155E4B]/20 bg-[#0D2B24] p-6 text-white shadow-lg sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E09F3E]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E09F3E]">
                <Sparkles className="h-3.5 w-3.5" />
                Next Upcoming Cohort • {nextEvent.displayDate}
              </div>
              <h2 className="mt-3 font-serif text-2xl font-bold leading-snug sm:text-3xl">
                {nextEvent.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                {nextEvent.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={`/contact?tab=register&program=${nextEvent.programId}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C86D2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b85c20]"
                >
                  Register for Cohort
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => downloadEventIcs(nextEvent)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <CalendarPlus className="h-4 w-4 text-[#E09F3E]" />
                  Add to Calendar
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200/75 lg:text-right">
                Countdown to Launch
              </p>
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Mins', value: countdown.minutes },
                  { label: 'Secs', value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-2xl border border-white/15 bg-white/5 px-2 py-3.5 text-center backdrop-blur-xs"
                  >
                    <p className="font-mono text-2xl font-bold text-[#E09F3E] sm:text-3xl">
                      {String(unit.value).padStart(2, '0')}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-emerald-100/75">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full Upcoming Events Grid */}
        <div className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
              Events Calendar
            </span>
            <h3 className="mt-1.5 font-serif text-3xl font-bold text-[#0D2B24]">
              Upcoming Cohorts, Tutorials &amp; Community Drives
            </h3>
          </div>
          <Link
            to="/contact?tab=register"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155E4B] hover:underline"
          >
            Enroll a student or volunteer
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {UPCOMING_EVENTS.map((event) => (
            <article
              key={event.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-xs transition hover:border-[#155E4B]/35 hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E3F1EC] px-3 py-1 text-xs font-semibold text-[#155E4B]">
                    {event.programTag}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#C86D2D]">
                    {event.spots}
                  </span>
                </div>

                <h4 className="mt-3.5 font-serif text-xl font-bold leading-snug text-[#0D2B24]">
                  {event.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#0D2B24]/75">
                  {event.description}
                </p>

                <div className="mt-4 space-y-1.5 text-xs text-[#0D2B24]/70">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#155E4B]" />
                    <span className="font-semibold text-[#0D2B24]">{event.displayDate}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#155E4B]" />
                    <span>{event.time}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#C86D2D]" />
                    <span>{event.location}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DDD0] pt-4">
                <button
                  type="button"
                  onClick={() => downloadEventIcs(event)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-[#FBF9F5] px-3 py-1.5 text-xs font-semibold text-[#0D2B24] transition hover:border-[#155E4B]/40 hover:bg-[#E3F1EC]"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#155E4B]" />
                  Add to Calendar (.ics)
                </button>
                <Link
                  to={`/contact?tab=register&program=${event.programId}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#155E4B] hover:text-[#C86D2D]"
                >
                  Register Now
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
