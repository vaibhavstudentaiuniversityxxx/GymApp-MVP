import React, { useState } from 'react';
import { CheckCircle2, Pencil, Plus, ShieldAlert, Trash2 } from 'lucide-react';

/**
 * Screen 2: Rules Guide (Member's View + Trainer Rule Editor).
 * Bilingual English + Hindi rules, max 5 warnings note, "I understood" confirmation,
 * and ability to add or remove rules.
 */
export default function RulesGuideScreen({
  members,
  rules,
  selectedMemberId,
  onSelectMember,
  onAcceptRules,
  onUpdateRules,
}) {
  const [editing, setEditing] = useState(false);
  const [newEn, setNewEn] = useState('');
  const [newHi, setNewHi] = useState('');
  const member = members.find((m) => m.id === selectedMemberId) || members[0];

  if (!member) {
    return (
      <section className="card">
        <h2 className="section-title">Rules Guide</h2>
        <p className="muted">No members yet. Add a new member first.</p>
      </section>
    );
  }

  const handleAddRule = (e) => {
    e.preventDefault();
    if (!newEn.trim()) return;
    const next = [
      ...rules,
      { id: Date.now(), en: newEn.trim(), hi: newHi.trim() },
    ];
    onUpdateRules(next);
    setNewEn('');
    setNewHi('');
  };

  const handleRemoveRule = (ruleId) => {
    if (rules.length <= 1) return;
    onUpdateRules(rules.filter((r) => r.id !== ruleId));
  };

  return (
    <section aria-label="Gym rules guide">
      <div className="card">
        <label className="field-label" htmlFor="rules-member-select">
          Showing Rules Guide for:
        </label>
        <select
          id="rules-member-select"
          className="select"
          style={{ marginBottom: 4 }}
          value={member.id}
          onChange={(e) => onSelectMember(e.target.value)}
        >
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} {m.rulesAccepted ? '✓ (Understood)' : '(Pending)'}
            </option>
          ))}
        </select>
      </div>

      <div className="card">
        <div className="row-between" style={{ marginBottom: 10 }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            Gym Equipment Rules
          </h2>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setEditing((v) => !v)}
            >
              <Pencil size={13} />
              {editing ? 'Done' : 'Edit Rules'}
            </button>
            {member.rulesAccepted ? (
              <span className="badge badge-good">
                <CheckCircle2 size={14} /> Understood
              </span>
            ) : (
              <span className="badge badge-warn">Pending</span>
            )}
          </div>
        </div>

        <ol style={{ paddingLeft: 18, margin: '0 0 14px 0' }}>
          {rules.map((rule) => (
            <li key={rule.id} style={{ marginBottom: 12 }}>
              <div className="row-between" style={{ alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{rule.en}</div>
                  {rule.hi && <div className="muted">{rule.hi}</div>}
                </div>
                {editing && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    aria-label={`Remove rule ${rule.en}`}
                    disabled={rules.length <= 1}
                    onClick={() => handleRemoveRule(rule.id)}
                  >
                    <Trash2 size={14} color="#b91c1c" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ol>

        {editing && (
          <form
            onSubmit={handleAddRule}
            className="card"
            style={{ background: 'var(--surface-muted)', marginBottom: 14 }}
          >
            <label className="field-label" htmlFor="new-rule-en">
              Add a new rule (English)
            </label>
            <input
              id="new-rule-en"
              className="input"
              type="text"
              placeholder="e.g., Wear clean gym shoes inside."
              value={newEn}
              onChange={(e) => setNewEn(e.target.value)}
            />
            <label className="field-label" htmlFor="new-rule-hi">
              Hindi translation (optional)
            </label>
            <input
              id="new-rule-hi"
              className="input"
              type="text"
              placeholder="e.g., जिम के अंदर साफ जूते पहनें।"
              value={newHi}
              onChange={(e) => setNewHi(e.target.value)}
            />
            <button type="submit" className="btn btn-secondary btn-sm">
              <Plus size={14} /> Add Rule
            </button>
          </form>
        )}

        <div
          className="card"
          style={{
            background: '#fffbeb',
            borderColor: '#fcd34d',
            marginBottom: 14,
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
          }}
        >
          <ShieldAlert size={20} color="#92400e" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong style={{ color: '#92400e', display: 'block', fontSize: '0.9rem' }}>
              Maximum 5 warnings, then action will be taken.
            </strong>
            <span className="muted" style={{ color: '#92400e' }}>
              अधिकतम 5 चेतावनियाँ, उसके बाद कार्रवाई की जाएगी।
            </span>
          </div>
        </div>

        {member.rulesAccepted ? (
          <div className="badge badge-good" style={{ width: '100%', justifyContent: 'center', padding: 10 }}>
            <CheckCircle2 size={16} />
            {member.name} tapped &ldquo;I understood&rdquo;
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onAcceptRules(member.id)}
          >
            <CheckCircle2 size={18} />
            I understood / मैं समझ गया
          </button>
        )}
      </div>
    </section>
  );
}
