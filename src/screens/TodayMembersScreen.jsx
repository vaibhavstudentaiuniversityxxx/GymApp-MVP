import React, { useState } from 'react';
import { Bell, Check, Copy, ExternalLink, MessageSquare, UserCheck } from 'lucide-react';
import { todayISO } from '../data/store';

function buildReminderText(name, tone) {
  if (tone === 'gentle') {
    return `Hi ${name} 👋 Great seeing you at the gym today! Quick friendly reminder: please place dumbbells and plates back on the rack after every set so everyone can train safely. (कृपया हर सेट के बाद डंबल और प्लेट वापस रैक पर रखें।)`;
  }
  return `Hi ${name} 💪 Welcome to the gym! Hope you had a great session today. Just a quick tip from your trainer: keep weights on the rack and lift safely—ask us anytime if you need a spot! (हमेशा सुरक्षित वजन उठाएं और रैक का ध्यान रखें।)`;
}

/**
 * Screen 3: Today's New Members (Attendance + Friendly Alert System).
 * Trainers tick who came today and send polite WhatsApp/copied reminders to attendees.
 */
export default function TodayMembersScreen({
  members,
  onToggleAttendance,
  onSendReminder,
  onOpenProfile,
}) {
  const today = todayISO();
  const [tone, setTone] = useState('gentle');
  const [previewReminder, setPreviewReminder] = useState(null);
  const [copied, setCopied] = useState(false);

  const presentCount = members.filter((m) => m.attendanceDates.includes(today)).length;

  const handleSend = (member) => {
    onSendReminder(member.id);
    const message = buildReminderText(member.name, tone);
    const digits = member.phone.replace(/\D/g, '');
    const waPhone = digits.length === 10 ? `91${digits}` : digits;
    setPreviewReminder({ name: member.name, message, waPhone });
    setCopied(false);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(message).then(() => setCopied(true)).catch(() => {});
    }
  };

  return (
    <section aria-label="Today's new members">
      <div className="card">
        <div className="row-between" style={{ marginBottom: 10 }}>
          <div>
            <h2 className="section-title" style={{ marginBottom: 2 }}>
              Today&apos;s New Members
            </h2>
            <p className="muted" style={{ margin: 0 }}>
              Date: {today} · Came today: <strong>{presentCount}</strong> / {members.length}
            </p>
          </div>
          <UserCheck size={22} color="#ea580c" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
            Alert style:
          </span>
          <button
            type="button"
            className={`chip ${tone === 'gentle' ? 'selected' : ''}`}
            style={{ padding: '4px 10px', fontSize: '0.78rem' }}
            onClick={() => setTone('gentle')}
          >
            Re-rack Reminder
          </button>
          <button
            type="button"
            className={`chip ${tone === 'welcome' ? 'selected' : ''}`}
            style={{ padding: '4px 10px', fontSize: '0.78rem' }}
            onClick={() => setTone('welcome')}
          >
            Warm Welcome
          </button>
        </div>
      </div>

      {previewReminder && (
        <div className="card" style={{ background: '#fff7ed', borderColor: '#fdba74' }}>
          <div className="row-between" style={{ marginBottom: 6 }}>
            <strong style={{ fontSize: '0.88rem', color: '#9a3412' }}>
              <MessageSquare size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Friendly Alert Ready for {previewReminder.name}
            </strong>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setPreviewReminder(null)}
            >
              Close
            </button>
          </div>
          <p style={{ margin: '0 0 10px 0', fontSize: '0.85rem' }}>{previewReminder.message}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a
              className="btn btn-primary btn-sm"
              style={{ width: 'auto', textDecoration: 'none' }}
              href={`https://wa.me/${previewReminder.waPhone}?text=${encodeURIComponent(previewReminder.message)}`}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={14} />
              Send on WhatsApp
            </a>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                navigator.clipboard?.writeText(previewReminder.message);
                setCopied(true);
              }}
            >
              <Copy size={14} />
              {copied ? 'Copied ✓' : 'Copy Text'}
            </button>
          </div>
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
                    color: 'var(--primary)',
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
                  style={{ width: 18, height: 18, accentColor: '#ea580c' }}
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
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSend(member)}
                  >
                    <Check size={13} /> Reminded (Resend)
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSend(member)}
                  >
                    <Bell size={14} />
                    Send Friendly Alert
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
