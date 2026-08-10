'use client';

import type { Campaign, CampaignLayout, Density, Donation, Expense } from '@/lib/types';
import { fmtMoney } from '@/lib/format';
import { computeCampaignTotals, balanceColor, visibleCampaigns } from '@/lib/derive';
import Pill from './ui/Pill';
import { ghostButtonStyle } from './ui/styles';

export default function CampaignsListView({
  campaigns,
  donations,
  expenses,
  showArchived,
  onToggleShowArchived,
  onAddCampaign,
  onOpenCampaign,
  onEditCampaign,
  onArchiveToggle,
  onAddDonation,
  onAddExpense,
  accent,
  density,
  layout,
}: {
  campaigns: Campaign[];
  donations: Donation[];
  expenses: Expense[];
  showArchived: boolean;
  onToggleShowArchived: () => void;
  onAddCampaign: () => void;
  onOpenCampaign: (c: Campaign) => void;
  onEditCampaign: (c: Campaign) => void;
  onArchiveToggle: (c: Campaign) => void;
  onAddDonation: (campaignId: string) => void;
  onAddExpense: (campaignId: string) => void;
  accent: string;
  density: Density;
  layout: CampaignLayout;
}) {
  const list = visibleCampaigns(campaigns, showArchived);
  const tdPad = density === 'compact' ? '7px 12px' : '13px 12px';
  const cardPad = density === 'compact' ? 16 : 22;
  const cardGap = density === 'compact' ? 14 : 20;

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>Campaigns</h1>
          <label style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 10, fontSize: 13, color: 'rgba(28,27,25,.6)' }}>
            <input type="checkbox" checked={showArchived} onChange={onToggleShowArchived} />
            Show archived
          </label>
        </div>
        <button onClick={onAddCampaign} style={{ background: accent, color: '#fff', border: 'none', fontWeight: 600, fontSize: 14, padding: '11px 18px', borderRadius: 7 }}>
          Add campaign
        </button>
      </div>

      {layout === 'cards' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: cardGap }}>
          {list.map((c) => {
            const t = computeCampaignTotals(c.id, donations, expenses);
            return (
              <div key={c.id} style={{ background: '#fff', border: '1px solid rgba(28,27,25,.09)', borderRadius: 12, padding: cardPad, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 600, cursor: 'pointer' }} onClick={() => onOpenCampaign(c)}>
                      {c.name}
                    </div>
                    <div style={{ fontSize: 13, color: 'rgba(28,27,25,.55)', marginTop: 4 }}>{c.description}</div>
                  </div>
                  {c.archived && <Pill variant="neutral">Archived</Pill>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <StatBlock label="Target" value={fmtMoney(c.target)} />
                  <StatBlock label="Raised (paid)" value={fmtMoney(t.paid)} />
                  <StatBlock label="Raised (with pending)" value={fmtMoney(t.paid + t.pending)} />
                  <StatBlock label="Expenses" value={fmtMoney(t.expenseTotal)} />
                  <div style={{ gridColumn: '1 / -1' }}>
                    <StatBlock label="Balance" value={fmtMoney(t.balance)} color={balanceColor(t.balance)} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', borderTop: '1px solid rgba(28,27,25,.07)', paddingTop: 14 }}>
                  <button onClick={() => onAddDonation(c.id)} style={ghostButtonStyle}>+ Donation</button>
                  <button onClick={() => onAddExpense(c.id)} style={ghostButtonStyle}>+ Expense</button>
                  <button onClick={() => onEditCampaign(c)} style={ghostButtonStyle}>Edit</button>
                  <button onClick={() => onArchiveToggle(c)} style={{ ...ghostButtonStyle, marginLeft: 'auto' }}>
                    {c.archived ? 'Unarchive' : 'Archive'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Target</th>
              <th>Raised (paid)</th>
              <th>Expenses</th>
              <th>Balance</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => {
              const t = computeCampaignTotals(c.id, donations, expenses);
              return (
                <tr key={c.id}>
                  <td style={{ padding: tdPad, fontWeight: 600, cursor: 'pointer' }} onClick={() => onOpenCampaign(c)}>
                    {c.name} {c.archived && <span style={{ marginLeft: 6 }}><Pill variant="neutral">Archived</Pill></span>}
                  </td>
                  <td style={{ padding: tdPad }}>{fmtMoney(c.target)}</td>
                  <td style={{ padding: tdPad }}>{fmtMoney(t.paid)}</td>
                  <td style={{ padding: tdPad }}>{fmtMoney(t.expenseTotal)}</td>
                  <td style={{ padding: tdPad, fontWeight: 600, color: balanceColor(t.balance) }}>{fmtMoney(t.balance)}</td>
                  <td style={{ padding: tdPad, textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <button onClick={() => onAddDonation(c.id)} style={{ ...ghostButtonStyle, border: 'none', color: accent, marginRight: 10 }}>+ Donation</button>
                    <button onClick={() => onAddExpense(c.id)} style={{ ...ghostButtonStyle, border: 'none', color: accent, marginRight: 10 }}>+ Expense</button>
                    <button onClick={() => onEditCampaign(c)} style={{ ...ghostButtonStyle, border: 'none', color: 'rgba(28,27,25,.6)', marginRight: 10 }}>Edit</button>
                    <button onClick={() => onArchiveToggle(c)} style={{ ...ghostButtonStyle, border: 'none', color: 'rgba(28,27,25,.6)' }}>
                      {c.archived ? 'Unarchive' : 'Archive'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}

function StatBlock({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'rgba(28,27,25,.5)', textTransform: 'uppercase', letterSpacing: '.03em' }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 600, marginTop: 2, color }}>{value}</div>
    </div>
  );
}
