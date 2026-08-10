export type PaymentMethod = 'Bank transfer' | 'Cash' | 'Card' | 'Cheque' | 'Online' | 'Other';
export type DonationStatus = 'pending' | 'paid';

export interface Donor {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  deleted: boolean;
  createdAt: number;
}

export interface Campaign {
  id: string;
  name: string;
  description: string;
  target: number;
  archived: boolean;
  createdAt: number;
}

export interface Donation {
  id: string;
  donorId: string;
  campaignId: string;
  amount: number;
  status: DonationStatus;
  date: string; // ISO yyyy-mm-dd
  paymentMethod: PaymentMethod | string;
  transactionId: string;
}

export interface Expense {
  id: string;
  campaignId: string;
  description: string;
  amount: number;
  date: string; // ISO yyyy-mm-dd
  transactionId: string;
  proofFileName: string;
  proofDataUrl?: string;
}

export interface ActivityLogEntry {
  id: string;
  donorId: string;
  ts: number;
  text: string;
}

export type View = 'campaigns' | 'donors' | 'donations' | 'expenses';

export interface CharityData {
  donors: Donor[];
  campaigns: Campaign[];
  donations: Donation[];
  expenses: Expense[];
  activityLog: ActivityLogEntry[];
}

export interface DonorForm {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface CampaignForm {
  name: string;
  description: string;
  target: string;
}

export interface DonationForm {
  donorId: string;
  donorQuery: string;
  campaignId: string;
  campaignQuery: string;
  amount: string;
  paymentMethod: string;
  transactionId: string;
  status: DonationStatus;
  date: string;
}

export interface ExpenseForm {
  campaignId: string;
  campaignQuery: string;
  description: string;
  amount: string;
  transactionId: string;
  proofFileName: string;
  proofDataUrl: string;
  proofIsImage: boolean;
  date: string;
}

export type ModalState =
  | { type: 'donor'; mode: 'add' | 'edit'; id?: string; form: DonorForm }
  | { type: 'campaign'; mode: 'add' | 'edit'; id?: string; form: CampaignForm }
  | { type: 'donation'; mode: 'add' | 'edit'; id?: string; donorOpen: boolean; campaignOpen: boolean; form: DonationForm }
  | { type: 'expense'; mode: 'add' | 'edit'; id?: string; campaignOpen: boolean; form: ExpenseForm };

export interface ConfirmModalState {
  message: string;
  onYes: () => void;
}

export interface ProofPreviewState {
  name: string;
  url: string;
  isImage: boolean;
  isPdf: boolean;
  isOther: boolean;
}

export type Density = 'comfortable' | 'compact';
export type CampaignLayout = 'cards' | 'table';

export interface AppSettings {
  accent: string;
  density: Density;
  campaignLayout: CampaignLayout;
}
