import { Link } from 'react-router-dom';

export default function ServiceButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        to="/ai-automation"
        className="inline-flex items-center border border-keo-accent bg-keo-accent px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-white transition-colors hover:bg-keo-accent-hover"
      >
        AI Automation
      </Link>
      <Link
        to="/software-development"
        className="inline-flex items-center border border-keo-accent px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-keo-accent transition-colors hover:bg-keo-subtle"
      >
        Software Development
      </Link>
    </div>
  );
}
