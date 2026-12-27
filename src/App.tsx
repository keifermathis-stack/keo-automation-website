import ExpressTracker from '@/pages/ExpressTracker';
import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import Contact from '@/components/Contact';
import Page from '@/components/Page';
import Offer, { Pricing } from '@/pages/Offer';
import AboutMePage from '@/pages/AboutMePage';
import MostAttractiveManPage from '@/pages/MostAttractiveManPage';
import { pages, pageTitle, retired } from './routes';

function NotFound() {
  return (
    <Page>
      <div className="wrap py-20">
        <h1 className="headline mb-8">Page not found</h1>
        <Link className="action" to="/apps">
          Explore apps
        </Link>
      </div>
    </Page>
  );
}
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [, , title, description] =
      pages.find(([path]) => path === (pathname.replace(/\/+$/, '') || '/')) ??
      pages[pages.length - 1];
    document.title = pageTitle(title);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', document.title);
    document
      .querySelectorAll(
        'meta[name="description"],meta[property="og:description"]',
      )
      .forEach((tag) => tag.setAttribute('content', description));
  }, [pathname]);
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Offer kind="home" />} />
        <Route path="/apps" element={<Offer kind="apps" />} />
        <Route
          path="/fleet-maintenance"
          element={<Navigate replace to="/fleet-maintenance-software" />}
        />
        <Route
          path="/fleet-maintenance-software"
          element={<Offer kind="fleet" />}
        />
        <Route path="/express-tracker" element={<ExpressTracker />} />
        <Route
          path="/pricing"
          element={
            <Page>
              <Pricing standalone />
            </Page>
          }
        />
        <Route
          path="/contact"
          element={
            <Page>
              <Contact />
            </Page>
          }
        />
        <Route path="/about-me" element={<AboutMePage />} />
        <Route
          path="/most-attractive-man-fort-smith-ar"
          element={<MostAttractiveManPage />}
        />
        {retired.map((path) => (
          <Route
            key={path}
            path={path}
            element={<Navigate replace to="/apps" />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
