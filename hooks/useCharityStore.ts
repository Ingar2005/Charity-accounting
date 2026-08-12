'use client';

import { useEffect, useState } from 'react';
import type {
  AppSettings,
  CampaignForm,
  CharityData,
  Campaign,
  ConfirmModalState,
  Donation,
  DonationForm,
  Donor,
  DonorForm,
  Expense,
  ExpenseForm,
  ModalState,
  ProofPreviewState,
  View,
} from '@/lib/types';
import { donorName, genId, todayISO } from '@/lib/format';
import { SETTINGS_STORAGE_KEY, loadJSON, saveJSON } from '@/lib/storage';
import {
  createActivityLogAction,
  createCampaignAction,
  createDonationAction,
  createDonorAction,
  createExpenseAction,
  deleteDonationAction,
  deleteExpenseAction,
  setCampaignArchivedAction,
  setDonationStatusAction,
  setDonorDeletedAction,
  updateCampaignAction,
  updateDonationAction,
  updateDonorAction,
  updateExpenseAction,
} from '@/app/actions';

const DEFAULT_SETTINGS: AppSettings = {
  accent: '#3d5a99',
  density: 'comfortable',
  campaignLayout: 'cards',
};

// Fire a server action without blocking the (already-applied) optimistic UI
// update. On failure, surface it — the local state and the database have now
// diverged, so the safest recovery is a full reload from the DB.
function persist(action: Promise<unknown>) {
  action.catch((err) => {
    console.error(err);
    alert('Could not save that change to the database. Please refresh the page and try again.');
  });
}

