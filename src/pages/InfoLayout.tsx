import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from '../components/Link';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { hasNavigated } from '../lib/navigation';
import { INFO_PAGES, PAGE_PATHS } from '../lib/route';
import type { PageId } from '../lib/route';

interface Props {
  page: Exclude<PageId, 'app'>;
  children: ReactNode;
}

/** Header, page body and footer for About, Privacy and Terms: the same frame as the app. */
export function InfoLayout({ page, children }: Props) {
  // Runs once the page has really been drawn (these pages load on demand): go to the section named in the address,
  // or to the top, and move keyboard and screen-reader focus to the heading after a navigation (never on first load).
  useEffect(() => {
    const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
    if (hasNavigated()) document.getElementById('page-title')?.focus({ preventScroll: true });
  }, [page]);
  const nav = (
    <>
      <Link className="nav-item" to={PAGE_PATHS.app}>Find jobs</Link>
      {INFO_PAGES.map((item) => (
        <Link key={item.id} className={page === item.id ? 'nav-item active' : 'nav-item'} to={item.path} aria-current={page === item.id ? 'page' : undefined}>
          {item.id === 'privacy' ? 'Privacy' : item.id === 'terms' ? 'Terms' : item.label}
        </Link>
      ))}
    </>
  );
  const actions = (
    <>
      <span className="privacy-indicator"><ShieldCheck size={15} aria-hidden="true" /> Local-first</span>
      <Link className="primary-button header-cta" to={PAGE_PATHS.app}>Get started <ArrowRight size={15} aria-hidden="true" /></Link>
    </>
  );
  return (
    <div className="app-shell info-shell">
      <SiteHeader nav={nav} actions={actions} />
      <main id="main-content" className="info-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
