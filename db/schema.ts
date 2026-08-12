import { bigint, boolean, doublePrecision, pgEnum, pgTable, text } from 'drizzle-orm/pg-core';

export const donationStatusEnum = pgEnum('donation_status', ['pending', 'paid']);

export const donors = pgTable('donors', {
  id: text('id').primaryKey(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email').notNull().default(''),
  phone: text('phone').notNull().default(''),
  deleted: boolean('deleted').notNull().default(false),
  createdAt: bigint('created_at', { mode: 'number' }).notNull(),
});

export const campaigns = pgTable('campaigns', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull().default(''),
  target: doublePrecision('target').notNull().default(0),
  archived: boolean('archived').notNull().default(false),
  createdAt: bigint('created_at', { mode: 'number' }).notNull(),
});

export const donations = pgTable('donations', {
  id: text('id').primaryKey(),
  donorId: text('donor_id')
    .notNull()
    .references(() => donors.id, { onDelete: 'cascade' }),
  campaignId: text('campaign_id')
    .notNull()
    .references(() => campaigns.id, { onDelete: 'cascade' }),
  amount: doublePrecision('amount').notNull(),
  status: donationStatusEnum('status').notNull().default('pending'),
  // Stored as an ISO yyyy-mm-dd string (not a native date type) to match the
  // app's existing date handling and avoid timezone-conversion surprises.
  date: text('date').notNull(),
  paymentMethod: text('payment_method').notNull().default('Bank transfer'),
  transactionId: text('transaction_id').notNull().default(''),
});

export const expenses = pgTable('expenses', {
  id: text('id').primaryKey(),
  campaignId: text('campaign_id')
    .notNull()
    .references(() => campaigns.id, { onDelete: 'cascade' }),
  description: text('description').notNull().default(''),
  amount: doublePrecision('amount').notNull(),
  date: text('date').notNull(),
  transactionId: text('transaction_id').notNull().default(''),
  proofFileName: text('proof_file_name').notNull().default(''),
  // MVP parity with the original prototype: proof files are stored inline as
  // base64 data URLs. Fine for small receipts; for real-world file sizes this
  // should move to Vercel Blob (or S3) with just the URL stored here instead.
  proofDataUrl: text('proof_data_url'),
});

export const activityLog = pgTable('activity_log', {
  id: text('id').primaryKey(),
  donorId: text('donor_id')
    .notNull()
    .references(() => donors.id, { onDelete: 'cascade' }),
  ts: bigint('ts', { mode: 'number' }).notNull(),
  text: text('text').notNull(),
});
