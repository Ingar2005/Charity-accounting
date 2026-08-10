import type { CSSProperties } from 'react';
import { cardStyle, statLabelStyle } from './styles';

export default function StatCard({ label, value, valueColor, size = 22 }: { label: string; value: string; valueColor?: string; size?: number }) {
  const valueStyle: CSSProperties = { fontSize: size, fontWeight: 600, marginTop: 4, color: valueColor };
  return (
    <div style={cardStyle}>
      <div style={statLabelStyle}>{label}</div>
      <div style={valueStyle}>{value}</div>
    </div>
  );
}
