import React from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { GYM_RULES } from '../data/store';

/**
 * Screen 2: Rules Guide (Member's View).
 * Bilingual English + Hindi rules, max 5 warnings note, and "I understood" confirmation.
 */
export default function RulesGuideScreen({
  members,
  selectedMemberId,
  onSelectMember,
  onAcceptRules,
}) {
  const member = members.find((m) => m.id === selectedMemberId) || members[0];

  if (!member) {
    return (
      <section className="card">
        <h2 className="section-title">Rules Guide</h2>
        <p className="muted">No members yet. Add a new member first.</p>
      </section>
    );
  }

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
          {member.rulesAccepted ? (
            <span className="badge badge-good">
              <CheckCircle2 size={14} /> Understood
            </span>
          ) : (
            <span className="badge badge-warn">Not confirmed yet</span>
          )}
        </div>

        <ol style={{ paddingLeft: 18, margin: '0 0 14px 0' }}>
          {GYM_RULES.map((rule) => (
            <li key={rule.id} style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 600 }}>{rule.en}</div>
              <div className="muted">{rule.hi}</div>
            </li>
          ))}
        </ol>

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
