import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { todayISO } from '../data/store';

/**
 * Screen 1: Add a new member (Name, Phone, Save).
 * Marks the member as new and opens their Rules Guide next.
 */
export default function AddMemberScreen({ onAddMember }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setError('Please enter both name and phone number.');
      return;
    }

    onAddMember({
      id: `m_${Date.now()}`,
      name: trimmedName,
      phone: trimmedPhone,
      joinedDate: todayISO(),
      rulesAccepted: false,
      rulesAcceptedAt: null,
      attendanceDates: [todayISO()],
      reminderSentDates: [],
      incidents: [],
    });

    setName('');
    setPhone('');
    setError('');
  };

  return (
    <section className="card" aria-label="Add new member">
      <h2 className="section-title">Add New Member</h2>
      <p className="muted" style={{ marginTop: 0, marginBottom: 14 }}>
        Enter the member&apos;s name and phone number to mark them as new and show the Day 1 rules.
      </p>

      <form onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="member-name">
          Member Name
        </label>
        <input
          id="member-name"
          className="input"
          type="text"
          placeholder="e.g., Arjun Mehta"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="field-label" htmlFor="member-phone">
          Phone Number (test / WhatsApp)
        </label>
        <input
          id="member-phone"
          className="input"
          type="tel"
          placeholder="e.g., 98765-00010"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {error && (
          <p className="badge badge-danger" style={{ marginBottom: 12 }}>
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primary">
          <UserPlus size={18} />
          Save &amp; Open Rules Guide
        </button>
      </form>
    </section>
  );
}