export function useCharityStore(initialData: CharityData) {
  const [data, setData] = useState<CharityData>(initialData);

  const [view, setView] = useState<View>('campaigns');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null);
  const [selectedDonorId, setSelectedDonorId] = useState<string | null>(null);
  const [showArchivedCampaigns, setShowArchivedCampaigns] = useState(false);
  const [donorSearch, setDonorSearch] = useState('');
  const [showDeletedDonors, setShowDeletedDonors] = useState(false);

  const [modal, setModal] = useState<ModalState | null>(null);
  const [confirmModal, setConfirmModal] = useState<ConfirmModalState | null>(null);
  const [proofPreview, setProofPreview] = useState<ProofPreviewState | null>(null);

  // Appearance is a per-browser UI preference, not shared org data — it stays
  // in localStorage rather than the database.
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  useEffect(() => {
    setSettings((s) => ({ ...s, ...(loadJSON<AppSettings>(SETTINGS_STORAGE_KEY) ?? {}) }));
  }, []);
  useEffect(() => {
    saveJSON(SETTINGS_STORAGE_KEY, settings);
  }, [settings]);

  const getDonor = (id: string): Donor | undefined => data.donors.find((d) => d.id === id);
  const getCampaign = (id: string): Campaign | undefined => data.campaigns.find((c) => c.id === id);

  const logActivity = (donorId: string, text: string) => {
    const entry = { id: genId(), donorId, ts: Date.now(), text };
    setData((s) => ({ ...s, activityLog: [entry, ...s.activityLog] }));
    persist(createActivityLogAction(entry));
  };

  // ---------- Navigation ----------
  const goToCampaigns = () => { setView('campaigns'); setSelectedDonorId(null); };
  const goToDonors = () => { setView('donors'); setSelectedCampaignId(null); setSelectedDonorId(null); };
  const goToDonations = () => { setView('donations'); setSelectedCampaignId(null); setSelectedDonorId(null); };
  const goToExpenses = () => { setView('expenses'); setSelectedCampaignId(null); setSelectedDonorId(null); };
  const backToCampaigns = () => setSelectedCampaignId(null);

  const closeModal = () => setModal(null);
  const closeDonorHistory = () => setSelectedDonorId(null);

  const toggleShowArchivedCampaigns = () => setShowArchivedCampaigns((v) => !v);
  const toggleShowDeletedDonors = () => setShowDeletedDonors((v) => !v);

  // ---------- Confirm dialog ----------
  const askConfirm = (message: string, onYes: () => void) => setConfirmModal({ message, onYes });
  const cancelConfirm = () => setConfirmModal(null);
  const acceptConfirm = () => {
    const cm = confirmModal;
    setConfirmModal(null);
    if (cm) cm.onYes();
  };

  // ---------- Proof preview ----------
  const openProofPreview = (proof: { name: string; dataUrl?: string }) => {
    if (!proof.dataUrl) return;
    const isImage = proof.dataUrl.startsWith('data:image/');
    const isPdf = proof.dataUrl.startsWith('data:application/pdf');
    setProofPreview({ name: proof.name, url: proof.dataUrl, isImage, isPdf, isOther: !isImage && !isPdf });
  };
  const closeProofPreview = () => setProofPreview(null);
  const onViewModalProof = () => {
    if (modal?.type !== 'expense') return;
    if (!modal.form.proofDataUrl) return;
    openProofPreview({ name: modal.form.proofFileName, dataUrl: modal.form.proofDataUrl });
  };

  // ---------- Donors ----------
  const openAddDonorModal = () => setModal({ type: 'donor', mode: 'add', form: { firstName: '', lastName: '', phone: '', email: '' } });
  const openEditDonorModal = (donor: Donor) =>
    setModal({ type: 'donor', mode: 'edit', id: donor.id, form: { firstName: donor.firstName, lastName: donor.lastName, phone: donor.phone, email: donor.email } });

  const setDonorField = (field: keyof DonorForm, value: string) =>
    setModal((m) => (m && m.type === 'donor' ? { ...m, form: { ...m.form, [field]: value } } : m));

  const saveDonor = () => {
    if (modal?.type !== 'donor') return;
    const { mode, id, form } = modal;
    if (!form.firstName.trim() || !form.lastName.trim()) { alert('First and last name are required'); return; }
    if (mode === 'add') {
      const nd: Donor = { id: genId(), firstName: form.firstName.trim(), lastName: form.lastName.trim(), phone: form.phone.trim(), email: form.email.trim(), deleted: false, createdAt: Date.now() };
      setData((s) => ({ ...s, donors: [nd, ...s.donors] }));
      setModal(null);
      persist(createDonorAction(nd));
      logActivity(nd.id, 'Donor created');
    } else if (id) {
      setData((s) => ({ ...s, donors: s.donors.map((x) => (x.id === id ? { ...x, ...form } : x)) }));
      setModal(null);
      persist(updateDonorAction(id, form));
      logActivity(id, 'Details updated');
    }
  };

  const softDeleteDonor = (donor: Donor) => {
    askConfirm(`Delete ${donorName(donor)}? Their past donations will be kept.`, () => {
      setData((s) => ({ ...s, donors: s.donors.map((x) => (x.id === donor.id ? { ...x, deleted: true } : x)) }));
      persist(setDonorDeletedAction(donor.id, true));
      logActivity(donor.id, 'Donor deleted');
    });
  };
  const restoreDonor = (donor: Donor) => {
    setData((s) => ({ ...s, donors: s.donors.map((x) => (x.id === donor.id ? { ...x, deleted: false } : x)) }));
    persist(setDonorDeletedAction(donor.id, false));
    logActivity(donor.id, 'Donor restored');
  };
  const openDonorHistory = (donor: Donor) => setSelectedDonorId(donor.id);

  // ---------- Campaigns ----------
  const openAddCampaignModal = () => setModal({ type: 'campaign', mode: 'add', form: { name: '', description: '', target: '' } });
  const openEditCampaignModal = (c: Campaign) =>
    setModal({ type: 'campaign', mode: 'edit', id: c.id, form: { name: c.name, description: c.description, target: String(c.target || '') } });

  const setCampaignField = (field: keyof CampaignForm, value: string) =>
    setModal((m) => (m && m.type === 'campaign' ? { ...m, form: { ...m.form, [field]: value } } : m));

  const saveCampaign = () => {
    if (modal?.type !== 'campaign') return;
    const { mode, id, form } = modal;
    if (!form.name.trim()) { alert('Name is required'); return; }
    const target = parseFloat(form.target) || 0;
    const patch = { name: form.name.trim(), description: form.description.trim(), target };
    if (mode === 'add') {
      const nc: Campaign = { id: genId(), ...patch, archived: false, createdAt: Date.now() };
      setData((s) => ({ ...s, campaigns: [nc, ...s.campaigns] }));
      setModal(null);
      persist(createCampaignAction(nc));
    } else if (id) {
      setData((s) => ({ ...s, campaigns: s.campaigns.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
      setModal(null);
      persist(updateCampaignAction(id, patch));
    }
  };

  const toggleArchiveCampaign = (c: Campaign) => {
    const archived = !c.archived;
    setData((s) => ({ ...s, campaigns: s.campaigns.map((x) => (x.id === c.id ? { ...x, archived } : x)) }));
    setSelectedCampaignId((cur) => (cur === c.id ? null : cur));
    persist(setCampaignArchivedAction(c.id, archived));
  };
  const openCampaign = (c: Campaign) => setSelectedCampaignId(c.id);

  // ---------- Donations ----------
  const openAddDonationModal = (campaignId?: string | null) => {
    const camp = campaignId ? getCampaign(campaignId) : null;
    setModal({
      type: 'donation', mode: 'add', donorOpen: false, campaignOpen: false,
      form: { donorId: '', donorQuery: '', campaignId: campaignId || '', campaignQuery: camp ? camp.name : '', amount: '', paymentMethod: 'Bank transfer', transactionId: '', status: 'pending', date: todayISO() },
    });
  };
  const openEditDonationModal = (don: Donation) => {
    const donor = getDonor(don.donorId);
    const camp = getCampaign(don.campaignId);
    setModal({
      type: 'donation', mode: 'edit', id: don.id, donorOpen: false, campaignOpen: false,
      form: { donorId: don.donorId, donorQuery: donorName(donor), campaignId: don.campaignId, campaignQuery: camp ? camp.name : '', amount: String(don.amount), paymentMethod: don.paymentMethod || 'Bank transfer', transactionId: don.transactionId || '', status: don.status, date: don.date },
    });
  };

  const setDonationField = (field: keyof DonationForm, value: string) =>
    setModal((m) => (m && m.type === 'donation' ? { ...m, form: { ...m.form, [field]: value } } : m));

  const saveDonation = () => {
    if (modal?.type !== 'donation') return;
    const { mode, id, form } = modal;
    if (!form.donorId || !form.campaignId) { alert('Select a donor and campaign from the search results'); return; }
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) { alert('Enter a valid amount'); return; }
    const payload = { donorId: form.donorId, campaignId: form.campaignId, amount, paymentMethod: form.paymentMethod, transactionId: form.transactionId.trim(), status: form.status, date: form.date || todayISO() };
    if (mode === 'add') {
      const nd = { id: genId(), ...payload };
      setData((s) => ({ ...s, donations: [nd, ...s.donations] }));
      setModal(null);
      persist(createDonationAction(nd));
    } else if (id) {
      setData((s) => ({ ...s, donations: s.donations.map((x) => (x.id === id ? { ...x, ...payload } : x)) }));
      setModal(null);
      persist(updateDonationAction(id, payload));
    }
  };
  const deleteDonation = (don: Donation) =>
    askConfirm('Delete this donation?', () => {
      setData((s) => ({ ...s, donations: s.donations.filter((x) => x.id !== don.id) }));
      persist(deleteDonationAction(don.id));
    });
  const toggleDonationStatus = (don: Donation) => {
    const status = don.status === 'paid' ? 'pending' : 'paid';
    setData((s) => ({ ...s, donations: s.donations.map((x) => (x.id === don.id ? { ...x, status } : x)) }));
    persist(setDonationStatusAction(don.id, status));
  };

  // ---------- Expenses ----------
  const openAddExpenseModal = (campaignId?: string | null) => {
    const camp = campaignId ? getCampaign(campaignId) : null;
    setModal({
      type: 'expense', mode: 'add', campaignOpen: false,
      form: { campaignId: campaignId || '', campaignQuery: camp ? camp.name : '', description: '', amount: '', transactionId: '', proofFileName: '', proofDataUrl: '', proofIsImage: false, date: todayISO() },
    });
  };
  const openEditExpenseModal = (exp: Expense) => {
    const camp = getCampaign(exp.campaignId);
    setModal({
      type: 'expense', mode: 'edit', id: exp.id, campaignOpen: false,
      form: { campaignId: exp.campaignId, campaignQuery: camp ? camp.name : '', description: exp.description, amount: String(exp.amount), transactionId: exp.transactionId || '', proofFileName: exp.proofFileName || '', proofDataUrl: exp.proofDataUrl || '', proofIsImage: (exp.proofDataUrl || '').startsWith('data:image/'), date: exp.date },
    });
  };

  const setExpenseField = (field: keyof ExpenseForm, value: string) =>
    setModal((m) => (m && m.type === 'expense' ? { ...m, form: { ...m.form, [field]: value } } : m));

  const onExpenseProofChange = (file: File | null) => {
    if (!file) {
      setModal((m) => (m && m.type === 'expense' ? { ...m, form: { ...m.form, proofFileName: '', proofDataUrl: '', proofIsImage: false } } : m));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setModal((m) => (m && m.type === 'expense' ? { ...m, form: { ...m.form, proofFileName: file.name, proofDataUrl: String(reader.result), proofIsImage: file.type.startsWith('image/') } } : m));
    };
    reader.readAsDataURL(file);
  };

  const saveExpense = () => {
    if (modal?.type !== 'expense') return;
    const { mode, id, form } = modal;
    if (!form.campaignId) { alert('Select a campaign from the search results'); return; }
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) { alert('Enter a valid amount'); return; }
    const payload = { campaignId: form.campaignId, description: form.description.trim(), amount, transactionId: form.transactionId.trim(), proofFileName: form.proofFileName || '', proofDataUrl: form.proofDataUrl || '', date: form.date || todayISO() };
    if (mode === 'add') {
      const ne = { id: genId(), ...payload };
      setData((s) => ({ ...s, expenses: [ne, ...s.expenses] }));
      setModal(null);
      persist(createExpenseAction(ne));
    } else if (id) {
      setData((s) => ({ ...s, expenses: s.expenses.map((x) => (x.id === id ? { ...x, ...payload } : x)) }));
      setModal(null);
      persist(updateExpenseAction(id, payload));
    }
  };
  const deleteExpense = (exp: Expense) =>
    askConfirm('Delete this expense?', () => {
      setData((s) => ({ ...s, expenses: s.expenses.filter((x) => x.id !== exp.id) }));
      persist(deleteExpenseAction(exp.id));
    });

  const saveModalForm = () => {
    if (!modal) return;
    if (modal.type === 'donor') saveDonor();
    else if (modal.type === 'campaign') saveCampaign();
    else if (modal.type === 'donation') saveDonation();
    else if (modal.type === 'expense') saveExpense();
  };

  // ---------- Donor / campaign autocomplete (shared by donation + expense modals) ----------
  const onDonorQueryChange = (value: string) =>
    setModal((m) => (m && m.type === 'donation' ? { ...m, donorOpen: true, form: { ...m.form, donorQuery: value, donorId: '' } } : m));
  const onDonorInputFocus = () => setModal((m) => (m && m.type === 'donation' ? { ...m, donorOpen: true } : m));
  const onDonorInputBlur = () => {
    setTimeout(() => setModal((m) => (m && m.type === 'donation' ? { ...m, donorOpen: false } : m)), 150);
  };
  const selectDonorOption = (d: Donor) =>
    setModal((m) => (m && m.type === 'donation' ? { ...m, donorOpen: false, form: { ...m.form, donorId: d.id, donorQuery: donorName(d) } } : m));

  const onCampaignQueryChange = (value: string) =>
    setModal((m) => {
      if (!m) return m;
      if (m.type === 'donation') return { ...m, campaignOpen: true, form: { ...m.form, campaignQuery: value, campaignId: '' } };
      if (m.type === 'expense') return { ...m, campaignOpen: true, form: { ...m.form, campaignQuery: value, campaignId: '' } };
      return m;
    });
  const onCampaignInputFocus = () =>
    setModal((m) => {
      if (!m) return m;
      if (m.type === 'donation') return { ...m, campaignOpen: true };
      if (m.type === 'expense') return { ...m, campaignOpen: true };
      return m;
    });
  const onCampaignInputBlur = () => {
    setTimeout(() =>
      setModal((m) => {
        if (!m) return m;
        if (m.type === 'donation') return { ...m, campaignOpen: false };
        if (m.type === 'expense') return { ...m, campaignOpen: false };
        return m;
      }), 150);
  };
  const selectCampaignOption = (c: Campaign) =>
    setModal((m) => {
      if (!m) return m;
      if (m.type === 'donation') return { ...m, campaignOpen: false, form: { ...m.form, campaignId: c.id, campaignQuery: c.name } };
      if (m.type === 'expense') return { ...m, campaignOpen: false, form: { ...m.form, campaignId: c.id, campaignQuery: c.name } };
      return m;
    });

  return {
    data,
    view,
    selectedCampaignId,
    selectedDonorId,
    showArchivedCampaigns,
    donorSearch,
    showDeletedDonors,
    modal,
    confirmModal,
    proofPreview,
    settings,
    setSettings,
    setDonorSearch,

    getDonor,
    getCampaign,

    goToCampaigns,
    goToDonors,
    goToDonations,
    goToExpenses,
    backToCampaigns,
    closeModal,
    closeDonorHistory,
    toggleShowArchivedCampaigns,
    toggleShowDeletedDonors,

    askConfirm,
    cancelConfirm,
    acceptConfirm,

    openProofPreview,
    closeProofPreview,
    onViewModalProof,

    openAddDonorModal,
    openEditDonorModal,
    setDonorField,
    saveDonor,
    softDeleteDonor,
    restoreDonor,
    openDonorHistory,

    openAddCampaignModal,
    openEditCampaignModal,
    setCampaignField,
    saveCampaign,
    toggleArchiveCampaign,
    openCampaign,

    openAddDonationModal,
    openEditDonationModal,
    setDonationField,
    saveDonation,
    deleteDonation,
    toggleDonationStatus,

    openAddExpenseModal,
    openEditExpenseModal,
    setExpenseField,
    onExpenseProofChange,
    saveExpense,
    deleteExpense,

    saveModalForm,

    onDonorQueryChange,
    onDonorInputFocus,
    onDonorInputBlur,
    selectDonorOption,

    onCampaignQueryChange,
    onCampaignInputFocus,
    onCampaignInputBlur,
    selectCampaignOption,
  };
}

export type CharityStore = ReturnType<typeof useCharityStore>;
