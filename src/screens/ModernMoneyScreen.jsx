import React, { useState } from 'react';
import { Clock, IndianRupee, Pencil, Save, X } from 'lucide-react';
import { addDaysISO, todayISO } from '../data/store';

function daysUntil(dateStr) {
  const today = new Date(todayISO());
  const target = new Date(dateStr);
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}

/**
 * Modern Track My Money screen:
 * Shows paid amount, due amount, 30-day clock, and manual edit for due date / cycle.
 */
export default function ModernMoneyScreen({ members, onUpdateMember, onBack }) {
  const [editingId, setEditingId] = useState(null);
  const [paid, setPaid] = useState('');
  const [dueAmt, setDueAmt] = useState('');
  const [cycleDays, setCycleDays] = useState('30');
  const [nextDue, setNextDue] = useState('');

  const startEdit = (m) => {
    setEditingId(m.id);
    setPaid(String(m.feePaid ?? 0));
    setDueAmt(String(m.feeDueAmount ?? 0));
    setCycleDays(String(m.feeCycleDays ?? 30));
    setNextDue(m.nextDueDate || addDaysISO(m.startDate, 30));
  };

  const handleSave = (e, memberId) => {
    e.preventDefault();
    onUpdateMember(memberId, {
      feePaid: Number(paid || 0),
      feeDueAmount: Number(dueAmt || 0),
      feeCycleDays: Number(cycleDays || 30),
      nextDueDate: nextDue || addDaysISO(todayISO(), Number(cycleDays || 30)),
    });
    setEditingId(null);
  };

  return (
    <section aria-label="Track My Money">
      <div className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title" style={{ marginBottom: 2 }}>
              Track My Money
            </h2>
            <p className="muted" style={{ margin: 0 }}>
              30-day fee clock (editable anytime)
            </p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
            Back to Hub
          </button>
        </div>
      </div>

      {members.map((m) => {
        const remaining = daysUntil(m.nextDueDate);
        const isEditing = editingId === m.id;

        return (
          <div key={m.id} className="card">
            <div className="row-between" style={{ marginBottom: 8 }}>
              <div>
                <strong>{m.name}</strong>
                <div className="muted" style={{ fontSize: '0.8rem' }}>
                  Paid: <strong>₹{m.feePaid ?? 0}</strong> · Due: <strong>₹{m.feeDueAmount ?? 0}</strong>
                </div>
              </div>
              <span className={`badge ${remaining <= 3 ? 'badge-danger' : remaining <= 7 ? 'badge-warn' : 'badge-good'}`}>
                <Clock size={12} /> {remaining >= 0 ? `${remaining}d left` : `${Math.abs(remaining)}d overdue`}
              </span>
            </div>

            <div className="row-between" style={{ marginBottom: isEditing ? 10 : 0 }}>
              <span className="muted" style={{ fontSize: '0.8rem' }}>
                <IndianRupee size={12} style={{ verticalAlign: 'middle' }} /> Next payment: <strong>{m.nextDueDate}</strong> ({m.feeCycleDays || 30}-day cycle)
              </span>
              {!isEditing && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => startEdit(m)}>
                  <Pencil size={13} /> Edit
                </button>
              )}
            </div>

            {isEditing && (
              <form
                onSubmit={(e) => handleSave(e, m.id)}
                className="card"
                style={{ background: 'var(--surface-muted)', marginTop: 8, marginBottom: 0 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div>
                    <label className="field-label">Paid (₹)</label>
                    <input className="input" type="number" value={paid} onChange={(e) => setPaid(e.target.value)} />
                  </div>
                  <div>
                    <label className="field-label">Due Amount (₹)</label>
                    <input className="input" type="number" value={dueAmt} onChange={(e) => setDueAmt(e.target.value)} />
                  </div>
                  <div>
                    <label className="field-label">Cycle (Days)</label>
                    <input
                      className="input"
                      type="number"
                      value={cycleDays}
                      onChange={(e) => {
                        setCycleDays(e.target.value);
                        setNextDue(addDaysISO(todayISO(), Number(e.target.value || 30)));
                      }}
                    />
                  </div>
                  <div>
                    <label className="field-label">Next Due Date</label>
                    <input className="input" type="date" value={nextDue} onChange={(e) => setNextDue(e.target.value)} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="submit" className="btn btn-primary btn-sm" style={{ width: 'auto' }}>
                    <Save size={13} /> Save
                  </button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>
                    <X size={13} /> Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        );
      })}
    </section>
  );
}
