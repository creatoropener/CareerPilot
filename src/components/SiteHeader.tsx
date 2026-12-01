import type { ReactNode } from 'react';
import { Target } from 'lucide-react';
import { Link } from './Link';

interface Props {
  /** The links or buttons of the main navigation. */
  nav: ReactNode;
  /** What sits at the right-hand end of the bar. */
  actions: ReactNode;
  /** The id of the page's <main> element, so "Skip to main content" can reach it. */
  mainId?: string;
}

/** The top bar shared by the app and the information pages. */
export function SiteHeader({ nav, actions, mainId = 'main-content' }: Props) {
  return (
    <>
      <a className="skip-link" href={`#${mainId}`}>Skip to main content</a>
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark"><Target size={21} strokeWidth={2.4} /></span>
          <span>Career<span className="brand-accent">Pilot</span><small>JOB RADAR</small></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">{nav}</nav>
        <div className="topbar-right">{actions}</div>
      </header>
    </>
  );
}
