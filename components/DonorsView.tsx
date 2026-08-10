'use client';

import type { Density, Donation, Donor } from '@/lib/types';
import { donorName, fmtMoney } from '@/lib/format';
import Pill from './ui/Pill';
import { dangerLinkStyle, mutedLinkStyle } from './ui/styles';

export default function DonorsView({
  donors,
  donations,
  search,
  onSearchChange,
  showDeleted,
  onToggleShowDeleted,
  onAdd,
  onEdit,
  onToggleDeleted,
  onViewHistory,
  accent,
  density,
}: {
  donors: Donor[];
  donations: Donation[];
  search: string;
  onSearchChange: (v: string) => void;
  showDeleted: boolean;
  onToggleShowDeleted: () => void;
  onAdd: () => void;
  onEdit: (d: Donor) => void;
  onToggleDeleted: (d: Donor) => void;
  onViewHistory: (d: Donor) => void;
  accent: string;
  density: Density;
}) {
  const tdPad = density === 'compact' ? '7px 12px' : '13px 12px';
  const q = search.trim().toLowerCase();

  const filtered = donors
    .filter((d) => (showDeleted ? true : !d.deleted))
    .filter((d) => !q || donorName(d).toLowerCase().includes(q) || d.email.toLowerCase().includes(q) || d.phone.toLowerCase().includes(q));

  const totalPaidFor = (donorId: string) => donations.filter((x) => x.donorId === donorId && x.status === 'paid').reduce((a, x) => a + x.amount, 0);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>Donors</h1>
        <button onClick={onAdd} style={{ background: accent, color: '#fff', border: 'none', fontWeight: 600, fontSize: 14, padding: '11px 18px', borderRadius: 7 }}>
          Add donor
        </button>
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Search name, email or phone"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ flex: 1, maxWidth: 340, padding: '10px 12px', border: '1px solid rgba(28,27,25,.15)', borderRadius: 7 }}
        />
        <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'rgba(28,27,25,.6)' }}>
          <input type="checkbox" checked={showDeleted} onChange={onToggleShowDeleted} />
          Show deleted
        </label>
      </div>
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Phone</th><th>Total given (paid)</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {filtered.map((d) => (
            <tr key={d.id}>
              <td style={{ padding: tdPad, fontWeight: 600 }}>{donorName(d)}</td>
              <td style={{ padding: tdPad }}>{d.email}</td>
              <td style={{ padding: tdPad }}>{d.phone}</td>
              <td style={{ padding: tdPad }}>{fmtMoney(totalPaidFor(d.id))}</td>
              <td style={{ padding: tdPad }}>
                {d.deleted ? <Pill variant="neutral">Deleted</Pill> : <Pill variant="active">Active</Pill>}
              </td>
              <td style={{ padding: tdPad, textAlign: 'right', whiteSpace: 'nowrap' }}>
                <button onClick={() => onViewHistory(d)} style={{ border: 'none', background: 'transparent', color: accent, fontSize: 13, fontWeight: 600, marginRight: 12 }}>
                  History
                </button>
                <button onClick={() => onEdit(d)} style={{ ...mutedLinkStyle, marginRight: 12 }}>Edit</button>
                <button onClick={() => onToggleDeleted(d)} style={dangerLinkStyle}>{d.deleted ? 'Restore' : 'Delete'}</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
