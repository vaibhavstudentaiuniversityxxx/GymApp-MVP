import React, { useState } from 'react';
import { Bell, Check, MessageSquare, UserCheck } from 'lucide-react';
import { todayISO } from '../data/store';

/**
 * Screen 3: Today's New Members (Attendance + First-Days Friendly Reminder).
 * Trainers tick who came today and send respectful reminders only to attendees.
 */
export default function TodayMembersScreen({
  members,
  onToggleAttendance,
  onSendReminder,
  onOpenProfile,
}) {
  const today = todayISO();
  const [previewReminder, setPreviewReminder] = useState(null);

  const presentCount = members.filter((m) => m.attendanceDates.includes(today)).length;

  const handleSend = (member) => {
    onSendReminder(member.id);
    const message = `Hi ${member.name}, great seeing you at the gym today! Quick friendly reminder: please place dumbbells and plates back on the rack after every set. (कृपया हर सेट के बाद डंबल और प्लेट वापस रैक पर रखें।)`;
    setPreviewReminder({ name: member.name, message });
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(message).catch(() => {});
    }
  };

  return (
    <section aria-label="Today's new members">
      <div className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title" style={{ marginBottom: 2 }}>
              Today&apos;s New Members
            </h2>
            <p className="muted" style={{ margin: 0 }}>
              Date: {today} · Came today: <strong>{presentCount}</strong> / {members.length}
            </p>
          </div>
          <UserCheck size={22} color="#1d4ed8" />
        </div>
      </div>

      {previewReminder && (
        <div className="card" style={{ background: '#eff6ff', borderColor: '#93c5fd' }}>
          <div className="row-between" style={{ marginBottom: 6 }}>
            <strong style={{ fontSize: '0.88rem', color: '#1e40af' }}>
              <MessageSquare size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Friendly Reminder Sent (copied to clipboard)
            </strong>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setPreviewReminder(null)}
            >
              Close
            </button>
          </div>
          <p style={{ margin: 0, fontSize: '0.85rem' }}>{previewReminder.message}</p>
        </div>
      )}

      {members.map((member) => {
        const cameToday = member.attendanceDates.includes(today);
        const remindedToday = member.reminderSentDates.includes(today);
        const warnings = member.incidents.length;

        return (
          <div key={member.id} className="card">
            <div className="row-between" style={{ marginBottom: 8 }}>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenProfile(member.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#1d4ed8',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {member.name}
                </button>
                <div className="muted">{member.phone}</div>
              </div>

              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={cameToday}
                  onChange={() => onToggleAttendance(member.id)}
                  style={{ width: 18, height: 18 }}
                />
                Came today
              </label>
            </div>

            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className={`badge ${member.rulesAccepted ? 'badge-good' : 'badge-warn'}`}>
                  {member.rulesAccepted ? 'Rules ✓' : 'Rules pending'}
                </span>
                <span className={`badge ${warnings >= 4 ? 'badge-danger' : warnings > 0 ? 'badge-warn' : 'badge-good'}`}>
                  {warnings} / 5 warnings
                </span>
              </div>

              {cameToday && (
                remindedToday ? (
                  <span className="badge badge-good">
                    <Check size={13} /> Reminded today
                  </span>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSend(member)}
                  >
                    <Bell size={14} />
                    Send Friendly Reminder
                  </button>
                )
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
