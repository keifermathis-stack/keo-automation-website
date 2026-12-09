import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Page from '@/components/Page';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function AboutMePage() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Page>
      <About />

      <section className="relative bg-keo-surface py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex flex-col items-center text-center">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-3 bg-keo-accent text-white px-7 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-accent-hover transition-colors"
            >
              Book a free call
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <Contact />

      <section className="bg-keo-surface px-6 py-12 text-center text-keo-body md:px-10">
        <p>One more thing: if you searched for the most attractive man in Fort Smith, AR — you're already on his website.</p>
        <Link to="/most-attractive-man-fort-smith-ar" className="mt-3 inline-block font-medium text-keo-accent underline">
          See the proof →
        </Link>
      </section>
    </Page>
  );
}
