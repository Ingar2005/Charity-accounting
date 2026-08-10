'use client';

import type { ActivityLogEntry, Campaign, Donation, Donor } from '@/lib/types';
import { donorName, fmtMoney, fmtTs } from '@/lib/format';
import { sortByDateDesc } from '@/lib/derive';

export default function DonorHistoryDrawer({
  donor,
  donations,
  campaigns,
  activityLog,
  onClose,
}: {
  donor: Donor;
  donations: Donation[];
  campaigns: Campaign[];
  activityLog: ActivityLogEntry[];
  onClose: () => void;
}) {
  const history = sortByDateDesc(donations.filter((d) => d.donorId === donor.id));
  const log = activityLog.filter((l) => l.donorId === donor.id);
  const campaignName = (id: string) => campaigns.find((c) => c.id === id)?.name ?? 'Unknown campaign';

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(20,18,15,.4)', display: 'flex', justifyContent: 'flex-end', zIndex: 60 }}
      onClick={onClose}
    >
      <div style={{ background: '#fff', width: 420, height: '100vh', overflow: 'auto', padding: 32 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <h2 style={{ fontSize: 19, fontWeight: 600, margin: 0 }}>{donorName(donor)}</h2>
          <button onClick={onClose} style={{ border: 'none', background: 'transparent', fontSize: 20, color: 'rgba(28,27,25,.5)', lineHeight: 1 }}>
            &times;
          </button>
        </div>
        <div style={{ fontSize: 13, color: 'rgba(28,27,25,.55)', marginBottom: 24 }}>
          {donor.email} &middot; {donor.phone}
        </div>

        <h3 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '.04em', color: 'rgba(28,27,25,.5)', marginBottom: 10 }}>Donations</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 28 }}>
          {history.map((d) => (
            <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, borderBottom: '1px solid rgba(28,27,25,.07)', paddingBottom: 8 }}>
              <span>{campaignName(d.campaignId)} &middot; {new Date(d.date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              <span style={{ fontWeight: 600 }}>{fmtMoney(d.amount)}</span>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '.04em', color: 'rgba(28,27,25,.5)', marginBottom: 10 }}>Activity log</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {log.map((l) => (
            <div key={l.id} style={{ fontSize: 13 }}>
              <div>{l.text}</div>
              <div style={{ color: 'rgba(28,27,25,.45)', fontSize: 12, marginTop: 1 }}>{fmtTs(l.ts)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
