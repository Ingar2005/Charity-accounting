import type { CSSProperties } from 'react';

export const inputStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  marginTop: 5,
  padding: '9px 11px',
  border: '1px solid rgba(28,27,25,.15)',
  borderRadius: 6,
};

export const labelStyle: CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
};

export const ghostButtonStyle: CSSProperties = {
  border: '1px solid rgba(28,27,25,.15)',
  background: 'transparent',
  fontSize: 13,
  fontWeight: 600,
  padding: '7px 12px',
  borderRadius: 6,
};

export const linkButtonStyle: CSSProperties = {
  border: 'none',
  background: 'transparent',
  fontSize: 13,
  fontWeight: 600,
};

export const dangerLinkStyle: CSSProperties = {
  ...linkButtonStyle,
  color: 'oklch(0.55 0.17 25)',
};

export const mutedLinkStyle: CSSProperties = {
  ...linkButtonStyle,
  color: 'rgba(28,27,25,.6)',
};

export const cardStyle: CSSProperties = {
  background: '#fff',
  border: '1px solid rgba(28,27,25,.09)',
  borderRadius: 10,
  padding: '16px 18px',
};

export const statLabelStyle: CSSProperties = {
  fontSize: 11,
  color: 'rgba(28,27,25,.5)',
  textTransform: 'uppercase',
  letterSpacing: '.03em',
};

export const modalOverlayStyle: CSSProperties = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(20,18,15,.4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 70,
};

export const autocompleteListStyle: CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  top: '100%',
  marginTop: 2,
  background: '#fff',
  border: '1px solid rgba(28,27,25,.15)',
  borderRadius: 8,
  boxShadow: '0 10px 24px rgba(0,0,0,.12)',
  maxHeight: 200,
  overflow: 'auto',
  zIndex: 80,
};

export const autocompleteOptionStyle: CSSProperties = {
  padding: '9px 11px',
  fontSize: 13,
  fontWeight: 400,
  cursor: 'pointer',
  borderBottom: '1px solid rgba(28,27,25,.06)',
};
