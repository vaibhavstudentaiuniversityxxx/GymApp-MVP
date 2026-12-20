import React from 'react';
import { Palette, Volume2 } from 'lucide-react';
import { VOICE_NAMES } from '../utils/sound';

export const ALL_THEMES = [
  { id: 'professional', label: 'Professional (Default)' },
  { id: 'dark', label: 'Dark Mode' },
  { id: 'cute', label: 'Cute Version' },
  { id: 'retro', label: 'Retro Version' },
  { id: 'original', label: 'Original Version' },
  { id: 'cyber', label: 'Cyber Neon' },
  { id: 'forest', label: 'Forest Zen' },
  { id: 'gta', label: 'Game: GTA San Andreas' },
  { id: 'prince', label: 'Game: Prince of Persia' },
  { id: 'subway', label: 'Game: Subway Surfers' },
  { id: 'templerun', label: 'Game: Temple Run' },
  { id: 'godofwar', label: 'Game: God of War' },
  { id: 'oceanic', label: 'Palette: Oceanic (5)' },
  { id: 'sunset', label: 'Palette: Sunset (5)' },
  { id: 'berry', label: 'Palette: Berry (5)' },
  { id: 'minty', label: 'Palette: Minty (5)' },
  { id: 'slategold', label: 'Palette: Slate Gold (5)' },
];

export default function ThemeVoiceBar({ theme, onChangeTheme, voiceIndex, onChangeVoice }) {
  return (
    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.78rem' }}>
        <Palette size={14} />
        <select
          aria-label="Theme"
          value={theme}
          onChange={(e) => onChangeTheme(e.target.value)}
          style={{
            padding: '5px 8px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--surface-muted)',
            color: 'var(--text)',
            fontSize: '0.78rem',
            fontWeight: 600,
          }}
        >
          {ALL_THEMES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </label>

      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.78rem' }}>
        <Volume2 size={14} />
        <select
          aria-label="Click Voice"
          value={voiceIndex}
          onChange={(e) => onChangeVoice(Number(e.target.value))}
          style={{
            padding: '5px 8px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--surface-muted)',
            color: 'var(--text)',
            fontSize: '0.78rem',
            fontWeight: 600,
          }}
        >
          {VOICE_NAMES.map((name, idx) => (
            <option key={name} value={idx}>
              Voice {idx + 1}: {name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
