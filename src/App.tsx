import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import ContactModalProvider from '@/components/ContactModalProvider';
import ContactModal from '@/components/ContactModal';
import HomePage from '@/pages/HomePage';
import AboutMePage from '@/pages/AboutMePage';
import AiAgentsPage from '@/pages/AiAgentsPage';
import AiPhoneSystemsPage from '@/pages/AiPhoneSystemsPage';
import BusinessAutomationPage from '@/pages/BusinessAutomationPage';
import WebsitesWorkflowsPage from '@/pages/WebsitesWorkflowsPage';
import AiPoweredToolsPage from '@/pages/AiPoweredToolsPage';
import LeadCapturePage from '@/pages/LeadCapturePage';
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
          <Route path="/ai-agents" element={<AiAgentsPage />} />
          <Route path="/ai-phone-systems" element={<AiPhoneSystemsPage />} />
          <Route path="/business-automation" element={<BusinessAutomationPage />} />
          <Route path="/websites-workflows" element={<WebsitesWorkflowsPage />} />
          <Route path="/ai-powered-tools" element={<AiPoweredToolsPage />} />
          <Route path="/lead-capture" element={<LeadCapturePage />} />
          <Route path="/fleet-maintenance-software" element={<FleetMaintenancePage />} />
          <Route path="/missed-call-text-back" element={<MissedCallTextBackPage />} />
        </Routes>
        <ContactModal />
      </ContactModalProvider>
    </BrowserRouter>
  );
}
