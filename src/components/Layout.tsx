import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import VisitorLocationBar from './VisitorLocationBar';
import FloatingQuickConnect from './FloatingQuickConnect';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#0D2B24]">
      <ScrollToTop />
      <VisitorLocationBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingQuickConnect />
    </div>
  );
}
