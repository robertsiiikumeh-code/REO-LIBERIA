import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import VisitorLocationBar from './VisitorLocationBar';
import InstallAppBanner from './InstallAppBanner';
import FloatingQuickConnect from './FloatingQuickConnect';
import { trackPageView } from '../utils/analytics';
import { startLiveAppSync } from '../utils/liveSync';
import { updatePageMeta } from '../utils/seo';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    trackPageView(pathname);
    updatePageMeta(pathname);
  }, [pathname]);

  useEffect(() => startLiveAppSync(), []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#0D2B24]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#0D2B24] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#E09F3E]"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <VisitorLocationBar />
      <InstallAppBanner />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <FloatingQuickConnect />
    </div>
  );
}
