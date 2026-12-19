import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

const STORAGE_KEY_PREFIX = 'gymbook_members_v2_';
const RULES_KEY = 'gymapp_mvp_rules_v1';
const ACCOUNTS_KEY = 'gymbook_accounts_v1';
const RULES_DOC = doc(db, 'gymapp_mvp', 'rules');
const ACCOUNTS_DOC = doc(db, 'gymapp_mvp', 'accounts');

function membersDocFor(userId) {
  const safeId = (userId || 'demo').replace(/[^a-zA-Z0-9_-]/g, '_');
  return doc(db, 'gymapp_mvp', `members_${safeId}`);
}

function storageKeyFor(userId) {
  return `${STORAGE_KEY_PREFIX}${userId || 'demo'}`;
}

export function addDaysISO(dateStr, days) {
  const base = dateStr ? new Date(dateStr) : new Date();
  base.setDate(base.getDate() + Number(days || 30));
  return base.toISOString().slice(0, 10);
}

export function normalizeMember(m) {
  const joined = m.startDate || m.joinedDate || todayISO();
  const cycleDays = Number(m.feeCycleDays || 30);
  return {
    ...m,
    startDate: joined,
    gender: m.gender || 'Male',
    age: m.age || '',
    healthIssue: m.healthIssue || 'None',
    email: m.email || '',
    feePaid: Number(m.feePaid ?? 1500),
    feeDueAmount: Number(m.feeDueAmount ?? 0),
    feeCycleDays: cycleDays,
    nextDueDate: m.nextDueDate || addDaysISO(joined, cycleDays),
    customRules: Array.isArray(m.customRules) ? m.customRules : [],
    exercises: Array.isArray(m.exercises) ? m.exercises : [],
    reminders: Array.isArray(m.reminders) ? m.reminders : [],
    incidents: Array.isArray(m.incidents) ? m.incidents : [],
    attendanceDates: Array.isArray(m.attendanceDates) ? m.attendanceDates : [],
    reminderSentDates: Array.isArray(m.reminderSentDates) ? m.reminderSentDates : [],
  };
}

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const ISSUE_PRESETS = [
  'Left dumbbells on the floor',
  'Threw dumbbells or barbell',
  'Did not re-rack weight plates',
  'Lifted too heavy without spotter',
  'Left machine without wiping',
];

export const GYM_RULES = [
  {
    id: 1,
    en: 'Put dumbbells and plates back on the rack after every set.',
    hi: 'हर सेट के बाद डंबल और प्लेट वापस रैक पर रखें।',
  },
  {
    id: 2,
    en: 'Do not throw or drop dumbbells and barbells on the floor.',
    hi: 'डंबल और बारबेल को ज़मीन पर न फेंकें और न पटकें।',
  },
  {
    id: 3,
    en: 'Lift only what you can control safely. Ask a trainer if unsure.',
    hi: 'उतना ही वजन उठाएं जितना आप सुरक्षित संभाल सकें। पूछने में संकोच न करें।',
  },
  {
    id: 4,
    en: 'Wipe down benches and machines after use so the next member can train.',
    hi: 'इस्तेमाल के बाद बेंच और मशीन पोंछ दें ताकि अगला सदस्य इस्तेमाल कर सके।',
  },
];

export function getNextStep(warningCount) {
  if (warningCount === 0) {
    return {
      label: 'All good — keep encouraging',
      tone: 'good',
      detail: 'No equipment issues logged yet.',
    };
  }
  if (warningCount === 1) {
    return {
      label: 'Friendly word',
      tone: 'warn-low',
      detail: 'Give a polite, private reminder on the floor.',
    };
  }
  if (warningCount <= 3) {
    return {
      label: 'Friendly talk',
      tone: 'warn-mid',
      detail: 'Sit down for 2 minutes and explain why re-racking matters.',
    };
  }
  if (warningCount === 4) {
    return {
      label: 'Final warning (4/5)',
      tone: 'warn-high',
      detail: 'Remind them of the 5-warning rule before action is taken.',
    };
  }
  return {
    label: 'Action required (5/5 reached)',
    tone: 'danger',
    detail: 'Max 5 warnings reached — owner/trainer review or membership pause.',
  };
}

