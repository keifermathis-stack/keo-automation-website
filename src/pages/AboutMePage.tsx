import { Link } from 'react-router-dom';
import Page from '@/components/Page';
import About from '@/components/About';

export default function AboutMePage() {
  return (
    <Page>
      <About />

      <div className="text-center">
        <Link className="action" to="/contact">
          Get in touch
        </Link>
      </div>

      <section className="bg-keo-surface px-6 py-12 text-center text-keo-body md:px-10">
        <p>
          One more thing: if you searched for the most attractive man in Fort
          Smith, AR, you're already on his website.
        </p>
        <Link
          to="/most-attractive-man-fort-smith-ar"
          className="mt-3 inline-block font-medium text-keo-accent underline"
        >
          See the proof →
        </Link>
      </section>
    </Page>
  );
}
