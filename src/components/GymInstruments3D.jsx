import React from 'react';

/**
 * Six custom 3D-animated SVG drawings of gym instruments:
 * 1. Dumbbell
 * 2. Kettlebell
 * 3. Barbell with Weight Plates
 * 4. Weight Plate
 * 5. Squat / Pull-up Rack
 * 6. Gym Timer / Stopwatch
 */
export default function GymInstruments3D() {
  return (
    <div className="gym-3d-stage" aria-hidden="true">
      {/* 1. Dumbbell */}
      <svg className="gym-3d-item" viewBox="0 0 80 40" width="52" height="26">
        <rect x="4" y="6" width="10" height="28" rx="3" fill="currentColor" opacity="0.85" />
        <rect x="16" y="10" width="6" height="20" rx="2" fill="currentColor" opacity="0.65" />
        <rect x="22" y="17" width="36" height="6" rx="2" fill="currentColor" opacity="0.9" />
        <rect x="58" y="10" width="6" height="20" rx="2" fill="currentColor" opacity="0.65" />
        <rect x="66" y="6" width="10" height="28" rx="3" fill="currentColor" opacity="0.85" />
      </svg>

      {/* 2. Kettlebell */}
      <svg className="gym-3d-item gym-3d-2" viewBox="0 0 60 64" width="36" height="40">
        <path d="M18 22 C18 10, 42 10, 42 22" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <circle cx="30" cy="40" r="18" fill="currentColor" opacity="0.85" />
        <circle cx="30" cy="40" r="7" fill="#ffffff" opacity="0.22" />
      </svg>

      {/* 3. Barbell with Plates */}
      <svg className="gym-3d-item gym-3d-3" viewBox="0 0 100 44" width="64" height="28">
        <rect x="2" y="19" width="96" height="6" rx="3" fill="currentColor" opacity="0.9" />
        <rect x="10" y="4" width="8" height="36" rx="3" fill="currentColor" />
        <rect x="20" y="8" width="6" height="28" rx="2" fill="currentColor" opacity="0.7" />
        <rect x="74" y="8" width="6" height="28" rx="2" fill="currentColor" opacity="0.7" />
        <rect x="82" y="4" width="8" height="36" rx="3" fill="currentColor" />
      </svg>

      {/* 4. Weight Plate */}
      <svg className="gym-3d-item" viewBox="0 0 50 50" width="34" height="34">
        <circle cx="25" cy="25" r="21" fill="none" stroke="currentColor" strokeWidth="6" opacity="0.85" />
        <circle cx="25" cy="25" r="6" fill="currentColor" opacity="0.9" />
      </svg>

      {/* 5. Squat / Pull-up Rack */}
      <svg className="gym-3d-item gym-3d-2" viewBox="0 0 60 60" width="36" height="36">
        <rect x="10" y="8" width="5" height="46" rx="2" fill="currentColor" />
        <rect x="45" y="8" width="5" height="46" rx="2" fill="currentColor" />
        <rect x="8" y="10" width="44" height="5" rx="2" fill="currentColor" opacity="0.85" />
        <rect x="6" y="48" width="14" height="5" rx="2" fill="currentColor" opacity="0.7" />
        <rect x="40" y="48" width="14" height="5" rx="2" fill="currentColor" opacity="0.7" />
      </svg>

      {/* 6. Gym Timer / Stopwatch */}
      <svg className="gym-3d-item gym-3d-3" viewBox="0 0 50 56" width="32" height="36">
        <rect x="20" y="4" width="10" height="5" rx="2" fill="currentColor" />
        <circle cx="25" cy="31" r="18" fill="none" stroke="currentColor" strokeWidth="4" />
        <line x1="25" y1="31" x2="25" y2="20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <line x1="25" y1="31" x2="33" y2="31" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
