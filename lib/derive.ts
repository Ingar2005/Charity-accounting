import type { Campaign, Donation, Expense } from './types';

export interface CampaignTotals {
  paid: number;
  pending: number;
  expenseTotal: number;
  balance: number;
}

export function computeCampaignTotals(campaignId: string, donations: Donation[], expenses: Expense[]): CampaignTotals {
  const paid = donations
    .filter((d) => d.campaignId === campaignId && d.status === 'paid')
    .reduce((a, d) => a + d.amount, 0);
  const pending = donations
    .filter((d) => d.campaignId === campaignId && d.status === 'pending')
    .reduce((a, d) => a + d.amount, 0);
  const expenseTotal = expenses.filter((e) => e.campaignId === campaignId).reduce((a, e) => a + e.amount, 0);
  const balance = paid - expenseTotal;
  return { paid, pending, expenseTotal, balance };
}

export function balanceColor(balance: number): string {
  if (balance > 0) return 'oklch(0.5 0.15 145)';
  if (balance < 0) return 'oklch(0.55 0.17 25)';
  return '#1c1b19';
}

export function sortByDateDesc<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function visibleCampaigns(campaigns: Campaign[], showArchived: boolean): Campaign[] {
  return campaigns.filter((c) => showArchived || !c.archived);
}
