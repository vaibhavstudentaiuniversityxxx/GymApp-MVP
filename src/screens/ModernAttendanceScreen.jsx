import React from 'react';
import { Bell, Dumbbell, UserCheck } from 'lucide-react';
import { todayISO } from '../data/store';

/**
 * Modern Mark Attendance screen:
 * Tick who came today, plus Reminder & small Exercise buttons on every member.
 */
export default function ModernAttendanceScreen({
  members,
  onToggleAttendance,
  onOpenReminder,
  onOpenExercise,
  onBack,
}) {
  const today = todayISO();
  const presentCount = members.filter((m) => m.attendanceDates.includes(today)).length;

  return (
    <section aria-label="Modern Mark Attendance">
      <div className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title" style={{ marginBottom: 2 }}>
              Mark Attendance
            </h2>
            <p className="muted" style={{ margin: 0 }}>
              {today} · Present: <strong>{presentCount}</strong> / {members.length}
            </p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
            Back to Hub
          </button>
        </div>
      </div>

      {members.map((m) => {
        const cameToday = m.attendanceDates.includes(today);
        return (
          <div key={m.id} className="card">
            <div className="row-between" style={{ marginBottom: 8 }}>
              <div>
                <strong>{m.name}</strong>
                <div className="muted" style={{ fontSize: '0.8rem' }}>
                  {m.phone} · Total days: {m.attendanceDates.length}
                </div>
              </div>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={cameToday}
                  onChange={() => onToggleAttendance(m.id)}
                  style={{ width: 19, height: 19, accentColor: '#059669' }}
                />
                <UserCheck size={15} color={cameToday ? '#059669' : '#64748b'} />
                Present
              </label>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
            </div>
          </div>
        );
      })}
    </section>
  );
}
