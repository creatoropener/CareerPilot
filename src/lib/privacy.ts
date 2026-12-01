// Deleting what CareerPilot keeps in this browser. Pure apart from the Storage object it is given.

/** Every key CareerPilot writes starts with this, so nothing else on the site is touched. */
export const STORAGE_PREFIX = 'careerpilot.';

/** Removes all CareerPilot data from the given storage and returns how many items were removed. */
export function clearCareerPilotData(storage: Pick<Storage, 'length' | 'key' | 'removeItem'>): number {
  const keys: string[] = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key && key.startsWith(STORAGE_PREFIX)) keys.push(key);
  }
  for (const key of keys) storage.removeItem(key);
  return keys.length;
}

/** Everything CareerPilot keeps in the given storage, as one JSON-friendly object (values that are JSON are parsed). */
export function exportCareerPilotData(storage: Pick<Storage, 'length' | 'key' | 'getItem'>, now = new Date()): { product: string; exportedAt: string; data: Record<string, unknown> } {
  const data: Record<string, unknown> = {};
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (!key || !key.startsWith(STORAGE_PREFIX)) continue;
    const raw = storage.getItem(key);
    if (raw === null) continue;
    try { data[key] = JSON.parse(raw); } catch { data[key] = raw; }
  }
  return { product: 'CareerPilot Job Radar (all data on this device)', exportedAt: now.toISOString(), data };
}
