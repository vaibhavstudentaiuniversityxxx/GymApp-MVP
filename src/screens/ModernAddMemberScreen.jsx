import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { addDaysISO, todayISO } from '../data/store';

/**
 * Modern Add Member screen:
 * Name, Phone, Email, Day Started, Gender, Age, Health Issue / Disease, Fee Paid.
 */
export default function ModernAddMemberScreen({ onAddMember, onBack }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [startDate, setStartDate] = useState(todayISO());
  const [gender, setGender] = useState('Male');
  const [age, setAge] = useState('');
  const [healthIssue, setHealthIssue] = useState('None');
  const [feePaid, setFeePaid] = useState('1500');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter at least Name and Phone number.');
      return;
    }

    onAddMember({
      id: `m_${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      joinedDate: startDate,
      startDate,
      gender,
      age: age.trim(),
      healthIssue: healthIssue.trim() || 'None',
      feePaid: Number(feePaid || 0),
      feeDueAmount: 0,
      feeCycleDays: 30,
      nextDueDate: addDaysISO(startDate, 30),
      rulesAccepted: false,
      rulesAcceptedAt: null,
      customRules: [],
      exercises: [],
      reminders: [],
      attendanceDates: [todayISO()],
      reminderSentDates: [],
      incidents: [],
    });
  };

  return (
    <section className="card" aria-label="Modern Add Member">
      <div className="row-between" style={{ marginBottom: 10 }}>
        <h2 className="section-title" style={{ margin: 0 }}>Add Member</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
          Back to Hub
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="m-name">Member Name *</label>
        <input id="m-name" className="input" type="text" placeholder="e.g., Arjun Mehta" value={name} onChange={(e) => setName(e.target.value)} />

        <label className="field-label" htmlFor="m-phone">Phone Number *</label>
        <input id="m-phone" className="input" type="tel" placeholder="e.g., 98765-00010" value={phone} onChange={(e) => setPhone(e.target.value)} />

        <label className="field-label" htmlFor="m-email">Email (optional)</label>
        <input id="m-email" className="input" type="email" placeholder="e.g., arjun@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label className="field-label" htmlFor="m-start">Day Started</label>
            <input id="m-start" className="input" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div>
            <label className="field-label" htmlFor="m-fee">Fee Paid (₹)</label>
            <input id="m-fee" className="input" type="number" value={feePaid} onChange={(e) => setFeePaid(e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label className="field-label" htmlFor="m-gender">Gender</label>
            <select id="m-gender" className="select" value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="m-age">Age</label>
            <input id="m-age" className="input" type="number" placeholder="e.g., 22" value={age} onChange={(e) => setAge(e.target.value)} />
          </div>
        </div>

        <label className="field-label" htmlFor="m-health">Health Issue / Disease (if any)</label>
        <input id="m-health" className="input" type="text" placeholder="e.g., None, Knee pain, Asthma" value={healthIssue} onChange={(e) => setHealthIssue(e.target.value)} />

        {error && <p className="badge badge-danger" style={{ marginBottom: 10 }}>{error}</p>}

        <button type="submit" className="btn btn-primary">
          <UserPlus size={18} /> Save Member
        </button>
      </form>
    </section>
  );
}
