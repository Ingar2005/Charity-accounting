'use client';

import type { Campaign, Density, Donation, Donor } from '@/lib/types';
import { donorName, fmtDate, fmtMoney } from '@/lib/format';
import { sortByDateDesc } from '@/lib/derive';
import Pill from './ui/Pill';
import { dangerLinkStyle, mutedLinkStyle } from './ui/styles';

export default function DonationsView({
  donations,
  donors,
  campaigns,
  onAdd,
  onEdit,
  onDelete,
  onToggleStatus,
  accent,
  density,
}: {
  donations: Donation[];
  donors: Donor[];
  campaigns: Campaign[];
  onAdd: () => void;
  onEdit: (d: Donation) => void;
  onDelete: (d: Donation) => void;
  onToggleStatus: (d: Donation) => void;
  accent: string;
  density: Density;
}) {
  const tdPad = density === 'compact' ? '7px 12px' : '13px 12px';
  const sorted = sortByDateDesc(donations);
  const donorLabel = (id: string) => { const d = donors.find((x) => x.id === id); return d ? donorName(d) : 'Unknown donor'; };
  const campaignLabel = (id: string) => campaigns.find((c) => c.id === id)?.name ?? 'Unknown campaign';

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>Donations</h1>
        <button onClick={onAdd} style={{ background: accent, color: '#fff', border: 'none', fontWeight: 600, fontSize: 14, padding: '11px 18px', borderRadius: 7 }}>
          Add donation
        </button>
      </div>
      <table>
        <thead>
          <tr><th>Donor</th><th>Campaign</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th><th></th></tr>
        </thead>
        <tbody>
          {sorted.map((d) => (
            <tr key={d.id}>
              <td style={{ padding: tdPad }}>{donorLabel(d.donorId)}</td>
              <td style={{ padding: tdPad }}>{campaignLabel(d.campaignId)}</td>
              <td style={{ padding: tdPad }}>{fmtMoney(d.amount)}</td>
              <td style={{ padding: tdPad }}>{d.paymentMethod || '—'}</td>
              <td style={{ padding: tdPad }}>
                {d.status === 'paid' ? <Pill variant="paid">Paid</Pill> : <Pill variant="pending">Pending</Pill>}
              </td>
              <td style={{ padding: tdPad }}>{fmtDate(d.date)}</td>
              <td style={{ padding: tdPad, textAlign: 'right', whiteSpace: 'nowrap' }}>
                <button onClick={() => onToggleStatus(d)} style={{ border: 'none', background: 'transparent', color: accent, fontSize: 13, fontWeight: 600, marginRight: 12 }}>
                  {d.status === 'paid' ? 'Mark pending' : 'Mark paid'}
                </button>
                <button onClick={() => onEdit(d)} style={{ ...mutedLinkStyle, marginRight: 12 }}>Edit</button>
                <button onClick={() => onDelete(d)} style={dangerLinkStyle}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
