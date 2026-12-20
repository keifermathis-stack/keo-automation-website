import { contactEmail } from '@/data/content';
export default function Footer() {
  return (
    <footer className="border-t">
      <div className="wrap flex flex-wrap justify-between py-9 gap-3 text-sm">
        <strong>Keo Automation</strong>
        <a className="text-blue-800" href={'mailto:' + contactEmail}>
          {contactEmail}
        </a>
      </div>
    </footer>
  );
}
