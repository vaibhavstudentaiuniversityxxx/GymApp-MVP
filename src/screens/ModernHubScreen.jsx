import React from 'react';
import { CalendarCheck, IndianRupee, User, UserPlus, Users } from 'lucide-react';

/**
 * Modern Gym Book Hub: All cloud-style buttons on one page.
 */
export default function ModernHubScreen({ membersCount, onNavigate }) {
  const cloudButtons = [
    {
      id: 'see',
      label: `See Members (${membersCount})`,
      sub: 'View, Complain, Remind, Exercise & Profile',
      icon: Users,
      accent: '#ea580c',
    },
    {
      id: 'add',
      label: 'Add Members',
      sub: 'Name, Start Day, Gender, Age & Health',
      icon: UserPlus,
      accent: '#0284c7',
    },
    {
      id: 'attendance',
      label: 'Mark Attendance',
      sub: 'Tick present, Remind & Add Exercise',
      icon: CalendarCheck,
      accent: '#059669',
    },
    {
      id: 'money',
      label: 'Track My Money',
      sub: 'Fees paid, 30-day clock & manual due edit',
      icon: IndianRupee,
      accent: '#7c3aed',
    },
    {
      id: 'profile',
      label: 'Profile',
      sub: 'Full report, Rules, Exercise & Send',
      icon: User,
      accent: '#db2777',
    },
  ];

  return (
    <section aria-label="Modern Gym Book Hub">
      <div className="card" style={{ textAlign: 'center', marginBottom: 14 }}>
        <h2 className="section-title" style={{ marginBottom: 4 }}>
          Gym Book — Modern Hub
        </h2>
        <p className="muted" style={{ margin: 0 }}>
          Tap any cloud button below to manage your gym.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {cloudButtons.map(({ id, label, sub, icon: Icon, accent }) => (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              width: '100%',
              padding: '16px 20px',
              borderRadius: 999,
              border: `2px solid ${accent}`,
              background: '#ffffff',
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.07)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'transform 0.12s ease',
            }}
          >
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                background: accent,
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon size={22} />
            </span>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
                {label}
              </div>
              <div className="muted" style={{ fontSize: '0.8rem' }}>
                {sub}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
