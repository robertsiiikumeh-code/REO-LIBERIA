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

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  useEffect(() => startLiveAppSync(), []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#0D2B24]">
      <ScrollToTop />
      <VisitorLocationBar />
      <InstallAppBanner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingQuickConnect />
    </div>
  );
}
