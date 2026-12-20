import React, { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  ChevronLeft,
  ChevronRight,
  Copy,
  Dumbbell,
  ExternalLink,
  Mail,
  Plus,
  Send,
  Shield,
  Trash2,
} from 'lucide-react';
import { getNextStep, todayISO } from '../data/store';

/**
 * Modern Member Profile:
 * - Full report: Name, Phone, Gender, Age, Health Issue, Start Date, Fees Due
 * - Complain / Problem button
 * - Separate Rules only for this member
 * - Exercise planner (Day / Week / Month + sets)
 * - Reminder (wrongdoing or supplements)
 * - Bottom "Send" button with manual checklist -> WhatsApp or Email
 */
export default function ModernProfileScreen({
  members,
  selectedMemberId,
  initialFocus, // 'profile' | 'exercise' | 'reminder'
  onSelectMember,
  onUpdateMember,
  onOpenComplain,
  onBack,
}) {
  const [activeTab, setActiveTab] = useState(initialFocus || 'overview');
  const [ruleText, setRuleText] = useState('');
  const [exName, setExName] = useState('');
  const [exSets, setExSets] = useState('3 sets x 12 reps');
  const [exPeriod, setExPeriod] = useState('day');
  const [remType, setRemType] = useState('etiquette');
  const [remText, setRemText] = useState('');

  // Send checklist state
  const [showSend, setShowSend] = useState(false);
  const [sendChecks, setSendChecks] = useState({
    rules: true,
    fees: true,
    notes: true,
    exDay: true,
    exWeek: false,
    exMonth: false,
  });

  if (!members.length) {
    return (
      <section className="card">
        <h2 className="section-title">Member Profile</h2>
        <p className="muted">No members yet.</p>
      </section>
    );
  }

  const currentIndex = Math.max(
    0,
    members.findIndex((m) => m.id === selectedMemberId)
  );
  const member = members[currentIndex];
  const nextStep = getNextStep(member.incidents.length);

  const goPrev = () => {
    const idx = (currentIndex - 1 + members.length) % members.length;
    onSelectMember(members[idx].id);
  };
  const goNext = () => {
    const idx = (currentIndex + 1) % members.length;
    onSelectMember(members[idx].id);
  };

  const handleAddCustomRule = (e) => {
    e.preventDefault();
    if (!ruleText.trim()) return;
    onUpdateMember(member.id, {
      customRules: [...(member.customRules || []), ruleText.trim()],
    });
    setRuleText('');
  };

  const handleRemoveCustomRule = (idx) => {
    onUpdateMember(member.id, {
      customRules: (member.customRules || []).filter((_, i) => i !== idx),
    });
  };

  const handleAddExercise = (e) => {
    e.preventDefault();
    if (!exName.trim()) return;
    // Support adding multiple comma-separated exercises at once (e.g. "Bench Press, Squats, Deadlifts")
    const names = exName
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const base = Date.now();
    const added = names.map((n, i) => ({
      id: `ex_${base}_${i}`,
      name: n,
      sets: exSets.trim() || '3 sets',
      period: exPeriod,
    }));
    onUpdateMember(member.id, {
      exercises: [...(member.exercises || []), ...added],
    });
    setExName('');
  };

  const toggleExerciseDoneToday = (ex) => {
    const today = todayISO();
    const completed = Array.isArray(member.completedExercises) ? member.completedExercises : [];
    const exists = completed.some((c) => c.date === today && c.exerciseId === ex.id);
    const nextCompleted = exists
      ? completed.filter((c) => !(c.date === today && c.exerciseId === ex.id))
      : [...completed, { date: today, exerciseId: ex.id, name: ex.name, sets: ex.sets }];
    onUpdateMember(member.id, { completedExercises: nextCompleted });
  };

  const handleAddReminder = (e) => {
    e.preventDefault();
    if (!remText.trim()) return;
    const nextRem = [
      { id: `rem_${Date.now()}`, type: remType, text: remText.trim(), date: todayISO() },
      ...(member.reminders || []),
    ];
    onUpdateMember(member.id, { reminders: nextRem });
    setRemText('');
  };

  const buildSendMessage = () => {
    const parts = [`Hi ${member.name}, here is your Gym Book update:`];
    if (sendChecks.rules) {
      const rList = member.customRules?.length
        ? member.customRules.join('; ')
        : 'Put dumbbells/plates back on the rack & lift safely.';
      parts.push(`• Rules: ${rList}`);
    }
    if (sendChecks.fees) {
      parts.push(`• Fees: Paid ₹${member.feePaid ?? 0}, Due ₹${member.feeDueAmount ?? 0} (Next due: ${member.nextDueDate})`);
    }
    if (sendChecks.notes) {
      const latestRem = member.reminders?.[0]?.text || 'Keep up the good form!';
      parts.push(`• Reminder/Notes: ${latestRem}`);
    }
    const formatEx = (period, label) => {
      const list = (member.exercises || []).filter((ex) => ex.period === period);
      if (!list.length) return null;
      return `• ${label}: ${list.map((ex) => `${ex.name} (${ex.sets})`).join(', ')}`;
    };
    if (sendChecks.exDay) {
      const line = formatEx('day', 'Tomorrow / Day Plan');
      if (line) parts.push(line);
    }
    if (sendChecks.exWeek) {
      const line = formatEx('week', 'Weekly Plan');
      if (line) parts.push(line);
    }
    if (sendChecks.exMonth) {
      const line = formatEx('month', 'Monthly Plan');
      if (line) parts.push(line);
    }
    return parts.join('\n');
  };

  const digits = member.phone.replace(/\D/g, '');
  const waPhone = digits.length === 10 ? `91${digits}` : digits;
  const composedMsg = buildSendMessage();

  return (
    <section aria-label="Modern Member Profile">
      <div className="card">
        <div className="row-between" style={{ marginBottom: 10 }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
            Hub
          </button>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={goPrev}>
              <ChevronLeft size={15} />
            </button>
            <span className="muted">{currentIndex + 1} / {members.length}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={goNext}>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <h2 className="section-title" style={{ marginBottom: 2 }}>{member.name}</h2>
        <p className="muted" style={{ margin: '0 0 8px 0' }}>
          {member.phone} {member.email ? `· ${member.email}` : ''}
        </p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          <span className="badge badge-good">{member.gender}{member.age ? `, ${member.age} yrs` : ''}</span>
          <span className="badge badge-warn">Health: {member.healthIssue || 'None'}</span>
          <span className="badge badge-danger">Due: ₹{member.feeDueAmount ?? 0} ({member.nextDueDate})</span>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`chip ${activeTab === 'overview' ? 'selected' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Report
          </button>
          <button
            type="button"
            className={`chip ${activeTab === 'rules' ? 'selected' : ''}`}
            onClick={() => setActiveTab('rules')}
          >
            <Shield size={12} /> Rules ({member.customRules?.length || 0})
          </button>
          <button
            type="button"
            className={`chip ${activeTab === 'exercise' ? 'selected' : ''}`}
            onClick={() => setActiveTab('exercise')}
          >
            <Dumbbell size={12} /> Exercise ({member.exercises?.length || 0})
          </button>
          <button
            type="button"
            className={`chip ${activeTab === 'reminder' ? 'selected' : ''}`}
            onClick={() => setActiveTab('reminder')}
          >
            <Bell size={12} /> Reminder ({member.reminders?.length || 0})
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="card">
          <div className="row-between" style={{ marginBottom: 10 }}>
            <strong>Member Report</strong>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenComplain(member.id)}
            >
              <AlertTriangle size={13} /> Complain / Problem
            </button>
          </div>
          <p className="muted" style={{ margin: '0 0 6px 0' }}>
            Started: <strong>{member.startDate}</strong> · Attendance: <strong>{member.attendanceDates.length} days</strong>
          </p>
          <p className="muted" style={{ margin: '0 0 6px 0' }}>
            Fees Paid: <strong>₹{member.feePaid ?? 0}</strong> · Fees Due: <strong>₹{member.feeDueAmount ?? 0}</strong>
          </p>
          <p className="muted" style={{ margin: '0 0 6px 0' }}>
            Warnings: <strong>{member.incidents.length} / 5</strong> · Next Step: <strong>{nextStep.label}</strong>
          </p>
          <p className="muted" style={{ margin: 0 }}>
            Done today ({todayISO()}):{' '}
            <strong>
              {(member.completedExercises || [])
                .filter((c) => c.date === todayISO())
                .map((c) => c.name)
                .join(', ') || 'None logged yet'}
            </strong>
          </p>
        </div>
      )}

      {activeTab === 'rules' && (
        <div className="card">
          <h3 style={{ margin: '0 0 8px 0', fontSize: '1rem' }}>
            Separate Rules for {member.name}
          </h3>
          {(member.customRules || []).length === 0 ? (
            <p className="muted">No custom rules yet. Add one below.</p>
          ) : (
            <ul style={{ paddingLeft: 18, margin: '0 0 10px 0' }}>
              {member.customRules.map((r, i) => (
                <li key={i} style={{ marginBottom: 6 }}>
                  <div className="row-between">
                    <span>{r}</span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleRemoveCustomRule(i)}
                    >
                      <Trash2 size={12} color="#b91c1c" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <form onSubmit={handleAddCustomRule} style={{ display: 'flex', gap: 6 }}>
            <input
              className="input"
              style={{ marginBottom: 0 }}
              type="text"
              placeholder="Add personal rule (e.g., Use belt for deadlifts)"
              value={ruleText}
              onChange={(e) => setRuleText(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm" style={{ width: 'auto' }}>
              <Plus size={14} /> Add
            </button>
          </form>
        </div>
      )}

      {activeTab === 'exercise' && (
        <div className="card">
          <h3 style={{ margin: '0 0 8px 0', fontSize: '1rem' }}>
            Exercise Plan (Day / Week / Month)
          </h3>
          <form onSubmit={handleAddExercise} style={{ marginBottom: 12 }}>
            <input
              className="input"
              type="text"
              placeholder="Exercise name (e.g., Bench Press)"
              value={exName}
              onChange={(e) => setExName(e.target.value)}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <input
                className="input"
                type="text"
                placeholder="Sets (e.g., 3 sets x 12)"
                value={exSets}
                onChange={(e) => setExSets(e.target.value)}
              />
              <select className="select" value={exPeriod} onChange={(e) => setExPeriod(e.target.value)}>
                <option value="day">For Today / Tomorrow (Day)</option>
                <option value="week">For This Week</option>
                <option value="month">For This Month</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-sm" style={{ width: 'auto' }}>
              <Plus size={14} /> Add Exercise
            </button>
          </form>

          {(member.exercises || []).length === 0 ? (
            <p className="muted" style={{ margin: 0 }}>No exercises added yet. Tip: separate multiple with commas!</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {member.exercises.map((ex) => {
                const doneToday = (member.completedExercises || []).some(
                  (c) => c.date === todayISO() && c.exerciseId === ex.id
                );
                return (
                  <li key={ex.id} style={{ padding: '8px 0', borderTop: '1px solid var(--border)' }}>
                    <div className="row-between">
                      <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={doneToday}
                          onChange={() => toggleExerciseDoneToday(ex)}
                        />
                        <strong style={{ textDecoration: doneToday ? 'line-through' : 'none' }}>
                          {ex.name}
                        </strong>
                      </label>
                      <span className="badge badge-good">{ex.period}</span>
                    </div>
                    <div className="muted" style={{ fontSize: '0.8rem', marginLeft: 24 }}>
                      {ex.sets} {doneToday ? '· Done today ✓' : ''}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {activeTab === 'reminder' && (
        <div className="card">
          <h3 style={{ margin: '0 0 8px 0', fontSize: '1rem' }}>
            Reminders (Wrongdoing or Supplements)
          </h3>
          <form onSubmit={handleAddReminder} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <button
                type="button"
                className={`chip ${remType === 'etiquette' ? 'selected' : ''}`}
                onClick={() => setRemType('etiquette')}
              >
                Equipment / Wrongdoing
              </button>
              <button
                type="button"
                className={`chip ${remType === 'supplement' ? 'selected' : ''}`}
                onClick={() => setRemType('supplement')}
              >
                Supplements Needed
              </button>
            </div>
            <input
              className="input"
              type="text"
              placeholder={remType === 'supplement' ? 'e.g., Take Whey Protein + Creatine post-workout' : 'e.g., Please re-rack dumbbells after curls'}
              value={remText}
              onChange={(e) => setRemText(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm" style={{ width: 'auto' }}>
              <Plus size={14} /> Save Reminder
            </button>
          </form>

          {(member.reminders || []).length === 0 ? (
            <p className="muted" style={{ margin: 0 }}>No reminders saved yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {member.reminders.map((rem) => (
                <li key={rem.id} style={{ padding: '6px 0', borderTop: '1px solid var(--border)' }}>
                  <div className="row-between">
                    <span className="badge badge-warn">{rem.type}</span>
                    <span className="muted" style={{ fontSize: '0.75rem' }}>{rem.date}</span>
                  </div>
                  <div style={{ fontSize: '0.88rem', marginTop: 4 }}>{rem.text}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Bottom Send Button */}
      <div className="card">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setShowSend((v) => !v)}
        >
          <Send size={17} /> Send Update to {member.name} (WhatsApp / Email)
        </button>

        {showSend && (
          <div style={{ marginTop: 12 }}>
            <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: 8 }}>
              Tick what to include:
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
              {[
                ['rules', 'Rules'],
                ['fees', 'Fees Due'],
                ['notes', 'Notes / Reminder'],
                ['exDay', 'Exercise (Tomorrow)'],
                ['exWeek', 'Exercise (Week)'],
                ['exMonth', 'Exercise (Month)'],
              ].map(([key, label]) => (
                <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem' }}>
                  <input
                    type="checkbox"
                    checked={sendChecks[key]}
                    onChange={() =>
                      setSendChecks((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                  />
                  {label}
                </label>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <a
                className="btn btn-primary btn-sm"
                style={{ width: 'auto', textDecoration: 'none' }}
                href={`https://wa.me/${waPhone}?text=${encodeURIComponent(composedMsg)}`}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={14} /> Send on WhatsApp
              </a>
              <a
                className="btn btn-secondary btn-sm"
                style={{ textDecoration: 'none' }}
                href={`mailto:${member.email || ''}?subject=${encodeURIComponent('Gym Book Update')}&body=${encodeURIComponent(composedMsg)}`}
              >
                <Mail size={14} /> Send via Email
              </a>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => navigator.clipboard?.writeText(composedMsg)}
              >
                <Copy size={14} /> Copy Message
              </button>
            </div>
            {!member.email && (
              <p className="muted" style={{ margin: '8px 0 0 0', fontSize: '0.78rem' }}>
                Tip: Add an email when creating/editing the member to pre-fill the recipient.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
