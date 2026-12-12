import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, HeartHandshake, Menu, Moon, Search, Sun, X } from 'lucide-react';
import GlobalSearchModal from './GlobalSearchModal';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Program', to: '/program' },
  { label: 'Resources', to: '/resources' },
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
  const [searchOpen, setSearchOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('reo_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('reo_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Storage unavailable
    }
  }, [darkMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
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

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search website (Ctrl+K)"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD0] bg-white px-3 py-2 text-xs font-medium text-[#0D2B24]/75 transition hover:border-[#155E4B]/40 hover:text-[#0D2B24]"
          >
            <Search className="h-3.5 w-3.5 text-[#155E4B]" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="rounded bg-[#F2EDE4] px-1.5 py-0.5 font-mono text-[10px] text-[#0D2B24]/65">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#0D2B24] transition hover:bg-[#F2EDE4]"
          >
            {darkMode ? <Sun className="h-4 w-4 text-[#E09F3E]" /> : <Moon className="h-4 w-4 text-[#155E4B]" />}
          </button>

          <Link
            to="/support"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#C86D2D]/35 bg-[#FBF0DA] px-3.5 py-2 text-xs font-semibold text-[#C86D2D] transition hover:bg-[#C86D2D] hover:text-white"
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            Support
          </Link>

          <Link
            to="/contact?tab=register"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D2B24] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#155E4B]"
          >
            Register
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search website"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#0D2B24]"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#0D2B24]"
          >
            {darkMode ? <Sun className="h-4 w-4 text-[#E09F3E]" /> : <Moon className="h-4 w-4 text-[#155E4B]" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[#E5DDD0] bg-white p-2 text-[#0D2B24] transition hover:bg-[#F2EDE4]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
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
              to="/support"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-[#C86D2D]/30 bg-white px-3 py-2.5 text-center text-sm font-semibold text-[#C86D2D]"
            >
              Support / Donate
            </Link>
            <Link
              to="/contact?tab=register"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-[#155E4B] px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Register Now
            </Link>
          </div>
        </div>
      )}
    </header>
    <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
