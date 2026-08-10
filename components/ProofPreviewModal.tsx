'use client';

import type { ProofPreviewState } from '@/lib/types';

export default function ProofPreviewModal({ proof, onClose, accent }: { proof: ProofPreviewState; onClose: () => void; accent: string }) {
  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(20,18,15,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 95 }}
      onClick={onClose}
    >
      <div
        style={{ background: '#fff', borderRadius: 12, padding: 20, maxWidth: '80vw', maxHeight: '85vh', overflow: 'auto', boxShadow: '0 24px 60px rgba(0,0,0,.3)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{proof.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <a href={proof.url} download={proof.name} style={{ fontSize: 13, fontWeight: 600, color: accent, textDecoration: 'none' }}>
              Download
            </a>
            <button onClick={onClose} style={{ border: 'none', background: 'transparent', fontSize: 20, color: 'rgba(28,27,25,.5)', lineHeight: 1 }}>
              &times;
            </button>
          </div>
        </div>
        {proof.isImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={proof.url} alt={proof.name} style={{ maxWidth: '70vw', maxHeight: '70vh', display: 'block', borderRadius: 6 }} />
        )}
        {proof.isPdf && <iframe src={proof.url} style={{ width: '70vw', height: '70vh', border: 'none' }} title={proof.name} />}
        {proof.isOther && <div style={{ fontSize: 13, color: 'rgba(28,27,25,.6)' }}>No inline preview for this file type — use Download above.</div>}
      </div>
    </div>
  );
}
