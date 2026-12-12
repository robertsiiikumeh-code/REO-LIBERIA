import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Program', to: '/program' },
  { label: 'Media', to: '/media' },
  { label: 'Contact', to: '/contact' },
];

const BASE = import.meta.env.BASE_URL;

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-white p-0.5 transition-colors ${
          light
            ? 'border-white/30 shadow-sm'
            : 'border-[#155E4B]/20 shadow-sm'
        }`}
      >
        <img
          src={`${BASE}images/logo.jpeg`}
          alt="REO-LIBERIA Official Logo"
          className="h-full w-full rounded-full object-contain"
        />
      </div>
      <div className="leading-tight">
        <span
          className={`block font-serif text-lg font-bold tracking-tight ${
            light ? 'text-white' : 'text-[#0D2B24]'
          }`}
        >
          REO-LIBERIA
        </span>
        <span
          className={`block font-mono text-[10px] uppercase tracking-[0.16em] ${
            light ? 'text-emerald-200/80' : 'text-[#155E4B]'
          }`}
        >
          Think • Evaluate • Advance
        </span>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5DDD0]/80 bg-[#FBF9F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B] rounded-xl"
          aria-label="REO-LIBERIA Home"
        >
          <BrandMark />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#155E4B]/10 text-[#155E4B] font-semibold'
                    : 'text-[#0D2B24]/80 hover:bg-[#F2EDE4] hover:text-[#0D2B24]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/program?selected=critisap"
            className="rounded-lg border border-[#155E4B]/25 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#155E4B] transition hover:bg-[#155E4B]/5"
          >
            CRITISAP
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D2B24] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#155E4B]"
          >
            Partner With Us
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E5DDD0] bg-white p-2 text-[#0D2B24] transition hover:bg-[#F2EDE4] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5DDD0] bg-[#FBF9F5] px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-base font-medium transition ${
                    isActive
                      ? 'bg-[#155E4B] text-white'
                      : 'text-[#0D2B24] hover:bg-[#F2EDE4]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E5DDD0] pt-4">
            <Link
              to="/program?selected=critisap"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-[#155E4B]/30 bg-white px-3 py-2.5 text-center text-sm font-semibold text-[#155E4B]"
            >
              Explore CRITISAP
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-[#C86D2D] px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
