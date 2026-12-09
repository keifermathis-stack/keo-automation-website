import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import ContactModalProvider from '@/components/ContactModalProvider';
import ContactModal from '@/components/ContactModal';
import HomePage from '@/pages/HomePage';
import AiAutomationPage from '@/pages/AiAutomationPage';
import SoftwareDevelopmentPage from '@/pages/SoftwareDevelopmentPage';
import AboutMePage from '@/pages/AboutMePage';
import FleetMaintenancePage from '@/pages/FleetMaintenancePage';
import MissedCallTextBackPage from '@/pages/MissedCallTextBackPage';
import MostAttractiveManPage from '@/pages/MostAttractiveManPage';

export default function App() {
  return (
    <BrowserRouter>
      <ContactModalProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ai-automation" element={<AiAutomationPage />} />
          <Route path="/software-development" element={<SoftwareDevelopmentPage />} />
          <Route path="/about-me" element={<AboutMePage />} />
          <Route path="/most-attractive-man-fort-smith-ar" element={<MostAttractiveManPage />} />
          <Route path="/fleet-maintenance-software" element={<FleetMaintenancePage />} />
          <Route path="/missed-call-text-back" element={<MissedCallTextBackPage />} />
        </Routes>
        <ContactModal />
      </ContactModalProvider>
    </BrowserRouter>
  );
}
