'use client';

import type { Campaign, Donor, ModalState } from '@/lib/types';
import { donorName, fuzzy } from '@/lib/format';
import { inputStyle, labelStyle, modalOverlayStyle, autocompleteListStyle, autocompleteOptionStyle } from './ui/styles';

const PAYMENT_METHODS = ['Bank transfer', 'Cash', 'Card', 'Cheque', 'Online', 'Other'];

export interface RecordModalActions {
  closeModal: () => void;
  saveModalForm: () => void;

  setDonorField: (field: 'firstName' | 'lastName' | 'phone' | 'email', value: string) => void;
  setCampaignField: (field: 'name' | 'description' | 'target', value: string) => void;
  setDonationField: (field: 'amount' | 'status' | 'date' | 'paymentMethod' | 'transactionId', value: string) => void;
  setExpenseField: (field: 'description' | 'amount' | 'date' | 'transactionId', value: string) => void;
  onExpenseProofChange: (file: File | null) => void;
  onViewModalProof: () => void;

  onDonorQueryChange: (value: string) => void;
  onDonorInputFocus: () => void;
  onDonorInputBlur: () => void;
  selectDonorOption: (d: Donor) => void;

  onCampaignQueryChange: (value: string) => void;
  onCampaignInputFocus: () => void;
  onCampaignInputBlur: () => void;
  selectCampaignOption: (c: Campaign) => void;
}

