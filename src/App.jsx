import React, { useState } from 'react';
import { UserPlus, BookOpen, CalendarCheck, AlertTriangle, User } from 'lucide-react';
import { loadMembers, resetDemoData } from './data/store';

const SCREENS = [
  { id: 'add', label: 'Add', icon: UserPlus },
  { id: 'rules', label: 'Rules', icon: BookOpen },
  { id: 'today', label: 'Today', icon: CalendarCheck },
  { id: 'log', label: 'Log Issue', icon: AlertTriangle },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function App() {
  const [members, setMembers] = useState(() => loadMembers());
  const [screen, setScreen] = useState('today');
  const [selectedMemberId, setSelectedMemberId] = useState(() => loadMembers()[0]?.id || '');

  const handleReset = () => {
    const fresh = resetDemoData();
    setMembers(fresh);
    setSelectedMemberId(fresh[0]?.id || '');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">GymApp MVP</h1>
          <p className="app-subtitle">New member onboarding &amp; equipment etiquette</p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
          Reset Demo
        </button>
      </header>

      <main className="main-content">
        <div className="card">
          <p className="muted">
            Active screen: <strong>{screen}</strong> · Members loaded: <strong>{members.length}</strong>
          </p>
        </div>
      </main>

      <nav className="bottom-nav" aria-label="Primary">
        {SCREENS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`nav-btn ${screen === id ? 'active' : ''}`}
            onClick={() => setScreen(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
