// Browser wiring for the path router in route.ts.
import { useSyncExternalStore } from 'react';

const NAVIGATE_EVENT = 'careerpilot:navigate';

// True once the visitor has followed a link or used Back/Forward, so the first page load never steals focus.
let navigated = false;
export const hasNavigated = (): boolean => navigated;

/** Goes to another address without reloading the page. */
export function navigate(path: string): void {
  navigated = true;
  if (window.location.pathname !== path) window.history.pushState({}, '', path);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

function subscribe(onChange: () => void): () => void {
  const onPop = () => { navigated = true; onChange(); };
  window.addEventListener('popstate', onPop);
  window.addEventListener(NAVIGATE_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onPop);
    window.removeEventListener(NAVIGATE_EVENT, onChange);
  };
}

/** The current path, kept up to date when the visitor follows a link or uses the back and forward buttons. */
export const usePathname = (): string => useSyncExternalStore(subscribe, () => window.location.pathname, () => '/');
