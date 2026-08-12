'use client';

import { useCharityStore } from '@/hooks/useCharityStore';
import type { CharityData } from '@/lib/types';
import Sidebar from './Sidebar';
import CampaignsListView from './CampaignsListView';
import CampaignDetailView from './CampaignDetailView';
import DonorsView from './DonorsView';
import DonationsView from './DonationsView';
import ExpensesView from './ExpensesView';
import DonorHistoryDrawer from './DonorHistoryDrawer';
import RecordModal from './RecordModal';
import ProofPreviewModal from './ProofPreviewModal';
import ConfirmDialog from './ConfirmDialog';

export default function CharityApp({ initialData }: { initialData: CharityData }) {
  const store = useCharityStore(initialData);
  const { data, settings } = store;
  const accent = settings.accent;
  const selectedCampaign = store.selectedCampaignId ? data.campaigns.find((c) => c.id === store.selectedCampaignId) ?? null : null;
  const selectedDonor = store.selectedDonorId ? store.getDonor(store.selectedDonorId) ?? null : null;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar view={store.view} onNav={(v) => {
        if (v === 'campaigns') store.goToCampaigns();
        else if (v === 'donors') store.goToDonors();
        else if (v === 'donations') store.goToDonations();
        else store.goToExpenses();
      }} accent={accent} settings={settings} onSettingsChange={store.setSettings} />

      <main style={{ flex: 1, padding: '44px 52px', maxWidth: 1320 }}>
        {store.view === 'campaigns' && !selectedCampaign && (
          <CampaignsListView
            campaigns={data.campaigns}
            donations={data.donations}
            expenses={data.expenses}
            showArchived={store.showArchivedCampaigns}
            onToggleShowArchived={store.toggleShowArchivedCampaigns}
            onAddCampaign={store.openAddCampaignModal}
            onOpenCampaign={store.openCampaign}
            onEditCampaign={store.openEditCampaignModal}
            onArchiveToggle={store.toggleArchiveCampaign}
            onAddDonation={store.openAddDonationModal}
            onAddExpense={store.openAddExpenseModal}
            accent={accent}
            density={settings.density}
            layout={settings.campaignLayout}
          />
        )}

        {store.view === 'campaigns' && selectedCampaign && (
          <CampaignDetailView
            campaign={selectedCampaign}
            donations={data.donations}
            expenses={data.expenses}
            donors={data.donors}
            onBack={store.backToCampaigns}
            onEdit={store.openEditCampaignModal}
            onArchiveToggle={store.toggleArchiveCampaign}
            onAddDonation={store.openAddDonationModal}
            onEditDonation={store.openEditDonationModal}
            onDeleteDonation={store.deleteDonation}
            onToggleDonationStatus={store.toggleDonationStatus}
            onAddExpense={store.openAddExpenseModal}
            onEditExpense={store.openEditExpenseModal}
            onDeleteExpense={store.deleteExpense}
            onViewProof={(e) => store.openProofPreview({ name: e.proofFileName, dataUrl: e.proofDataUrl })}
            accent={accent}
            density={settings.density}
          />
        )}

        {store.view === 'donors' && (
          <DonorsView
            donors={data.donors}
            donations={data.donations}
            search={store.donorSearch}
            onSearchChange={store.setDonorSearch}
            showDeleted={store.showDeletedDonors}
            onToggleShowDeleted={store.toggleShowDeletedDonors}
            onAdd={store.openAddDonorModal}
            onEdit={store.openEditDonorModal}
            onToggleDeleted={(d) => (d.deleted ? store.restoreDonor(d) : store.softDeleteDonor(d))}
            onViewHistory={store.openDonorHistory}
            accent={accent}
            density={settings.density}
          />
        )}

        {store.view === 'donations' && (
          <DonationsView
            donations={data.donations}
            donors={data.donors}
            campaigns={data.campaigns}
            onAdd={() => store.openAddDonationModal(null)}
            onEdit={store.openEditDonationModal}
            onDelete={store.deleteDonation}
            onToggleStatus={store.toggleDonationStatus}
            accent={accent}
            density={settings.density}
          />
        )}

        {store.view === 'expenses' && (
          <ExpensesView
            expenses={data.expenses}
            campaigns={data.campaigns}
            onAdd={() => store.openAddExpenseModal(null)}
            onEdit={store.openEditExpenseModal}
            onDelete={store.deleteExpense}
            onViewProof={(e) => store.openProofPreview({ name: e.proofFileName, dataUrl: e.proofDataUrl })}
            accent={accent}
            density={settings.density}
          />
        )}
      </main>

      {selectedDonor && (
        <DonorHistoryDrawer
          donor={selectedDonor}
          donations={data.donations}
          campaigns={data.campaigns}
          activityLog={data.activityLog}
          onClose={store.closeDonorHistory}
        />
      )}

      {store.modal && (
        <RecordModal
          modal={store.modal}
          donors={data.donors}
          campaigns={data.campaigns}
          accent={accent}
          actions={{
            closeModal: store.closeModal,
            saveModalForm: store.saveModalForm,
            setDonorField: store.setDonorField,
            setCampaignField: store.setCampaignField,
            setDonationField: store.setDonationField,
            setExpenseField: store.setExpenseField,
            onExpenseProofChange: store.onExpenseProofChange,
            onViewModalProof: store.onViewModalProof,
            onDonorQueryChange: store.onDonorQueryChange,
            onDonorInputFocus: store.onDonorInputFocus,
            onDonorInputBlur: store.onDonorInputBlur,
            selectDonorOption: store.selectDonorOption,
            onCampaignQueryChange: store.onCampaignQueryChange,
            onCampaignInputFocus: store.onCampaignInputFocus,
            onCampaignInputBlur: store.onCampaignInputBlur,
            selectCampaignOption: store.selectCampaignOption,
          }}
        />
      )}

      {store.proofPreview && <ProofPreviewModal proof={store.proofPreview} onClose={store.closeProofPreview} accent={accent} />}

      {store.confirmModal && (
        <ConfirmDialog message={store.confirmModal.message} onCancel={store.cancelConfirm} onAccept={store.acceptConfirm} />
      )}
    </div>
  );
}
