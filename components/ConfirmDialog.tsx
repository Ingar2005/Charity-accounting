'use client';

export default function ConfirmDialog({ message, onCancel, onAccept }: { message: string; onCancel: () => void; onAccept: () => void }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(20,18,15,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 90 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: 26, width: 360, boxShadow: '0 24px 60px rgba(0,0,0,.25)' }}>
        <div style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 22 }}>{message}</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button onClick={onCancel} style={{ border: '1px solid rgba(28,27,25,.15)', background: 'transparent', fontWeight: 600, fontSize: 14, padding: '9px 16px', borderRadius: 6 }}>
            No
          </button>
          <button onClick={onAccept} style={{ background: 'oklch(0.55 0.17 25)', color: '#fff', border: 'none', fontWeight: 600, fontSize: 14, padding: '9px 16px', borderRadius: 6 }}>
            Yes, delete
          </button>
        </div>
      </div>
    </div>
  );
}
