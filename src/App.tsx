import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LeadershipPage from './pages/LeadershipPage';
import ProgramPage from './pages/ProgramPage';
import MediaPage from './pages/MediaPage';
import ContactPage from './pages/ContactPage';
import ResourcesPage from './pages/ResourcesPage';
import SupportPage from './pages/SupportPage';
import RegisterPage from './pages/RegisterPage';
import VerifyCertificatePage from './pages/VerifyCertificatePage';
import AdminPortalPage from './pages/AdminPortalPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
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
    </BrowserRouter>
  );
}