export default function RecordModal({
  modal,
  donors,
  campaigns,
  accent,
  actions,
}: {
  modal: ModalState;
  donors: Donor[];
  campaigns: Campaign[];
  accent: string;
  actions: RecordModalActions;
}) {
  const titles: Record<ModalState['type'], string> = {
    donor: modal.mode === 'add' ? 'Add donor' : 'Edit donor',
    campaign: modal.mode === 'add' ? 'Add campaign' : 'Edit campaign',
    donation: modal.mode === 'add' ? 'Add donation' : 'Edit donation',
    expense: modal.mode === 'add' ? 'Add expense' : 'Edit expense',
  };

  const donorOptions = modal.type === 'donation'
    ? donors.filter((d) => !d.deleted).filter((d) => fuzzy(modal.form.donorQuery, `${donorName(d)} ${d.email} ${d.phone}`)).slice(0, 8)
    : [];

  const campaignOptions = (modal.type === 'donation' || modal.type === 'expense')
    ? campaigns.filter((c) => !c.archived).filter((c) => fuzzy(modal.form.campaignQuery, c.name)).slice(0, 8)
    : [];

  return (
    <div style={modalOverlayStyle} onClick={actions.closeModal}>
      <div
        style={{ background: '#fff', borderRadius: 12, padding: 30, width: 460, maxHeight: '85vh', overflow: 'auto', boxShadow: '0 24px 60px rgba(0,0,0,.22)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 20px' }}>{titles[modal.type]}</h2>

        {modal.type === 'donor' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label style={labelStyle}>
              First name*
              <input type="text" value={modal.form.firstName} onChange={(e) => actions.setDonorField('firstName', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Last name*
              <input type="text" value={modal.form.lastName} onChange={(e) => actions.setDonorField('lastName', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Phone number
              <input type="text" value={modal.form.phone} onChange={(e) => actions.setDonorField('phone', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Email
              <input type="email" value={modal.form.email} onChange={(e) => actions.setDonorField('email', e.target.value)} style={inputStyle} />
            </label>
          </div>
        )}

        {modal.type === 'campaign' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label style={labelStyle}>
              Name
              <input type="text" value={modal.form.name} onChange={(e) => actions.setCampaignField('name', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Description
              <textarea rows={3} value={modal.form.description} onChange={(e) => actions.setCampaignField('description', e.target.value)} style={{ ...inputStyle, resize: 'vertical' }} />
            </label>
            <label style={labelStyle}>
              Target amount (£)
              <input type="number" step="0.01" min="0" value={modal.form.target} onChange={(e) => actions.setCampaignField('target', e.target.value)} style={inputStyle} />
            </label>
          </div>
        )}

        {modal.type === 'donation' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label style={{ ...labelStyle, position: 'relative' }}>
              Donor
              <input
                type="text"
                placeholder="Search by name, email or phone"
                value={modal.form.donorQuery}
                onChange={(e) => actions.onDonorQueryChange(e.target.value)}
                onFocus={actions.onDonorInputFocus}
                onBlur={actions.onDonorInputBlur}
                style={inputStyle}
              />
              {modal.donorOpen && (
                <div style={autocompleteListStyle}>
                  {donorOptions.map((d) => (
                    <div key={d.id} onMouseDown={() => actions.selectDonorOption(d)} style={autocompleteOptionStyle}>
                      {donorName(d)}{d.email ? ` · ${d.email}` : ''}
                    </div>
                  ))}
                  {donorOptions.length === 0 && <div style={{ padding: '9px 11px', fontSize: 13, color: 'rgba(28,27,25,.45)' }}>No matches</div>}
                </div>
              )}
            </label>
            <label style={{ ...labelStyle, position: 'relative' }}>
              Campaign
              <input
                type="text"
                placeholder="Search campaigns (archived hidden)"
                value={modal.form.campaignQuery}
                onChange={(e) => actions.onCampaignQueryChange(e.target.value)}
                onFocus={actions.onCampaignInputFocus}
                onBlur={actions.onCampaignInputBlur}
                style={inputStyle}
              />
              {modal.campaignOpen && (
                <div style={autocompleteListStyle}>
                  {campaignOptions.map((c) => (
                    <div key={c.id} onMouseDown={() => actions.selectCampaignOption(c)} style={autocompleteOptionStyle}>
                      {c.name}
                    </div>
                  ))}
                  {campaignOptions.length === 0 && <div style={{ padding: '9px 11px', fontSize: 13, color: 'rgba(28,27,25,.45)' }}>No matches</div>}
                </div>
              )}
            </label>
            <label style={labelStyle}>
              Amount (£)
              <input type="number" step="0.01" min="0" value={modal.form.amount} onChange={(e) => actions.setDonationField('amount', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Payment method
              <select value={modal.form.paymentMethod} onChange={(e) => actions.setDonationField('paymentMethod', e.target.value)} style={inputStyle}>
                {PAYMENT_METHODS.map((m) => (
                  <option key={m} value={m}>{m === 'Online' ? 'Online (PayPal / GoFundMe etc.)' : m}</option>
                ))}
              </select>
            </label>
            <label style={labelStyle}>
              Transaction ID
              <input type="text" placeholder="e.g. bank reference" value={modal.form.transactionId} onChange={(e) => actions.setDonationField('transactionId', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Status
              <select value={modal.form.status} onChange={(e) => actions.setDonationField('status', e.target.value)} style={inputStyle}>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
              </select>
            </label>
            <label style={labelStyle}>
              Date
              <input type="date" value={modal.form.date} onChange={(e) => actions.setDonationField('date', e.target.value)} style={inputStyle} />
            </label>
          </div>
        )}

        {modal.type === 'expense' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label style={{ ...labelStyle, position: 'relative' }}>
              Campaign
              <input
                type="text"
                placeholder="Search campaigns (archived hidden)"
                value={modal.form.campaignQuery}
                onChange={(e) => actions.onCampaignQueryChange(e.target.value)}
                onFocus={actions.onCampaignInputFocus}
                onBlur={actions.onCampaignInputBlur}
                style={inputStyle}
              />
              {modal.campaignOpen && (
                <div style={autocompleteListStyle}>
                  {campaignOptions.map((c) => (
                    <div key={c.id} onMouseDown={() => actions.selectCampaignOption(c)} style={autocompleteOptionStyle}>
                      {c.name}
                    </div>
                  ))}
                  {campaignOptions.length === 0 && <div style={{ padding: '9px 11px', fontSize: 13, color: 'rgba(28,27,25,.45)' }}>No matches</div>}
                </div>
              )}
            </label>
            <label style={labelStyle}>
              Description
              <input type="text" value={modal.form.description} onChange={(e) => actions.setExpenseField('description', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Amount (£)
              <input type="number" step="0.01" min="0" value={modal.form.amount} onChange={(e) => actions.setExpenseField('amount', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Transaction ID
              <input type="text" value={modal.form.transactionId} onChange={(e) => actions.setExpenseField('transactionId', e.target.value)} style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Proof of payment
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => actions.onExpenseProofChange(e.target.files?.[0] ?? null)}
                style={{ display: 'block', width: '100%', marginTop: 5, padding: '9px 0', border: 'none' }}
              />
              {modal.form.proofFileName && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
                  {modal.form.proofIsImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={modal.form.proofDataUrl}
                      alt={modal.form.proofFileName}
                      style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6, border: '1px solid rgba(28,27,25,.12)', cursor: 'pointer' }}
                      onClick={actions.onViewModalProof}
                    />
                  )}
                  <span style={{ fontSize: 12, color: 'rgba(28,27,25,.5)' }}>{modal.form.proofFileName}</span>
                  <button type="button" onClick={actions.onViewModalProof} style={{ border: 'none', background: 'transparent', color: accent, fontSize: 12, fontWeight: 600 }}>
                    View
                  </button>
                </div>
              )}
            </label>
            <label style={labelStyle}>
              Date
              <input type="date" value={modal.form.date} onChange={(e) => actions.setExpenseField('date', e.target.value)} style={inputStyle} />
            </label>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 26 }}>
          <button onClick={actions.closeModal} style={{ border: '1px solid rgba(28,27,25,.15)', background: 'transparent', fontWeight: 600, fontSize: 14, padding: '9px 16px', borderRadius: 6 }}>
            Cancel
          </button>
          <button onClick={actions.saveModalForm} style={{ background: accent, color: '#fff', border: 'none', fontWeight: 600, fontSize: 14, padding: '9px 18px', borderRadius: 6 }}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
