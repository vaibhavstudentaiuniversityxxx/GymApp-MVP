import React, { useEffect, useState } from 'react';
import { UserPlus, BookOpen, CalendarCheck, AlertTriangle, User } from 'lucide-react';
import {
  loadMembers,
  saveMembers,
  loadRules,
  saveRules,
  loadAccounts,
  saveAccounts,
  resetDemoData,
  subscribeToMembers,
  subscribeToRules,
  subscribeToAccounts,
  normalizeMember,
  todayISO,
} from './data/store';
import WelcomeAuthScreen from './screens/WelcomeAuthScreen';
import ModeSelectScreen from './screens/ModeSelectScreen';
import AddMemberScreen from './screens/AddMemberScreen';
import RulesGuideScreen from './screens/RulesGuideScreen';
import TodayMembersScreen from './screens/TodayMembersScreen';
import LogProblemScreen from './screens/LogProblemScreen';
import MemberProfileScreen from './screens/MemberProfileScreen';
import ModernHubScreen from './screens/ModernHubScreen';
import ModernAddMemberScreen from './screens/ModernAddMemberScreen';
import ModernSeeMembersScreen from './screens/ModernSeeMembersScreen';
import ModernAttendanceScreen from './screens/ModernAttendanceScreen';
import ModernMoneyScreen from './screens/ModernMoneyScreen';
import ModernProfileScreen from './screens/ModernProfileScreen';
import GymInstruments3D from './components/GymInstruments3D';
import { ALL_THEMES } from './components/ThemeVoiceBar';
import { playVoice, VOICE_NAMES } from './utils/sound';

