import type { Donor } from './types';

export function genId(): string {
  return 'id_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function fmtMoney(n: number | string): string {
  const v = Number(n) || 0;
  return '£' + v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmtDate(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function fmtTs(ts: number): string {
  const d = new Date(ts);
  return (
    d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) +
    ' ' +
    d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  );
}

export function donorName(d: Donor | null | undefined): string {
  return d ? (d.firstName + ' ' + d.lastName).trim() : '';
}

export function hexToRgba(hex: string | undefined, a: number): string {
  const h = (hex || '#3d5a99').replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  if ([r, g, b].some((x) => isNaN(x))) return 'rgba(61,90,153,' + a + ')';
  return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
}

export function fuzzy(query: string | undefined, text: string | undefined): boolean {
  const q = (query || '').trim().toLowerCase();
  if (!q) return true;
  const t = (text || '').toLowerCase();
  return q.split(/\s+/).every((tok) => t.includes(tok));
}
