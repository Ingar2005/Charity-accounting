import type { CSSProperties, ReactNode } from 'react';

const VARIANTS: Record<string, CSSProperties> = {
  paid: { background: 'oklch(0.58 0.12 150 / .15)', color: 'oklch(0.35 0.12 150)' },
  active: { background: 'oklch(0.58 0.12 150 / .15)', color: 'oklch(0.35 0.12 150)' },
  pending: { background: 'oklch(0.7 0.14 75 / .2)', color: 'oklch(0.4 0.14 75)' },
  neutral: { background: 'rgba(28,27,25,.08)', color: 'rgba(28,27,25,.6)' },
};

export default function Pill({ variant, children }: { variant: keyof typeof VARIANTS; children: ReactNode }) {
  return (
    <span
      style={{
        fontSize: 12,
        fontWeight: 600,
        padding: '3px 10px',
        borderRadius: 999,
        ...VARIANTS[variant],
      }}
    >
      {children}
    </span>
  );
}
