import React, { useState } from 'react';
import { AlertTriangle, CheckSquare, Square } from 'lucide-react';
import { ISSUE_PRESETS, todayISO } from '../data/store';

/**
 * Screen 4: Log a Problem (Checklist-based 2-tap logging).
 * Pick member, tick one or more equipment issues from the checklist, add optional note, Save.
 */
export default function LogProblemScreen({
  members,
  selectedMemberId,
  onSelectMember,
  onLogProblems,
}) {
  const activeId = members.some((m) => m.id === selectedMemberId)
    ? selectedMemberId
    : members[0]?.id || '';

  const [selectedIssues, setSelectedIssues] = useState([ISSUE_PRESETS[0]]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const today = todayISO();

  if (!members.length) {
    return (
      <section className="card">
        <h2 className="section-title">Log a Problem</h2>
        <p className="muted">No members yet. Add a new member first.</p>
      </section>
    );
  }

  const toggleIssue = (preset) => {
    setError('');
    setSelectedIssues((prev) =>
      prev.includes(preset) ? prev.filter((item) => item !== preset) : [...prev, preset]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedIssues.length === 0 && !note.trim()) {
      setError('Please tick at least one complaint from the checklist or add a note.');
      return;
    }

    const typesToLog = selectedIssues.length > 0 ? selectedIssues : ['Other equipment issue'];
    const baseTime = Date.now();
    const incidents = typesToLog.map((type, idx) => ({
      id: `inc_${baseTime}_${idx}`,
      type,
      note: note.trim(),
      date: today,
    }));

    onLogProblems(activeId, incidents);
    setNote('');
    setSelectedIssues([ISSUE_PRESETS[0]]);
    setError('');
  };

  return (
    <section className="card" aria-label="Log a problem">
      <h2 className="section-title">Log a Problem</h2>
      <p className="muted" style={{ marginTop: 0, marginBottom: 14 }}>
        Select the member and tick what happened today ({today}).
      </p>

      <form onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="log-member-select">
          1. Which member?
        </label>
        <select
          id="log-member-select"
          className="select"
          value={activeId}
          onChange={(e) => onSelectMember(e.target.value)}
        >
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} ({m.incidents.length}/5 warnings)
            </option>
          ))}
        </select>

        <span className="field-label">2. Complaint Checklist (tick one or more)</span>
        <div
          role="group"
          aria-label="Complaint checklist"
          style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}
        >
          {ISSUE_PRESETS.map((preset) => {
            const checked = selectedIssues.includes(preset);
            return (
              <button
                key={preset}
                type="button"
                onClick={() => toggleIssue(preset)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: `1px solid ${checked ? 'var(--primary)' : 'var(--border)'}`,
                  background: checked ? 'var(--primary-soft)' : 'var(--surface)',
                  color: checked ? 'var(--primary)' : 'var(--text)',
                  fontWeight: checked ? 700 : 500,
                  fontSize: '0.9rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                {checked ? <CheckSquare size={18} /> : <Square size={18} />}
                <span>{preset}</span>
              </button>
            );
          })}
        </div>

        <label className="field-label" htmlFor="log-note">
          Optional note (e.g., weight or area)
        </label>
        <input
          id="log-note"
          className="input"
          type="text"
          placeholder="e.g., Left 15 kg dumbbells near squat rack"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        {error && (
          <p className="badge badge-danger" style={{ marginBottom: 12 }}>
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primary">
          <AlertTriangle size={18} />
          Save Complaint ({selectedIssues.length || 1}) &amp; View Profile
        </button>
      </form>
    </section>
  );
}
