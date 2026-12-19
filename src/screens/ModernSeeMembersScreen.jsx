import React from 'react';
import { AlertTriangle, Bell, Dumbbell, User } from 'lucide-react';

/**
 * Modern See Members screen:
 * Every member has: Complain/Log, Reminder, small Exercise button, and Profile.
 */
export default function ModernSeeMembersScreen({
  members,
  onBack,
  onOpenProfile,
  onOpenComplain,
  onOpenReminder,
  onOpenExercise,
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