const OLD_SCREENS = [
  { id: 'add', label: 'Add', icon: UserPlus },
  { id: 'rules', label: 'Rules', icon: BookOpen },
  { id: 'today', label: 'Today', icon: CalendarCheck },
  { id: 'log', label: 'Log Issue', icon: AlertTriangle },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('gymbook_theme') || 'professional');
  const [voiceIndex, setVoiceIndex] = useState(() => Number(localStorage.getItem('gymbook_voice') || 0));
  const [rules, setRules] = useState(() => loadRules());
  const [accounts, setAccounts] = useState(() => loadAccounts());
  const [currentUser, setCurrentUser] = useState(null);
  const [members, setMembers] = useState([]);
  const [appMode, setAppMode] = useState(null); // null | 'modern' | 'old1990s'

  const [oldScreen, setOldScreen] = useState('today');
  const [modernScreen, setModernScreen] = useState('hub'); // 'hub' | 'see' | 'add' | 'attendance' | 'money' | 'profile' | 'complain'
  const [profileFocus, setProfileFocus] = useState('overview');
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [toast, setToast] = useState('');

  const activeUserId = currentUser?.id || 'demo';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gymbook_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('gymbook_voice', String(voiceIndex));
  }, [voiceIndex]);

  useEffect(() => {
    const onGlobalClick = (e) => {
      if (e.target.closest('button, a')) {
        playVoice(voiceIndex);
      }
    };
    document.addEventListener('click', onGlobalClick);
    return () => document.removeEventListener('click', onGlobalClick);
  }, [voiceIndex]);

  useEffect(() => {
    const unsubRules = subscribeToRules((cloudRules) => {
      setRules(cloudRules);
    });
    const unsubAccounts = subscribeToAccounts((cloudAccounts) => {
      setAccounts(cloudAccounts);
    });
    return () => {
      unsubRules();
      unsubAccounts();
    };
  }, []);

  useEffect(() => {
    if (!currentUser) {
      setMembers([]);
      return;
    }
    const local = loadMembers(currentUser.id).map(normalizeMember);
    setMembers(local);
    setSelectedMemberId(local[0]?.id || '');
    const unsubMembers = subscribeToMembers(currentUser.id, (cloudMembers) => {
      const normalized = cloudMembers.map(normalizeMember);
      setMembers(normalized);
      setSelectedMemberId((prev) =>
        normalized.some((m) => m.id === prev) ? prev : normalized[0]?.id || ''
      );
    });
    return () => unsubMembers();
  }, [currentUser]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const updateMembers = (next) => {
    const normalized = next.map(normalizeMember);
    setMembers(normalized);
    saveMembers(activeUserId, normalized);
  };

  const handleRegister = (newAcc) => {
    const next = [...accounts, newAcc];
    setAccounts(next);
    saveAccounts(next);
    saveMembers(newAcc.id, []);
    setMembers([]);
    setSelectedMemberId('');
    setCurrentUser(newAcc);
    setAppMode(null);
  };

  const handleAddMember = (newMember, goToOldRules = false) => {
    const next = [normalizeMember(newMember), ...members];
    updateMembers(next);
    setSelectedMemberId(newMember.id);
    if (goToOldRules) {
      setOldScreen('rules');
      showToast(`Added ${newMember.name}. Show them the Rules Guide next.`);
    } else {
      setModernScreen('see');
      showToast(`Added ${newMember.name} to Gym Book.`);
    }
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

  const handleLogProblems = (memberId, newIncidents) => {
    const next = members.map((m) =>
      m.id === memberId ? { ...m, incidents: [...newIncidents, ...m.incidents] } : m
    );
    updateMembers(next);
    const target = next.find((m) => m.id === memberId);
    setSelectedMemberId(memberId);
    if (appMode === 'old1990s') {
      setOldScreen('profile');
    } else {
      setProfileFocus('overview');
      setModernScreen('profile');
    }
    showToast(`Logged ${newIncidents.length} complaint(s) for ${target?.name || 'member'}.`);
  };

  const handleReset = () => {
    const fresh = resetDemoData(activeUserId).map(normalizeMember);
    setMembers(fresh);
    setRules(loadRules());
    setSelectedMemberId(fresh[0]?.id || '');
    showToast(activeUserId === 'demo' ? 'Demo data reset.' : 'Account data cleared.');
  };

  const handleUpdateRules = (nextRules) => {
    setRules(nextRules);
    saveRules(nextRules);
    showToast('Gym rules updated.');
  };

  const handleUpdateMember = (memberId, updates) => {
    const next = members.map((m) => (m.id === memberId ? { ...m, ...updates } : m));
    updateMembers(next);
    showToast('Member updated.');
  };

  const handleDeleteMember = (memberId) => {
    const next = members.filter((m) => m.id !== memberId);
    updateMembers(next);
    setSelectedMemberId(next[0]?.id || '');
    showToast('Member removed.');
  };

  if (!currentUser) {
    return (
      <WelcomeAuthScreen
        accounts={accounts}
        theme={theme}
        onChangeTheme={setTheme}
        voiceIndex={voiceIndex}
        onChangeVoice={(idx) => {
          setVoiceIndex(idx);
          playVoice(idx);
        }}
        onLogin={(acc) => {
          setCurrentUser(acc);
          setAppMode(null);
        }}
        onRegister={handleRegister}
        onDemo={() => {
          setCurrentUser({ id: 'demo', name: 'Guest (Demo)', role: 'demo' });
          setAppMode(null);
        }}
      />
    );
  }

  if (!appMode) {
    return (
      <ModeSelectScreen
        currentUser={currentUser}
        theme={theme}
        onChangeTheme={setTheme}
        voiceIndex={voiceIndex}
        onChangeVoice={(idx) => {
          setVoiceIndex(idx);
          playVoice(idx);
        }}
        onSelectMode={(mode) => {
          setAppMode(mode);
          setModernScreen('hub');
        }}
        onLogout={() => {
          setCurrentUser(null);
          setAppMode(null);
        }}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">Gym Book</h1>
          <p className="app-subtitle">
            {currentUser.name} · {appMode === 'modern' ? 'Modern' : 'Old 1990s'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              if (appMode === 'modern' && modernScreen !== 'hub') {
                setModernScreen('hub');
              } else {
                setAppMode(null);
              }
            }}
          >
            &larr; Back
          </button>
          <select
            aria-label="Theme"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            style={{
              padding: '5px 8px',
              borderRadius: 8,
              border: '1px solid rgba(255,255,255,0.25)',
              background: 'rgba(255,255,255,0.14)',
              color: 'inherit',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {ALL_THEMES.map((t) => (
              <option key={t.id} value={t.id} style={{ color: '#0f172a' }}>
                {t.label}
              </option>
            ))}
          </select>
          <select
            aria-label="Click Voice"
            value={voiceIndex}
            onChange={(e) => {
              const idx = Number(e.target.value);
              setVoiceIndex(idx);
              playVoice(idx);
            }}
            style={{
              padding: '5px 6px',
              borderRadius: 8,
              border: '1px solid rgba(255,255,255,0.25)',
              background: 'rgba(255,255,255,0.14)',
              color: 'inherit',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {VOICE_NAMES.map((v, i) => (
              <option key={v} value={i} style={{ color: '#0f172a' }}>
                🔊 {i + 1}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setAppMode(null)}
          >
            Mode
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
            Reset
          </button>
        </div>
      </header>

      <GymInstruments3D />

      <main className="main-content">
        {toast && <div className="toast">{toast}</div>}

        {appMode === 'old1990s' && (
          <>
            {oldScreen === 'add' && (
              <AddMemberScreen onAddMember={(m) => handleAddMember(m, true)} />
            )}
            {oldScreen === 'rules' && (
              <RulesGuideScreen
                members={members}
                rules={rules}
                selectedMemberId={selectedMemberId}
                onSelectMember={setSelectedMemberId}
                onAcceptRules={handleAcceptRules}
                onUpdateRules={handleUpdateRules}
              />
            )}
            {oldScreen === 'today' && (
              <TodayMembersScreen
                members={members}
                onToggleAttendance={handleToggleAttendance}
                onSendReminder={handleSendReminder}
                onOpenProfile={(id) => {
                  setSelectedMemberId(id);
                  setOldScreen('profile');
                }}
              />
            )}
            {oldScreen === 'log' && (
              <LogProblemScreen
                members={members}
                selectedMemberId={selectedMemberId}
                onSelectMember={setSelectedMemberId}
                onLogProblems={handleLogProblems}
              />
            )}
            {oldScreen === 'profile' && (
              <MemberProfileScreen
                members={members}
                selectedMemberId={selectedMemberId}
                onSelectMember={setSelectedMemberId}
                onGoToRules={(id) => {
                  setSelectedMemberId(id);
                  setOldScreen('rules');
                }}
                onGoToLog={(id) => {
                  setSelectedMemberId(id);
                  setOldScreen('log');
                }}
                onUpdateMember={handleUpdateMember}
                onDeleteMember={handleDeleteMember}
              />
            )}
          </>
        )}

        {appMode === 'modern' && (
          <>
            {modernScreen === 'hub' && (
              <ModernHubScreen
                membersCount={members.length}
                onNavigate={(dest) => {
                  setProfileFocus('overview');
                  setModernScreen(dest);
                }}
              />
            )}
            {modernScreen === 'add' && (
              <ModernAddMemberScreen
                onAddMember={(m) => handleAddMember(m, false)}
                onBack={() => setModernScreen('hub')}
              />
            )}
            {modernScreen === 'see' && (
              <ModernSeeMembersScreen
                members={members}
                onBack={() => setModernScreen('hub')}
                onOpenProfile={(id) => {
                  setSelectedMemberId(id);
                  setProfileFocus('overview');
                  setModernScreen('profile');
                }}
                onOpenComplain={(id) => {
                  setSelectedMemberId(id);
                  setModernScreen('complain');
                }}
                onOpenReminder={(id) => {
                  setSelectedMemberId(id);
                  setProfileFocus('reminder');
                  setModernScreen('profile');
                }}
                onOpenExercise={(id) => {
                  setSelectedMemberId(id);
                  setProfileFocus('exercise');
                  setModernScreen('profile');
                }}
                onDeleteMember={handleDeleteMember}
              />
            )}
            {modernScreen === 'attendance' && (
              <ModernAttendanceScreen
                members={members}
                onToggleAttendance={handleToggleAttendance}
                onBack={() => setModernScreen('hub')}
                onOpenReminder={(id) => {
                  setSelectedMemberId(id);
                  setProfileFocus('reminder');
                  setModernScreen('profile');
                }}
                onOpenExercise={(id) => {
                  setSelectedMemberId(id);
                  setProfileFocus('exercise');
                  setModernScreen('profile');
                }}
              />
            )}
            {modernScreen === 'money' && (
              <ModernMoneyScreen
                members={members}
                onUpdateMember={handleUpdateMember}
                onBack={() => setModernScreen('hub')}
              />
            )}
            {modernScreen === 'complain' && (
              <LogProblemScreen
                members={members}
                selectedMemberId={selectedMemberId}
                onSelectMember={setSelectedMemberId}
                onLogProblems={handleLogProblems}
              />
            )}
            {modernScreen === 'profile' && (
              <ModernProfileScreen
                members={members}
                selectedMemberId={selectedMemberId}
                initialFocus={profileFocus}
                onSelectMember={setSelectedMemberId}
                onUpdateMember={handleUpdateMember}
                onOpenComplain={(id) => {
                  setSelectedMemberId(id);
                  setModernScreen('complain');
                }}
                onBack={() => setModernScreen('hub')}
              />
            )}
          </>
        )}
      </main>

      {appMode === 'old1990s' && (
        <nav className="bottom-nav" aria-label="Primary">
          {OLD_SCREENS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-btn ${oldScreen === id ? 'active' : ''}`}
              onClick={() => setOldScreen(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
