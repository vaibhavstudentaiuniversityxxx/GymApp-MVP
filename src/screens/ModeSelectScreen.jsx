import React from 'react';
import { History, Sparkles } from 'lucide-react';
import ThemeVoiceBar from '../components/ThemeVoiceBar';
import GymInstruments3D from '../components/GymInstruments3D';

/**
 * Mode Chooser shown right after Login or Demo:
 * - Modern: Full Gym Book experience with cloud buttons, money tracker, exercises, send modal.
 * - Old 1990s: Original 5-screen wireframe MVP.
 */
export default function ModeSelectScreen({
  currentUser,
  theme,
  onChangeTheme,
  voiceIndex,
  onChangeVoice,
  onSelectMode,
  onLogout,
}) {
  return (
    <div className="app-shell" style={{ justifyContent: 'center', padding: 16 }}>
      <ThemeVoiceBar
        theme={theme}
        onChangeTheme={onChangeTheme}
        voiceIndex={voiceIndex}
        onChangeVoice={onChangeVoice}
      />
      <GymInstruments3D />
      <div className="card" style={{ textAlign: 'center', padding: '24px 16px' }}>
        <h2 className="section-title" style={{ fontSize: '1.35rem' }}>
          Hello, {currentUser?.name || 'Guest'}!
        </h2>
        <p className="muted" style={{ marginBottom: 20 }}>
          Choose which version of <strong>Gym Book</strong> you want to open:
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ padding: '14px 16px', fontSize: '1rem' }}
            onClick={() => onSelectMode('modern')}
          >
            <Sparkles size={20} />
            Modern Gym Book (All Features)
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '14px 16px', fontSize: '1rem', width: '100%' }}
            onClick={() => onSelectMode('old1990s')}
          >
            <History size={20} />
            Old 1990s (Original 5-Screen Wireframe)
          </button>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          style={{ marginTop: 18 }}
          onClick={onLogout}
        >
          Switch Account / Back to Welcome
        </button>
      </div>
    </div>
  );
}
