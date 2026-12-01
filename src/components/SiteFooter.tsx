import { ShieldCheck } from 'lucide-react';
import { Link } from './Link';
import { INFO_PAGES, PAGE_PATHS, pageFor } from '../lib/route';
import { usePathname } from '../lib/navigation';

/** The footer shared by every page: links to all four pages, and the product's promise in one line. */
export function SiteFooter() {
  const current = pageFor(usePathname());
  const links = [{ id: 'app' as const, label: 'Job Radar', path: PAGE_PATHS.app }, ...INFO_PAGES];
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <strong>CareerPilot <span>Job Radar</span></strong>
          <p><ShieldCheck size={14} aria-hidden="true" /> Local-first by design. Built for clearer career decisions.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="site-footer-links">
            {links.map((link) => (
              <li key={link.id}><Link to={link.path} aria-current={current === link.id ? 'page' : undefined}>{link.label}</Link></li>
            ))}
          </ul>
        </nav>
        <small className="site-footer-copy">© 2026 CareerPilot. Open source under the MIT licence.</small>
      </div>
    </footer>
  );
}
