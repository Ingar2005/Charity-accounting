import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Charity Accounts — Riverside Community Trust',
  description: 'Treasury dashboard for tracking campaigns, donors, donations and expenses.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
