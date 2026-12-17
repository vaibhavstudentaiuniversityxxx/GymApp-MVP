import React, { useEffect, useState } from 'react';
import { UserPlus, BookOpen, CalendarCheck, AlertTriangle, User } from 'lucide-react';
import {
  loadMembers,
  saveMembers,
  loadRules,
  saveRules,
  resetDemoData,
  subscribeToMembers,
  subscribeToRules,
  todayISO,
} from './data/store';
import AddMemberScreen from './screens/AddMemberScreen';
import RulesGuideScreen from './screens/RulesGuideScreen';
import TodayMembersScreen from './screens/TodayMembersScreen';
import LogProblemScreen from './screens/LogProblemScreen';
import MemberProfileScreen from './screens/MemberProfileScreen';

const SCREENS = [
  { id: 'add', label: 'Add', icon: UserPlus },
  { id: 'rules', label: 'Rules', icon: BookOpen },
  { id: 'today', label: 'Today', icon: CalendarCheck },
  { id: 'log', label: 'Log Issue', icon: AlertTriangle },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function App() {
  const [members, setMembers] = useState(() => loadMembers());
  const [rules, setRules] = useState(() => loadRules());
  const [screen, setScreen] = useState('today');
  const [selectedMemberId, setSelectedMemberId] = useState(() => loadMembers()[0]?.id || '');
  const [toast, setToast] = useState('');

  useEffect(() => {
    const unsubMembers = subscribeToMembers((cloudMembers) => {
      setMembers(cloudMembers);
    });
    const unsubRules = subscribeToRules((cloudRules) => {
      setRules(cloudRules);
    });
    return () => {
      unsubMembers();
      unsubRules();
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const updateMembers = (next) => {
    setMembers(next);
    saveMembers(next);
  };

  const handleAddMember = (newMember) => {
    const next = [newMember, ...members];
    updateMembers(next);
    setSelectedMemberId(newMember.id);
    setScreen('rules');
    showToast(`Added ${newMember.name}. Show them the Rules Guide next.`);
  };

  const handleAcceptRules = (memberId) => {
    const next = members.map((m) =>
      m.id === memberId
        ? { ...m, rulesAccepted: true, rulesAcceptedAt: new Date().toISOString() }
        : m
    );
    updateMembers(next);
    const target = next.find((m) => m.id === memberId);
    showToast(`${target?.name || 'Member'} confirmed the rules.`);
  };

  const handleToggleAttendance = (memberId) => {
    const today = todayISO();
    const next = members.map((m) => {
      if (m.id !== memberId) return m;
      const exists = m.attendanceDates.includes(today);
      return {
        ...m,
        attendanceDates: exists
          ? m.attendanceDates.filter((d) => d !== today)
          : [...m.attendanceDates, today],
      };
    });
    updateMembers(next);
  };

  const handleSendReminder = (memberId) => {
    const today = todayISO();
    const next = members.map((m) => {
      if (m.id !== memberId) return m;
      if (m.reminderSentDates.includes(today)) return m;
      return {
        ...m,
        reminderSentDates: [...m.reminderSentDates, today],
      };
    });
    updateMembers(next);
  };

  const handleOpenProfile = (memberId) => {
    setSelectedMemberId(memberId);
    setScreen('profile');
  };

  const handleLogProblems = (memberId, newIncidents) => {
    const next = members.map((m) =>
      m.id === memberId ? { ...m, incidents: [...newIncidents, ...m.incidents] } : m
    );
    updateMembers(next);
    const target = next.find((m) => m.id === memberId);
    setSelectedMemberId(memberId);
    setScreen('profile');
    showToast(`Logged ${newIncidents.length} complaint(s) for ${target?.name || 'member'}.`);
  };

  const handleReset = () => {
    const fresh = resetDemoData();
    setMembers(fresh);
    setRules(loadRules());
    setSelectedMemberId(fresh[0]?.id || '');
    showToast('Demo data reset.');
  };

  const handleUpdateRules = (nextRules) => {
    setRules(nextRules);
    saveRules(nextRules);
    showToast('Gym rules updated.');
  };

  const handleUpdateMember = (memberId, updates) => {
    const next = members.map((m) => (m.id === memberId ? { ...m, ...updates } : m));
    updateMembers(next);
    showToast(`Updated ${updates.name}.`);
  };

  const handleDeleteMember = (memberId) => {
    const next = members.filter((m) => m.id !== memberId);
    updateMembers(next);
    setSelectedMemberId(next[0]?.id || '');
    showToast('Member removed.');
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
        {toast && <div className="toast">{toast}</div>}

        {screen === 'add' && <AddMemberScreen onAddMember={handleAddMember} />}
        {screen === 'rules' && (
          <RulesGuideScreen
            members={members}
            rules={rules}
            selectedMemberId={selectedMemberId}
            onSelectMember={setSelectedMemberId}
            onAcceptRules={handleAcceptRules}
            onUpdateRules={handleUpdateRules}
          />
        )}
        {screen === 'today' && (
          <TodayMembersScreen
            members={members}
            onToggleAttendance={handleToggleAttendance}
            onSendReminder={handleSendReminder}
            onOpenProfile={handleOpenProfile}
          />
        )}
        {screen === 'log' && (
          <LogProblemScreen
            members={members}
            selectedMemberId={selectedMemberId}
            onSelectMember={setSelectedMemberId}
            onLogProblems={handleLogProblems}
          />
        )}
        {screen === 'profile' && (
          <MemberProfileScreen
            members={members}
            selectedMemberId={selectedMemberId}
            onSelectMember={setSelectedMemberId}
            onGoToRules={(id) => {
              setSelectedMemberId(id);
              setScreen('rules');
            }}
            onGoToLog={(id) => {
              setSelectedMemberId(id);
              setScreen('log');
            }}
            onUpdateMember={handleUpdateMember}
            onDeleteMember={handleDeleteMember}
          />
        )}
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
