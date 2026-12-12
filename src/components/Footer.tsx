import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowRight, CheckCircle2, Facebook, Smartphone } from 'lucide-react';
import { BrandMark } from './Navbar';
import { ORG_INFO, PROGRAMS } from '../data/organizationData';
import { ANDROID_APK_DOWNLOAD_URL } from './InstallAppBanner';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    try {
      const existing = JSON.parse(localStorage.getItem('reo_newsletter_emails') || '[]') as string[];
      if (!existing.includes(email.trim().toLowerCase())) {
        localStorage.setItem(
          'reo_newsletter_emails',
          JSON.stringify([...existing, email.trim().toLowerCase()])
        );
      }
    } catch {
      // Storage unavailable
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0D2B24] text-[#FBF9F5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandMark light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-emerald-100/80">
              {ORG_INFO.fullName}. Advancing critical thinking, youth civic leadership, and
              rigorous Monitoring &amp; Evaluation across Liberia’s schools and communities.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-emerald-100/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E09F3E]" />
                <span>{ORG_INFO.addressLine}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E09F3E]" />
                <a href={`mailto:${ORG_INFO.email}`} className="hover:text-white hover:underline">
                  {ORG_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E09F3E]" />
                <span>{ORG_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Facebook className="h-4 w-4 shrink-0 text-[#E09F3E]" />
                <span>{ORG_INFO.facebook}</span>
              </div>
            </div>
            <div className="mt-6">
              <a
                href={ANDROID_APK_DOWNLOAD_URL}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-[#E09F3E] hover:bg-[#155E4B]"
              >
                <Smartphone className="h-4 w-4 text-[#E09F3E]" />
                Download Android App (.apk)
              </a>
            </div>
          </div>

          {/* Organization Links */}
          <div className="sm:col-span-6 lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F3E]">
              Organization
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/leadership" className="transition hover:text-white">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/program" className="transition hover:text-white">
                  Program
                </Link>
              </li>
              <li>
                <Link to="/resources" className="transition hover:text-white">
                  Resources &amp; Quiz
                </Link>
              </li>
              <li>
                <Link to="/media" className="transition hover:text-white">
                  Media
                </Link>
              </li>
              <li>
                <Link to="/support" className="transition hover:text-white">
                  Support / Donate
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs Links */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F3E]">
              Key Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              {PROGRAMS.map((prog) => (
                <li key={prog.id}>
                  <Link
                    to={`/program?selected=${prog.id}`}
                    className="transition hover:text-white"
                  >
                    <span className="font-semibold text-white">{prog.acronym}</span> —{' '}
                    <span className="text-emerald-100/75">{prog.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Field Dispatch Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F3E]">
              Field Dispatches
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-emerald-100/80">
              Receive quarterly M&amp;E learning briefs, CRITISAP cohort dates, and county impact
              reports.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-900/50 px-3.5 py-3 text-sm text-emerald-100">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E09F3E]" />
                <span>Thank you — you’re subscribed to REO-LIBERIA updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organization.org"
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-emerald-100/50 focus:border-[#E09F3E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C86D2D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b85c20]"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-emerald-100/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {ORG_INFO.name}. All rights reserved. Registered Civic &amp;
            Educational Impact Organization — Republic of Liberia.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link to="/verify" className="hover:text-white">
              Verify Certificate
            </Link>
            <Link to="/register" className="hover:text-white">
              Course Registration
            </Link>
            <Link to="/admin" className="hover:text-white">
              Admin Portal
            </Link>
            <Link to="/contact" className="hover:text-white">
              Safeguarding &amp; Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
