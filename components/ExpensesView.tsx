'use client';

import type { Campaign, Density, Expense } from '@/lib/types';
import { fmtDate, fmtMoney } from '@/lib/format';
import { sortByDateDesc } from '@/lib/derive';
import { dangerLinkStyle, ghostButtonStyle, mutedLinkStyle } from './ui/styles';

export default function ExpensesView({
  expenses,
  campaigns,
  onAdd,
  onEdit,
  onDelete,
  onViewProof,
  accent,
  density,
}: {
  expenses: Expense[];
  campaigns: Campaign[];
  onAdd: () => void;
  onEdit: (e: Expense) => void;
  onDelete: (e: Expense) => void;
  onViewProof: (e: Expense) => void;
  accent: string;
  density: Density;
}) {
  const tdPad = density === 'compact' ? '7px 12px' : '13px 12px';
  const sorted = sortByDateDesc(expenses);
  const campaignLabel = (id: string) => campaigns.find((c) => c.id === id)?.name ?? 'Unknown campaign';

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>Expenses</h1>
        <button onClick={onAdd} style={{ background: accent, color: '#fff', border: 'none', fontWeight: 600, fontSize: 14, padding: '11px 18px', borderRadius: 7 }}>
          Add expense
        </button>
      </div>
      <table>
        <thead>
          <tr><th>Campaign</th><th>Description</th><th>Amount</th><th>Transaction ID</th><th>Proof</th><th>Date</th><th></th></tr>
        </thead>
        <tbody>
          {sorted.map((e) => (
            <tr key={e.id}>
              <td style={{ padding: tdPad }}>{campaignLabel(e.campaignId)}</td>
              <td style={{ padding: tdPad }}>{e.description}</td>
              <td style={{ padding: tdPad }}>{fmtMoney(e.amount)}</td>
              <td style={{ padding: tdPad }}>{e.transactionId || '—'}</td>
              <td style={{ padding: tdPad }}>
                {e.proofDataUrl ? (
                  <button onClick={() => onViewProof(e)} style={{ ...ghostButtonStyle, border: 'none', color: accent }}>View</button>
                ) : (
                  <span style={{ color: 'rgba(28,27,25,.4)' }}>—</span>
                )}
              </td>
              <td style={{ padding: tdPad }}>{fmtDate(e.date)}</td>
              <td style={{ padding: tdPad, textAlign: 'right', whiteSpace: 'nowrap' }}>
                <button onClick={() => onEdit(e)} style={{ ...mutedLinkStyle, marginRight: 12 }}>Edit</button>
                <button onClick={() => onDelete(e)} style={dangerLinkStyle}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
