import { StrictMode, Suspense, lazy, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { usePathname } from './lib/navigation';
import { PAGE_DESCRIPTIONS, PAGE_TITLES, pageFor } from './lib/route';
import type { PageId } from './lib/route';

// The information pages are small, but only people who open them need to download them.
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));

function InfoPage({ page }: { page: Exclude<PageId, 'app'> }) {
  return <Suspense fallback={<p className="page-loading" role="status">Loading…</p>}>
    {page === 'about' ? <AboutPage /> : page === 'privacy' ? <PrivacyPage /> : <TermsPage />}
  </Suspense>;
}

/**
 * Chooses between the app and the information pages. The app stays mounted (hidden) while an information page is
 * open, so a search that was running or its results are still there when the visitor comes back.
 */
function Root() {
  const pathname = usePathname();
  const page = pageFor(pathname);
  const appOpened = useRef(false);
  const appScroll = useRef(0);
  if (page === 'app') appOpened.current = true;

  useEffect(() => {
    if (page !== 'app') return undefined;
    const remember = () => { appScroll.current = window.scrollY; };
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [page]);

  useEffect(() => {
    document.title = PAGE_TITLES[page];
    document.querySelector('meta[name="description"]')?.setAttribute('content', PAGE_DESCRIPTIONS[page]);
    // Back in the app: return to where the visitor was. (The information pages position themselves.)
    if (page !== 'app') return undefined;
    const timer = window.setTimeout(() => window.scrollTo(0, appScroll.current), 0);
    return () => window.clearTimeout(timer);
  }, [page]);

  return (
    <>
      {appOpened.current && <div hidden={page !== 'app'}><App /></div>}
      {page !== 'app' && <InfoPage page={page} />}
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
