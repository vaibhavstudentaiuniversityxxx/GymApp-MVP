import React from 'react';

/**
 * 7 Cartoon-Style Gym Animals (SVG) with 3D floating animations:
 * 1. Cute Crab lifting dumbbells
 * 2. Monkey bench-pressing
 * 3. Bear doing squats
 * 4. Frog doing kettlebell swings
 * 5. Penguin jumping
 * 6. Lion flexing
 * 7. Panda doing deadlifts
 */
export default function GymInstruments3D() {
  return (
    <div className="gym-3d-stage" aria-hidden="true" style={{ flexWrap: 'wrap', gap: 10 }}>
      {/* 1. Cute Crab lifting dumbbells */}
      <svg className="gym-3d-item" viewBox="0 0 80 60" width="50" height="38" title="Crab lifting dumbbells">
        <rect x="4" y="10" width="16" height="4" rx="2" fill="#334155" />
        <circle cx="6" cy="12" r="4" fill="#ef4444" />
        <circle cx="18" cy="12" r="4" fill="#ef4444" />
        <rect x="60" y="10" width="16" height="4" rx="2" fill="#334155" />
        <circle cx="62" cy="12" r="4" fill="#ef4444" />
        <circle cx="74" cy="12" r="4" fill="#ef4444" />
        <ellipse cx="40" cy="38" rx="18" ry="12" fill="#f97316" />
        <circle cx="33" cy="32" r="3" fill="#fff" />
        <circle cx="47" cy="32" r="3" fill="#fff" />
        <circle cx="33" cy="32" r="1.5" fill="#0f172a" />
        <circle cx="47" cy="32" r="1.5" fill="#0f172a" />
        <path d="M24 34 L12 16" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
        <path d="M56 34 L68 16" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
      </svg>

      {/* 2. Monkey bench-pressing */}
      <svg className="gym-3d-item gym-3d-2" viewBox="0 0 80 60" width="50" height="38" title="Monkey bench-pressing">
        <rect x="14" y="42" width="52" height="6" rx="2" fill="#475569" />
        <rect x="8" y="12" width="64" height="4" rx="2" fill="#94a3b8" />
        <rect x="6" y="6" width="6" height="16" rx="2" fill="#1d4ed8" />
        <rect x="68" y="6" width="6" height="16" rx="2" fill="#1d4ed8" />
        <circle cx="40" cy="30" r="10" fill="#92400e" />
        <circle cx="30" cy="28" r="4" fill="#d97706" />
        <circle cx="50" cy="28" r="4" fill="#d97706" />
        <circle cx="37" cy="28" r="1.5" fill="#fff" />
        <circle cx="43" cy="28" r="1.5" fill="#fff" />
        <path d="M30 34 L24 16 M50 34 L56 16" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
      </svg>

      {/* 3. Bear doing squats */}
      <svg className="gym-3d-item gym-3d-3" viewBox="0 0 60 60" width="38" height="38" title="Bear">
        <circle cx="18" cy="16" r="6" fill="#78350f" />
        <circle cx="42" cy="16" r="6" fill="#78350f" />
        <circle cx="30" cy="28" r="14" fill="#92400e" />
        <circle cx="25" cy="25" r="2" fill="#fff" />
        <circle cx="35" cy="25" r="2" fill="#fff" />
        <ellipse cx="30" cy="32" rx="5" ry="3.5" fill="#fde68a" />
      </svg>

      {/* 4. Frog with kettlebell */}
      <svg className="gym-3d-item" viewBox="0 0 60 60" width="38" height="38" title="Frog">
        <circle cx="20" cy="20" r="6" fill="#22c55e" />
        <circle cx="40" cy="20" r="6" fill="#22c55e" />
        <circle cx="20" cy="20" r="2.5" fill="#0f172a" />
        <circle cx="40" cy="20" r="2.5" fill="#0f172a" />
        <ellipse cx="30" cy="34" rx="16" ry="12" fill="#16a34a" />
        <path d="M22 36 Q30 42 38 36" stroke="#bbf7d0" strokeWidth="2.5" fill="none" />
      </svg>

      {/* 5. Penguin */}
      <svg className="gym-3d-item gym-3d-2" viewBox="0 0 60 60" width="36" height="38" title="Penguin">
        <ellipse cx="30" cy="34" rx="14" ry="18" fill="#1e293b" />
        <ellipse cx="30" cy="37" rx="9" ry="13" fill="#f8fafc" />
        <polygon points="26,24 34,24 30,30" fill="#f59e0b" />
        <circle cx="25" cy="21" r="2" fill="#fff" />
        <circle cx="35" cy="21" r="2" fill="#fff" />
      </svg>

      {/* 6. Lion */}
      <svg className="gym-3d-item gym-3d-3" viewBox="0 0 60 60" width="38" height="38" title="Lion">
        <circle cx="30" cy="30" r="20" fill="#d97706" />
        <circle cx="30" cy="30" r="13" fill="#fbbf24" />
        <circle cx="25" cy="28" r="2" fill="#0f172a" />
        <circle cx="35" cy="28" r="2" fill="#0f172a" />
        <polygon points="27,33 33,33 30,36" fill="#78350f" />
      </svg>

      {/* 7. Panda */}
      <svg className="gym-3d-item" viewBox="0 0 60 60" width="38" height="38" title="Panda">
        <circle cx="16" cy="18" r="6" fill="#0f172a" />
        <circle cx="44" cy="18" r="6" fill="#0f172a" />
        <circle cx="30" cy="32" r="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        <ellipse cx="23" cy="29" rx="4" ry="5" fill="#0f172a" />
        <ellipse cx="37" cy="29" rx="4" ry="5" fill="#0f172a" />
        <circle cx="23" cy="28" r="1.5" fill="#fff" />
        <circle cx="37" cy="28" r="1.5" fill="#fff" />
      </svg>
    </div>
  );
}
