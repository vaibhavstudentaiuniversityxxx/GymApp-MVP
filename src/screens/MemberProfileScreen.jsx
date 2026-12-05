import React from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, AlertTriangle, BookOpen } from 'lucide-react';
import { getNextStep } from '../data/store';

/**
 * Screen 5: Member Profile.
 * Shows rules read status, attendance, problems logged, warning counter (X / 5),
 * clear respectful Next Step, and Back / Forward navigation buttons.
 */
export default function MemberProfileScreen({
  members,
  selectedMemberId,
  onSelectMember,
  onGoToRules,
  onGoToLog,
}) {
  if (!members.length) {
    return (
      <section className="card">
        <h2 className="section-title">Member Profile</h2>
        <p className="muted">No members yet. Add a new member first.</p>
      </section>
    );
  }

  const currentIndex = Math.max(
    0,
    members.findIndex((m) => m.id === selectedMemberId)
  );
  const member = members[currentIndex];
  const warnings = member.incidents.length;
  const nextStep = getNextStep(warnings);

  const goPrev = () => {
    const prevIndex = (currentIndex - 1 + members.length) % members.length;
    onSelectMember(members[prevIndex].id);
  };

  const goNext = () => {
    const nextIndex = (currentIndex + 1) % members.length;
    onSelectMember(members[nextIndex].id);
  };

  const stepToneStyle =
    nextStep.tone === 'good'
      ? { background: '#ecfdf5', borderColor: '#6ee7b7', color: '#065f46' }
      : nextStep.tone === 'danger'
        ? { background: '#fef2f2', borderColor: '#fca5a5', color: '#991b1b' }
        : { background: '#fffbeb', borderColor: '#fcd34d', color: '#92400e' };

  return (
    <section aria-label="Member profile">
      <div className="card">
        <div className="row-between" style={{ marginBottom: 10 }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={goPrev}>
            <ChevronLeft size={16} /> Back
          </button>
          <span className="muted">
            Member {currentIndex + 1} of {members.length}
          </span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={goNext}>
            Forward <ChevronRight size={16} />
          </button>
        </div>

        <h2 className="section-title" style={{ marginBottom: 2 }}>
          {member.name}
        </h2>
        <p className="muted" style={{ margin: '0 0 12px 0' }}>
          Phone: {member.phone} · Joined: {member.joinedDate}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          <div className="card" style={{ margin: 0, padding: 10, textAlign: 'center' }}>
            <div className="muted" style={{ fontSize: '0.75rem' }}>Rules</div>
            <div style={{ fontWeight: 700, marginTop: 2 }}>
              {member.rulesAccepted ? 'Read ✓' : 'Pending'}
            </div>
          </div>
          <div className="card" style={{ margin: 0, padding: 10, textAlign: 'center' }}>
            <div className="muted" style={{ fontSize: '0.75rem' }}>Attendance</div>
            <div style={{ fontWeight: 700, marginTop: 2 }}>
              {member.attendanceDates.length} {member.attendanceDates.length === 1 ? 'day' : 'days'}
            </div>
          </div>
          <div className="card" style={{ margin: 0, padding: 10, textAlign: 'center' }}>
            <div className="muted" style={{ fontSize: '0.75rem' }}>Warnings</div>
            <div style={{ fontWeight: 700, marginTop: 2 }}>{warnings} / 5</div>
          </div>
        </div>
      </div>

      <div className="card" style={stepToneStyle}>
        <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase' }}>
          Next Step
        </div>
        <div style={{ fontSize: '1.05rem', fontWeight: 700, margin: '4px 0' }}>
          {nextStep.label}
        </div>
        <div style={{ fontSize: '0.85rem' }}>{nextStep.detail}</div>
      </div>

      <div className="card">
        <div className="row-between" style={{ marginBottom: 10 }}>
          <h3 style={{ margin: 0, fontSize: '0.98rem' }}>
            Problems Logged ({member.incidents.length})
          </h3>
          <div style={{ display: 'flex', gap: 6 }}>
            {!member.rulesAccepted && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onGoToRules(member.id)}
              >
                <BookOpen size={14} /> Rules
              </button>
            )}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onGoToLog(member.id)}
            >
              <AlertTriangle size={14} /> Log Issue
            </button>
          </div>
        </div>

        {member.incidents.length === 0 ? (
          <p className="muted" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={16} color="#065f46" /> No problems logged for {member.name}.
          </p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {member.incidents.map((inc) => (
              <li
                key={inc.id}
                style={{
                  padding: '8px 0',
                  borderTop: '1px solid #e5e7eb',
                }}
              >
                <div className="row-between">
                  <strong style={{ fontSize: '0.9rem' }}>{inc.type}</strong>
                  <span className="muted" style={{ fontSize: '0.78rem' }}>{inc.date}</span>
                </div>
                {inc.note && (
                  <div className="muted" style={{ fontSize: '0.82rem', marginTop: 2 }}>
                    {inc.note}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
