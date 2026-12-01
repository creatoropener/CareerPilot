import { describe, expect, it } from 'vitest';
import { INFO_PAGES, LEGAL_UPDATED, PAGE_DESCRIPTIONS, PAGE_PATHS, PAGE_TITLES, longDate, pageFor } from '../src/lib/route';
import { STORAGE_PREFIX, clearCareerPilotData } from '../src/lib/privacy';

describe('pageFor', () => {
  it('maps the four addresses', () => {
    expect(pageFor('/')).toBe('app');
    expect(pageFor('/about')).toBe('about');
    expect(pageFor('/privacy')).toBe('privacy');
    expect(pageFor('/terms')).toBe('terms');
  });
  it('ignores case, a trailing slash, a query and a hash', () => {
    expect(pageFor('/About/')).toBe('about');
    expect(pageFor('/PRIVACY?deleted=1')).toBe('privacy');
    expect(pageFor('/terms#liability')).toBe('terms');
    expect(pageFor('')).toBe('app');
  });
  it('treats anything unknown as the app, never as an information page', () => {
    for (const path of ['/nope', '/about/team', '/privacy-policy', '/api/search-jobs', '//about']) expect(pageFor(path)).toBe('app');
  });
});

describe('page metadata', () => {
  it('has a title, a description and a path for every page, and the info list matches', () => {
    for (const id of Object.keys(PAGE_PATHS) as (keyof typeof PAGE_PATHS)[]) {
      expect(PAGE_TITLES[id]).toMatch(/CareerPilot/);
      expect(PAGE_DESCRIPTIONS[id].length).toBeGreaterThan(40);
      expect(PAGE_DESCRIPTIONS[id].length).toBeLessThan(200);
    }
    expect(INFO_PAGES.map((page) => page.path)).toEqual(['/about', '/privacy', '/terms']);
    expect(new Set(Object.values(PAGE_TITLES)).size).toBe(4);
  });
});

describe('longDate', () => {
  it('writes the legal date in words, in any time zone', () => {
    expect(longDate('2026-12-01')).toBe('1 December 2026');
    expect(longDate(LEGAL_UPDATED)).toMatch(/^\d{1,2} [A-Z][a-z]+ \d{4}$/);
    expect(longDate('not a date')).toBe('not a date');
  });
});

describe('clearCareerPilotData', () => {
  function fakeStorage(initial: Record<string, string>) {
    const data = new Map(Object.entries(initial));
    return {
      data,
      get length() { return data.size; },
      key: (index: number) => [...data.keys()][index] ?? null,
      removeItem: (key: string) => { data.delete(key); },
    };
  }
  it('removes only CareerPilot keys', () => {
    const storage = fakeStorage({
      [`${STORAGE_PREFIX}job-radar.profile.v1`]: '{}',
      [`${STORAGE_PREFIX}job-radar.saved-jobs.v1`]: '[]',
      [`${STORAGE_PREFIX}job-radar.cover-letters.v1`]: '{}',
      theme: 'dark',
      'other-app.careerpilot.x': '1',
    });
    expect(clearCareerPilotData(storage)).toBe(3);
    expect([...storage.data.keys()].sort()).toEqual(['other-app.careerpilot.x', 'theme']);
    expect(clearCareerPilotData(storage)).toBe(0);
  });
});

import { exportCareerPilotData } from '../src/lib/privacy';

describe('exportCareerPilotData', () => {
  it('collects only CareerPilot keys, parsing JSON and keeping plain text', () => {
    const values: Record<string, string> = { 'careerpilot.a': '{"x":1}', 'careerpilot.name': 'Tab', theme: 'dark' };
    const keys = Object.keys(values);
    const storage = { length: keys.length, key: (index: number) => keys[index] ?? null, getItem: (key: string) => values[key] ?? null };
    const result = exportCareerPilotData(storage, new Date('2026-12-01T00:00:00Z'));
    expect(result.data).toEqual({ 'careerpilot.a': { x: 1 }, 'careerpilot.name': 'Tab' });
    expect(result.exportedAt).toBe('2026-12-01T00:00:00.000Z');
  });
});
