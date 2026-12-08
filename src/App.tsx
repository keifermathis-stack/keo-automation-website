import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import ContactModalProvider from '@/components/ContactModalProvider';
import ContactModal from '@/components/ContactModal';
import HomePage from '@/pages/HomePage';
import AboutMePage from '@/pages/AboutMePage';
import FleetMaintenancePage from '@/pages/FleetMaintenancePage';
import MissedCallTextBackPage from '@/pages/MissedCallTextBackPage';

export default function App() {
  return (
    <BrowserRouter>
      <ContactModalProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-me" element={<AboutMePage />} />
          <Route path="/fleet-maintenance-software" element={<FleetMaintenancePage />} />
          <Route path="/missed-call-text-back" element={<MissedCallTextBackPage />} />
        </Routes>
        <ContactModal />
      </ContactModalProvider>
    </BrowserRouter>
  );
}
