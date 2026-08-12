'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { db } from '@/db';
import { activityLog, campaigns, donations, donors, expenses } from '@/db/schema';
import type { ActivityLogEntry, Campaign, Donation, Donor, Expense } from '@/lib/types';

// Every action mutates Postgres directly, then revalidates "/" so a fresh
// server render (e.g. a hard refresh, or a different visitor) sees the change.
// The client hook (useCharityStore) also updates its own local state
// optimistically for immediate feedback — these actions are the persistence
// half of that pair, not the source of UI updates.

export async function createDonorAction(donor: Donor) {
  await db.insert(donors).values(donor);
  revalidatePath('/');
}

export async function updateDonorAction(id: string, patch: Pick<Donor, 'firstName' | 'lastName' | 'phone' | 'email'>) {
  await db.update(donors).set(patch).where(eq(donors.id, id));
  revalidatePath('/');
}

export async function setDonorDeletedAction(id: string, deleted: boolean) {
  await db.update(donors).set({ deleted }).where(eq(donors.id, id));
  revalidatePath('/');
}

export async function createCampaignAction(campaign: Campaign) {
  await db.insert(campaigns).values(campaign);
  revalidatePath('/');
}

export async function updateCampaignAction(id: string, patch: Pick<Campaign, 'name' | 'description' | 'target'>) {
  await db.update(campaigns).set(patch).where(eq(campaigns.id, id));
  revalidatePath('/');
}

export async function setCampaignArchivedAction(id: string, archived: boolean) {
  await db.update(campaigns).set({ archived }).where(eq(campaigns.id, id));
  revalidatePath('/');
}

export async function createDonationAction(donation: Donation) {
  await db.insert(donations).values(donation);
  revalidatePath('/');
}

export async function updateDonationAction(id: string, patch: Omit<Donation, 'id'>) {
  await db.update(donations).set(patch).where(eq(donations.id, id));
  revalidatePath('/');
}

export async function deleteDonationAction(id: string) {
  await db.delete(donations).where(eq(donations.id, id));
  revalidatePath('/');
}

export async function setDonationStatusAction(id: string, status: 'pending' | 'paid') {
  await db.update(donations).set({ status }).where(eq(donations.id, id));
  revalidatePath('/');
}

export async function createExpenseAction(expense: Expense) {
  await db.insert(expenses).values(expense);
  revalidatePath('/');
}

export async function updateExpenseAction(id: string, patch: Omit<Expense, 'id'>) {
  await db.update(expenses).set(patch).where(eq(expenses.id, id));
  revalidatePath('/');
}

export async function deleteExpenseAction(id: string) {
  await db.delete(expenses).where(eq(expenses.id, id));
  revalidatePath('/');
}

export async function createActivityLogAction(entry: ActivityLogEntry) {
  await db.insert(activityLog).values(entry);
  revalidatePath('/');
}
