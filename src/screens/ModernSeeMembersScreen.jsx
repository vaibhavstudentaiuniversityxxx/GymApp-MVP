import React from 'react';
import { AlertTriangle, Bell, Dumbbell, Trash2, User } from 'lucide-react';

/**
 * Modern See Members screen:
 * Every member has: Complain/Log, Reminder, small Exercise button, Remove, and Profile.
 */
export default function ModernSeeMembersScreen({
  members,
  onBack,
  onOpenProfile,
  onOpenComplain,
  onOpenReminder,
  onOpenExercise,
  onDeleteMember,
}) {
  return (
    <section aria-label="See Members">
      <div className="card">
        <div className="row-between">
          <h2 className="section-title" style={{ margin: 0 }}>
            All Members ({members.length})
          </h2>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
            Back to Hub
          </button>
        </div>
      </div>

      {members.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 24 }}>
          <p className="muted" style={{ margin: 0 }}>
            No members added yet. Go to <strong>Add Members</strong> to add your first member!
          </p>
        </div>
      )}

      {members.map((m) => (
        <div key={m.id} className="card">
          <div className="row-between" style={{ marginBottom: 8 }}>
            <div>
              <strong style={{ fontSize: '1.02rem' }}>{m.name}</strong>
              <div className="muted">
                {m.phone} · Started: {m.startDate}
              </div>
              <div className="muted" style={{ fontSize: '0.78rem' }}>
                {m.gender}{m.age ? `, ${m.age} yrs` : ''} · Health: {m.healthIssue || 'None'}
              </div>
              {(m.completedExercises || []).length > 0 && (
                <div className="muted" style={{ fontSize: '0.78rem', color: 'var(--primary)' }}>
                  Exercises done: {(m.completedExercises || []).slice(-3).map((c) => `${c.name} (${c.date})`).join(', ')}
                </div>
              )}
            </div>
            <span className={`badge ${m.incidents.length >= 4 ? 'badge-danger' : m.incidents.length > 0 ? 'badge-warn' : 'badge-good'}`}>
              {m.incidents.length} / 5 warnings
            </span>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenComplain(m.id)}
            >
              <AlertTriangle size={13} /> Complain / Log
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenReminder(m.id)}
            >
              <Bell size={13} /> Reminder
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenExercise(m.id)}
            >
              <Dumbbell size={13} /> Exercise ({m.exercises?.length || 0})
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ color: '#dc2626' }}
              onClick={() => onDeleteMember(m.id)}
              title="Remove member"
            >
              <Trash2 size={13} /> Remove
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ width: 'auto', marginLeft: 'auto' }}
              onClick={() => onOpenProfile(m.id)}
            >
              <User size={13} /> Profile
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
