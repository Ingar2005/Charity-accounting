'use client';

import { useState } from 'react';
import type { AppSettings, View } from '@/lib/types';
import { hexToRgba } from '@/lib/format';

const NAV_ITEMS: { key: View; label: string }[] = [
  { key: 'campaigns', label: 'Campaigns' },
  { key: 'donors', label: 'Donors' },
  { key: 'donations', label: 'Donations' },
  { key: 'expenses', label: 'Expenses' },
];

const ACCENT_OPTIONS = ['#3d5a99', '#2f6b4f', '#8a4a3d', '#5b4a8a'];

export default function Sidebar({
  view,
  onNav,
  accent,
  settings,
  onSettingsChange,
}: {
  view: View;
  onNav: (v: View) => void;
  accent: string;
  settings: AppSettings;
  onSettingsChange: (s: AppSettings) => void;
}) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const accentSoft = hexToRgba(accent, 0.1);

  return (
    <aside
      style={{
        width: 224,
        flex: 'none',
        background: '#fff',
        borderRight: '1px solid rgba(28,27,25,.08)',
        padding: '28px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: 30,
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(28,27,25,.4)' }}>
          Treasury
        </div>
        <div style={{ fontSize: 17, fontWeight: 600, marginTop: 5, lineHeight: 1.25 }}>Riverside Community Trust</div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = view === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onNav(item.key)}
              style={{
                textAlign: 'left',
                border: 'none',
                background: isActive ? accentSoft : 'transparent',
                color: isActive ? accent : 'rgba(28,27,25,.65)',
                fontWeight: isActive ? 600 : 500,
                fontSize: 14,
                padding: '9px 12px',
                borderRadius: 7,
              }}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative' }}>
        {settingsOpen && (
          <div
            style={{
              position: 'absolute',
              bottom: '100%',
              left: 0,
              right: 0,
              marginBottom: 8,
              background: '#fff',
              border: '1px solid rgba(28,27,25,.12)',
              borderRadius: 10,
              padding: 14,
              boxShadow: '0 10px 24px rgba(0,0,0,.12)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: 'rgba(28,27,25,.45)', marginBottom: 6 }}>
                Accent
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {ACCENT_OPTIONS.map((c) => (
                  <button
                    key={c}
                    onClick={() => onSettingsChange({ ...settings, accent: c })}
                    aria-label={c}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: c,
                      border: settings.accent === c ? '2px solid #1c1b19' : '2px solid transparent',
                      padding: 0,
                    }}
                  />
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: 'rgba(28,27,25,.45)', marginBottom: 6 }}>
                Density
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {(['comfortable', 'compact'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => onSettingsChange({ ...settings, density: d })}
                    style={{
                      flex: 1,
                      fontSize: 12,
                      fontWeight: 600,
                      padding: '6px 8px',
                      borderRadius: 6,
                      border: '1px solid rgba(28,27,25,.15)',
                      background: settings.density === d ? accentSoft : 'transparent',
                      color: settings.density === d ? accent : 'rgba(28,27,25,.7)',
                    }}
                  >
                    {d === 'comfortable' ? 'Comfortable' : 'Compact'}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: 'rgba(28,27,25,.45)', marginBottom: 6 }}>
                Campaign layout
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {(['cards', 'table'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => onSettingsChange({ ...settings, campaignLayout: l })}
                    style={{
                      flex: 1,
                      fontSize: 12,
                      fontWeight: 600,
                      padding: '6px 8px',
                      borderRadius: 6,
                      border: '1px solid rgba(28,27,25,.15)',
                      background: settings.campaignLayout === l ? accentSoft : 'transparent',
                      color: settings.campaignLayout === l ? accent : 'rgba(28,27,25,.7)',
                    }}
                  >
                    {l === 'cards' ? 'Cards' : 'Table'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        <button
          onClick={() => setSettingsOpen((v) => !v)}
          style={{
            textAlign: 'left',
            border: '1px solid rgba(28,27,25,.12)',
            background: 'transparent',
            color: 'rgba(28,27,25,.6)',
            fontWeight: 500,
            fontSize: 12,
            padding: '7px 10px',
            borderRadius: 6,
          }}
        >
          Appearance
        </button>
        <div style={{ fontSize: 11, color: 'rgba(28,27,25,.35)', lineHeight: 1.5 }}>Prototype · data saved in this browser only</div>
      </div>
    </aside>
  );
}
