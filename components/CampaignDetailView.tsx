'use client';

import type { Campaign, Density, Donation, Donor, Expense } from '@/lib/types';
import { fmtDate, fmtMoney } from '@/lib/format';
import { computeCampaignTotals, balanceColor, sortByDateDesc } from '@/lib/derive';
import Pill from './ui/Pill';
import StatCard from './ui/StatCard';
import { dangerLinkStyle, ghostButtonStyle, mutedLinkStyle } from './ui/styles';

export default function CampaignDetailView({
  campaign,
  donations,
  expenses,
  donors,
  onBack,
  onEdit,
  onArchiveToggle,
  onAddDonation,
  onEditDonation,
  onDeleteDonation,
  onToggleDonationStatus,
  onAddExpense,
  onEditExpense,
  onDeleteExpense,
  onViewProof,
  accent,
  density,
}: {
  campaign: Campaign;
  donations: Donation[];
  expenses: Expense[];
  donors: Donor[];
  onBack: () => void;
  onEdit: (c: Campaign) => void;
  onArchiveToggle: (c: Campaign) => void;
  onAddDonation: (campaignId: string) => void;
  onEditDonation: (d: Donation) => void;
  onDeleteDonation: (d: Donation) => void;
  onToggleDonationStatus: (d: Donation) => void;
  onAddExpense: (campaignId: string) => void;
  onEditExpense: (e: Expense) => void;
  onDeleteExpense: (e: Expense) => void;
  onViewProof: (e: Expense) => void;
  accent: string;
  density: Density;
}) {
  const tdPad = density === 'compact' ? '7px 12px' : '13px 12px';
  const t = computeCampaignTotals(campaign.id, donations, expenses);

  const campaignDonations = sortByDateDesc(donations.filter((d) => d.campaignId === campaign.id));
  const campaignExpenses = sortByDateDesc(expenses.filter((e) => e.campaignId === campaign.id));

  const donorName = (id: string) => {
    const d = donors.find((x) => x.id === id);
    return d ? `${d.firstName} ${d.lastName}`.trim() : 'Unknown donor';
  };

  return (
    <>
      <a
        href="#"
        onClick={(e) => { e.preventDefault(); onBack(); }}
        style={{ fontSize: 13, fontWeight: 600, textDecoration: 'none' }}
      >
        &larr; All campaigns
      </a>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 16, marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>{campaign.name}</h1>
          <div style={{ fontSize: 14, color: 'rgba(28,27,25,.55)', marginTop: 6 }}>{campaign.description}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flex: 'none' }}>
          <button onClick={() => onEdit(campaign)} style={{ ...ghostButtonStyle, padding: '9px 14px' }}>Edit</button>
          <button onClick={() => onArchiveToggle(campaign)} style={{ ...ghostButtonStyle, padding: '9px 14px' }}>
            {campaign.archived ? 'Unarchive' : 'Archive'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16, marginBottom: 32 }}>
        <StatCard label="Target" value={fmtMoney(campaign.target)} />
        <StatCard label="Raised (paid)" value={fmtMoney(t.paid)} />
        <StatCard label="Raised (with pending)" value={fmtMoney(t.paid + t.pending)} />
        <StatCard label="Expenses so far" value={fmtMoney(t.expenseTotal)} />
        <StatCard label="Balance" value={fmtMoney(t.balance)} valueColor={balanceColor(t.balance)} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Donations</h2>
        <button onClick={() => onAddDonation(campaign.id)} style={{ background: accent, color: '#fff', border: 'none', fontWeight: 600, fontSize: 13, padding: '8px 14px', borderRadius: 6 }}>
          + Add donation
        </button>
      </div>
      <table style={{ marginBottom: 32 }}>
        <thead>
          <tr><th>Donor</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th><th></th></tr>
        </thead>
        <tbody>
          {campaignDonations.map((d) => (
            <tr key={d.id}>
              <td style={{ padding: tdPad }}>{donorName(d.donorId)}</td>
              <td style={{ padding: tdPad }}>{fmtMoney(d.amount)}</td>
              <td style={{ padding: tdPad }}>{d.paymentMethod || '—'}</td>
              <td style={{ padding: tdPad }}>
                {d.status === 'paid' ? <Pill variant="paid">Paid</Pill> : <Pill variant="pending">Pending</Pill>}
              </td>
              <td style={{ padding: tdPad }}>{fmtDate(d.date)}</td>
              <td style={{ padding: tdPad, textAlign: 'right', whiteSpace: 'nowrap' }}>
                <button onClick={() => onToggleDonationStatus(d)} style={{ ...ghostButtonStyle, border: 'none', color: accent, marginRight: 12 }}>
                  {d.status === 'paid' ? 'Mark pending' : 'Mark paid'}
                </button>
                <button onClick={() => onEditDonation(d)} style={{ ...mutedLinkStyle, marginRight: 12 }}>Edit</button>
                <button onClick={() => onDeleteDonation(d)} style={dangerLinkStyle}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Expenses</h2>
        <button onClick={() => onAddExpense(campaign.id)} style={{ background: accent, color: '#fff', border: 'none', fontWeight: 600, fontSize: 13, padding: '8px 14px', borderRadius: 6 }}>
          + Add expense
        </button>
      </div>
      <table>
        <thead>
          <tr><th>Description</th><th>Amount</th><th>Transaction ID</th><th>Proof</th><th>Date</th><th></th></tr>
        </thead>
        <tbody>
          {campaignExpenses.map((e) => (
            <tr key={e.id}>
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
                <button onClick={() => onEditExpense(e)} style={{ ...mutedLinkStyle, marginRight: 12 }}>Edit</button>
                <button onClick={() => onDeleteExpense(e)} style={dangerLinkStyle}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
