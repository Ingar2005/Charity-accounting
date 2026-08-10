import type { CharityData } from './types';

export function seedData(): CharityData {
  const now = Date.now();

  const donors: CharityData['donors'] = [
    { id: 'don_1', firstName: 'Margaret', lastName: 'Hale', email: 'margaret.hale@example.com', phone: '07700 900123', deleted: false, createdAt: now },
    { id: 'don_2', firstName: 'James', lastName: 'Okafor', email: 'j.okafor@example.com', phone: '07700 900456', deleted: false, createdAt: now },
    { id: 'don_3', firstName: 'Priya', lastName: 'Anand', email: 'priya.anand@example.com', phone: '07700 900789', deleted: false, createdAt: now },
    { id: 'don_4', firstName: 'Old Mill', lastName: 'Bakery', email: 'accounts@oldmillbakery.co.uk', phone: '01234 567890', deleted: false, createdAt: now },
    { id: 'don_5', firstName: 'Susan', lastName: 'Whitfield', email: 'susan.w@example.com', phone: '07700 900321', deleted: true, createdAt: now },
    { id: 'don_6', firstName: 'David', lastName: 'Chen', email: 'd.chen@example.com', phone: '07700 900654', deleted: false, createdAt: now },
  ];

  const campaigns: CharityData['campaigns'] = [
    { id: 'camp_1', name: 'Winter Shelter Fund 2026', description: 'Emergency overnight shelter beds for the winter months', target: 3000, archived: false, createdAt: now },
    { id: 'camp_2', name: 'New Community Playground', description: 'Rebuilding the playground at Elm Street park', target: 5000, archived: false, createdAt: now },
    { id: 'camp_3', name: 'Annual Gala 2026', description: 'Fundraising dinner and auction', target: 2000, archived: false, createdAt: now },
    { id: 'camp_4', name: 'Summer Food Drive 2025', description: 'Weekly food parcels for local families', target: 500, archived: true, createdAt: now },
  ];

  const donations: CharityData['donations'] = [
    { id: 'dtn_1', donorId: 'don_1', campaignId: 'camp_1', amount: 250, status: 'paid', date: '2026-01-12', paymentMethod: 'Bank transfer', transactionId: 'TX-10021' },
    { id: 'dtn_2', donorId: 'don_2', campaignId: 'camp_1', amount: 100, status: 'paid', date: '2026-01-18', paymentMethod: 'Cash', transactionId: '' },
    { id: 'dtn_3', donorId: 'don_4', campaignId: 'camp_1', amount: 500, status: 'pending', date: '2026-02-01', paymentMethod: 'Bank transfer', transactionId: 'TX-10088' },
    { id: 'dtn_4', donorId: 'don_3', campaignId: 'camp_2', amount: 75, status: 'paid', date: '2026-02-10', paymentMethod: 'Card', transactionId: 'TX-10102' },
    { id: 'dtn_5', donorId: 'don_6', campaignId: 'camp_2', amount: 150, status: 'pending', date: '2026-02-15', paymentMethod: 'Online', transactionId: 'PP-88213' },
    { id: 'dtn_6', donorId: 'don_5', campaignId: 'camp_4', amount: 60, status: 'paid', date: '2025-07-20', paymentMethod: 'Cash', transactionId: '' },
    { id: 'dtn_7', donorId: 'don_1', campaignId: 'camp_3', amount: 300, status: 'paid', date: '2026-03-01', paymentMethod: 'Cheque', transactionId: 'CHQ-441' },
    { id: 'dtn_8', donorId: 'don_2', campaignId: 'camp_3', amount: 120, status: 'pending', date: '2026-03-05', paymentMethod: 'Card', transactionId: 'TX-10199' },
    { id: 'dtn_9', donorId: 'don_4', campaignId: 'camp_2', amount: 200, status: 'paid', date: '2026-02-20', paymentMethod: 'Bank transfer', transactionId: 'TX-10145' },
  ];

  const expenses: CharityData['expenses'] = [
    { id: 'exp_1', campaignId: 'camp_1', description: 'Blankets and bedding', amount: 180, date: '2026-01-20', transactionId: 'INV-2201', proofFileName: 'receipt-blankets.pdf' },
    { id: 'exp_2', campaignId: 'camp_1', description: 'Venue heating costs', amount: 90, date: '2026-02-05', transactionId: 'INV-2214', proofFileName: '' },
    { id: 'exp_3', campaignId: 'camp_2', description: 'Timber and fixings', amount: 340, date: '2026-02-25', transactionId: 'INV-2255', proofFileName: 'receipt-timber.jpg' },
    { id: 'exp_4', campaignId: 'camp_3', description: 'Catering deposit', amount: 400, date: '2026-03-02', transactionId: 'INV-2299', proofFileName: '' },
    { id: 'exp_5', campaignId: 'camp_4', description: 'Food parcel supplies', amount: 45, date: '2025-07-25', transactionId: '', proofFileName: '' },
    { id: 'exp_6', campaignId: 'camp_2', description: 'Safety surfacing', amount: 220, date: '2026-03-10', transactionId: 'INV-2310', proofFileName: 'receipt-surfacing.pdf' },
  ];

  const activityLog: CharityData['activityLog'] = [
    { id: 'log_1', donorId: 'don_1', ts: now - 90 * 86400000, text: 'Donor created' },
    { id: 'log_2', donorId: 'don_5', ts: now - 20 * 86400000, text: 'Donor deleted' },
  ];

  return { donors, campaigns, donations, expenses, activityLog };
}
