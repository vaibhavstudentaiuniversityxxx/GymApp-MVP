import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { ISSUE_PRESETS, todayISO } from '../data/store';

/**
 * Screen 4: Log a Problem (2-tap logging).
 * Pick member, pick what happened (preset chip or note), auto-filled today's date, Save.
 */
export default function LogProblemScreen({
  members,
  selectedMemberId,
  onSelectMember,
  onLogProblem,
}) {
  const activeId = members.some((m) => m.id === selectedMemberId)
    ? selectedMemberId
    : members[0]?.id || '';

  const [issueType, setIssueType] = useState(ISSUE_PRESETS[0]);
  const [note, setNote] = useState('');
  const today = todayISO();

  if (!members.length) {
    return (
      <section className="card">
        <h2 className="section-title">Log a Problem</h2>
        <p className="muted">No members yet. Add a new member first.</p>
      </section>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogProblem(activeId, {
      id: `inc_${Date.now()}`,
      type: issueType,
      note: note.trim(),
      date: today,
    });
    setNote('');
  };

  return (
    <section className="card" aria-label="Log a problem">
      <h2 className="section-title">Log a Problem</h2>
      <p className="muted" style={{ marginTop: 0, marginBottom: 14 }}>
        Two-tap logging: select the member and what happened today ({today}).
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

        <span className="field-label">2. What happened?</span>
        <div className="chip-grid" role="group" aria-label="Problem type">
          {ISSUE_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`chip ${issueType === preset ? 'selected' : ''}`}
              onClick={() => setIssueType(preset)}
            >
              {preset}
            </button>
          ))}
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

        <button type="submit" className="btn btn-primary">
          <AlertTriangle size={18} />
          Save Problem &amp; View Profile
        </button>
      </form>
    </section>
  );
}
