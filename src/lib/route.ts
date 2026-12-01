// A tiny path router for the app and its information pages. No dependency: the app has four addresses.
// Pure helpers live here so they are easy to test; the browser wiring is in src/components/Link.tsx.

export type PageId = 'app' | 'about' | 'privacy' | 'terms';

export const PAGE_PATHS: Record<PageId, string> = {
  app: '/',
  about: '/about',
  privacy: '/privacy',
  terms: '/terms',
};

export const PAGE_TITLES: Record<PageId, string> = {
  app: 'CareerPilot — Job Radar',
  about: 'About CareerPilot — Job Radar',
  privacy: 'Privacy Policy — CareerPilot Job Radar',
  terms: 'Terms of Service — CareerPilot Job Radar',
};

export const PAGE_DESCRIPTIONS: Record<PageId, string> = {
  app: 'Find relevant job opportunities, understand why they match, and track applications — with your career profile stored locally.',
  about: 'CareerPilot helps job seekers find fresh openings, understand their fit, and manage every application, with the career profile kept on their own device.',
  privacy: 'What CareerPilot stores on your device, what it sends to its servers and AI providers, and how you can export or delete your data.',
  terms: 'The terms for using CareerPilot Job Radar, including acceptable use, AI-generated content and limits of liability.',
};

/** Which page an address belongs to. Case, a trailing slash, and any query or hash do not matter; anything unknown is the app. */
export function pageFor(pathname: string): PageId {
  const path = pathname.split(/[?#]/)[0].toLowerCase().replace(/\/+$/, '') || '/';
  const found = (Object.keys(PAGE_PATHS) as PageId[]).find((id) => PAGE_PATHS[id] === path);
  return found ?? 'app';
}

/** The pages that explain the product and its rules (everything except the app itself). */
export const INFO_PAGES: { id: Exclude<PageId, 'app'>; label: string; path: string }[] = [
  { id: 'about', label: 'About', path: PAGE_PATHS.about },
  { id: 'privacy', label: 'Privacy Policy', path: PAGE_PATHS.privacy },
  { id: 'terms', label: 'Terms of Service', path: PAGE_PATHS.terms },
];

/** When the privacy policy and the terms were last changed. Update it whenever their wording changes. */
export const LEGAL_UPDATED = '2026-12-01';

/** "2026-12-01" -> "1 December 2026", the same in every time zone. */
export function longDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Where the source code lives, and where questions about privacy or the terms can be sent. */
export const REPO_URL = 'https://github.com/creatoropener/CareerPilot';
export const CONTACT_URL = `${REPO_URL}/issues`;
