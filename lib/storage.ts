// Entity data (donors/campaigns/donations/expenses) now lives in Postgres —
// see db/. This key is kept only for the per-browser Appearance preference.
export const SETTINGS_STORAGE_KEY = 'charityAcctsSettings_v1';

export function loadJSON<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function saveJSON<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable — ignore, matches prototype behaviour
  }
}
