import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const LeadershipPage = lazy(() => import('./pages/LeadershipPage'));
const ProgramPage = lazy(() => import('./pages/ProgramPage'));
const MediaPage = lazy(() => import('./pages/MediaPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const SupportPage = lazy(() => import('./pages/SupportPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const VerifyCertificatePage = lazy(() => import('./pages/VerifyCertificatePage'));
const AdminPortalPage = lazy(() => import('./pages/AdminPortalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center bg-[#FBF9F5] px-4 py-20"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#155E4B]/20 border-t-[#155E4B]" />
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#155E4B]">
          Loading REO-LIBERIA…
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="about-us" element={<Navigate to="/about" replace />} />
            <Route path="leadership" element={<LeadershipPage />} />
            <Route path="program" element={<ProgramPage />} />
            <Route path="programs" element={<Navigate to="/program" replace />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="support" element={<SupportPage />} />
            <Route path="donate" element={<Navigate to="/support" replace />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="verify" element={<VerifyCertificatePage />} />
            <Route path="admin" element={<AdminPortalPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
}