function createSeedMembers() {
  const today = todayISO();
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10);

  return [
    {
      id: 'm1',
      name: 'Rohan Sharma',
      phone: '98765-00001',
      joinedDate: twoDaysAgo,
      rulesAccepted: true,
      rulesAcceptedAt: `${twoDaysAgo}T08:15:00.000Z`,
      attendanceDates: [twoDaysAgo, yesterday, today],
      reminderSentDates: [yesterday],
      incidents: [
        {
          id: 'inc1',
          type: 'Left dumbbells on the floor',
          note: 'Left 12.5 kg pair near bench press',
          date: yesterday,
        },
        {
          id: 'inc2',
          type: 'Did not re-rack weight plates',
          note: 'Left 20 kg plates on leg press',
          date: today,
        },
      ],
    },
    {
      id: 'm2',
      name: 'Aman Verma',
      phone: '98765-00002',
      joinedDate: yesterday,
      rulesAccepted: true,
      rulesAcceptedAt: `${yesterday}T09:00:00.000Z`,
      attendanceDates: [yesterday, today],
      reminderSentDates: [],
      incidents: [],
    },
    {
      id: 'm3',
      name: 'Karan Patel',
      phone: '98765-00003',
      joinedDate: today,
      rulesAccepted: false,
      rulesAcceptedAt: null,
      attendanceDates: [today],
      reminderSentDates: [],
      incidents: [
        {
          id: 'inc3',
          type: 'Threw dumbbells or barbell',
          note: 'Dropped 15 kg dumbbells after curls',
          date: today,
        },
      ],
    },
  ];
}

export function loadMembers(userId = 'demo') {
  const key = storageKeyFor(userId);
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      const initial = userId === 'demo' ? createSeedMembers() : [];
      localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : userId === 'demo' ? createSeedMembers() : [];
  } catch {
    return userId === 'demo' ? createSeedMembers() : [];
  }
}

export function saveMembers(userId = 'demo', members = []) {
  localStorage.setItem(storageKeyFor(userId), JSON.stringify(members));
  setDoc(membersDocFor(userId), { items: members }).catch(() => {});
}

export function subscribeToMembers(userId = 'demo', onData) {
  return onSnapshot(
    membersDocFor(userId),
    (snap) => {
      if (snap.exists() && Array.isArray(snap.data().items)) {
        const items = snap.data().items;
        localStorage.setItem(storageKeyFor(userId), JSON.stringify(items));
        onData(items);
      } else {
        const initial = loadMembers(userId);
        setDoc(membersDocFor(userId), { items: initial }).catch(() => {});
        onData(initial);
      }
    },
    () => {}
  );
}

export function resetDemoData(userId = 'demo') {
  const initial = userId === 'demo' ? createSeedMembers() : [];
  localStorage.setItem(storageKeyFor(userId), JSON.stringify(initial));
  localStorage.setItem(RULES_KEY, JSON.stringify(GYM_RULES));
  setDoc(membersDocFor(userId), { items: initial }).catch(() => {});
  setDoc(RULES_DOC, { items: GYM_RULES }).catch(() => {});
  return initial;
}

export function loadRules() {
  try {
    const raw = localStorage.getItem(RULES_KEY);
    if (!raw) {
      localStorage.setItem(RULES_KEY, JSON.stringify(GYM_RULES));
      return GYM_RULES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : GYM_RULES;
  } catch {
    return GYM_RULES;
  }
}

export function saveRules(rules) {
  localStorage.setItem(RULES_KEY, JSON.stringify(rules));
  setDoc(RULES_DOC, { items: rules }).catch(() => {});
}

export function subscribeToRules(onData) {
  return onSnapshot(
    RULES_DOC,
    (snap) => {
      if (snap.exists() && Array.isArray(snap.data().items) && snap.data().items.length > 0) {
        const items = snap.data().items;
        localStorage.setItem(RULES_KEY, JSON.stringify(items));
        onData(items);
      } else {
        const seed = loadRules();
        setDoc(RULES_DOC, { items: seed }).catch(() => {});
      }
    },
    () => {}
  );
}

export function loadAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  setDoc(ACCOUNTS_DOC, { items: accounts }).catch(() => {});
}

export function subscribeToAccounts(onData) {
  return onSnapshot(
    ACCOUNTS_DOC,
    (snap) => {
      if (snap.exists() && Array.isArray(snap.data().items)) {
        const items = snap.data().items;
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(items));
        onData(items);
      }
    },
    () => {}
  );
}
