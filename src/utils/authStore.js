import { DSA_STORAGE_EVENT } from './savedProblems';

export const AUTH_STORAGE_EVENT = 'placementhub-auth-updated';

const USERS_KEY = 'placementhub_users_v1';
const SESSION_KEY = 'placementhub_session_v1';
const SNAPSHOT_PREFIX = 'placementhub_user_snapshot_';
const ACTIVE_OWNER_KEY = 'placementhub_active_owner_v1';

export const DEMO_USER_CREDENTIALS = {
  email: 'aman@placementhub.com',
  password: 'demo123',
  fullName: 'Aman Sharma',
  branch: 'Computer Science',
  batch: '2026'
};

// Keys owned per signed-in account so each user sees their own progress
// without modifying any teammate page's localStorage key names.
const USER_SCOPED_KEYS = [
  'completedProblems',
  'savedProblems',
  'solvedProblems',
  'dsaProgress',
  'streak',
  'dsaStreakLastDate',
  'placementhub_aptitude_v1',
  'placementhub_aptitude_qotd_v1',
  'mockInterviews',
  'placementhub_quiz_history',
  'placementhubQuizStreak',
  'placementhubQuizDay',
  'placementhubQuizAttemptV2',
  'downloadedNotes',
  'placementhub_exp_saved_v1',
  'placementhub_exp_helpful_v1',
  'placementhub_resume_v1'
];

function notifyAuthAndProgressUpdated() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(AUTH_STORAGE_EVENT));
  window.dispatchEvent(new CustomEvent(DSA_STORAGE_EVENT));
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function getDemoUsers() {
  return [
    {
      id: 'user-demo-aman',
      fullName: DEMO_USER_CREDENTIALS.fullName,
      email: DEMO_USER_CREDENTIALS.email,
      password: DEMO_USER_CREDENTIALS.password,
      branch: DEMO_USER_CREDENTIALS.branch,
      batch: DEMO_USER_CREDENTIALS.batch,
      isDemo: true,
      createdAt: '2026-08-01T09:00:00.000Z'
    }
  ];
}

function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getAllUsers() {
  const demos = getDemoUsers();
  const registered = getRegisteredUsers();
  const byEmail = new Map();
  demos.forEach((u) => byEmail.set(normalizeEmail(u.email), u));
  registered.forEach((u) => byEmail.set(normalizeEmail(u.email), u));
  return Array.from(byEmail.values());
}

function sanitizeUser(user) {
  if (!user) return null;
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

function readSnapshot(ownerKey) {
  try {
    const raw = localStorage.getItem(`${SNAPSHOT_PREFIX}${ownerKey}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function writeSnapshot(ownerKey, data) {
  try {
    localStorage.setItem(`${SNAPSHOT_PREFIX}${ownerKey}`, JSON.stringify(data));
  } catch (err) {
    console.warn('Could not save user progress snapshot:', err);
  }
}

function captureCurrentWorkspaceData() {
  const snapshot = {};
  USER_SCOPED_KEYS.forEach((key) => {
    const val = localStorage.getItem(key);
    if (val !== null) {
      snapshot[key] = val;
    }
  });
  return snapshot;
}

function applyWorkspaceData(snapshot) {
  USER_SCOPED_KEYS.forEach((key) => {
    localStorage.removeItem(key);
  });
  if (snapshot && typeof snapshot === 'object') {
    Object.entries(snapshot).forEach(([key, val]) => {
      if (USER_SCOPED_KEYS.includes(key) && typeof val === 'string') {
        localStorage.setItem(key, val);
      }
    });
  }
}

function buildDemoStarterSnapshot() {
  const now = Date.now();
  const today = new Date();
  const todayDateStr = today.toDateString();
  const todayLocalKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const completedProblems = [
    {
      id: 'reverse-array',
      name: 'Reverse Array',
      difficulty: 'easy',
      category: 'Array (Part 1)',
      section: 'Day 1: Array (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/reverse-string/',
      completedAt: new Date(now - 5 * 86400000).toLocaleString()
    },
    {
      id: 'two-sum-problem',
      name: 'Two Sum Problem',
      difficulty: 'easy',
      category: 'Array (Part 1)',
      section: 'Day 1: Array (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/two-sum/',
      completedAt: new Date(now - 4 * 86400000).toLocaleString()
    },
    {
      id: 'max-subarray-sum-kadane-s',
      name: "Max Subarray Sum (Kadane's)",
      difficulty: 'medium',
      category: 'Array (Part 1)',
      section: 'Day 1: Array (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/maximum-subarray/',
      completedAt: new Date(now - 3 * 86400000).toLocaleString()
    },
    {
      id: 'longest-substring-without-repeating',
      name: 'Longest Substring Without Repeating',
      difficulty: 'medium',
      category: 'Strings (Part 1)',
      section: 'Day 2: Strings (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
      completedAt: new Date(now - 2 * 86400000).toLocaleString()
    },
    {
      id: 'reverse-linked-list',
      name: 'Reverse Linked List',
      difficulty: 'easy',
      category: 'Linked List (Part 1)',
      section: 'Day 3: Linked List (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/reverse-linked-list/',
      completedAt: new Date(now - 2 * 86400000).toLocaleString()
    },
    {
      id: 'valid-parentheses',
      name: 'Valid Parentheses',
      difficulty: 'easy',
      category: 'Stacks & Queues',
      section: 'Day 5: Stacks & Queues',
      practiceUrl: 'https://leetcode.com/problems/valid-parentheses/',
      completedAt: new Date(now - 86400000).toLocaleString()
    },
    {
      id: 'climbing-stairs',
      name: 'Climbing Stairs',
      difficulty: 'easy',
      category: 'Dynamic Programming (Part 1)',
      section: 'Day 10: Dynamic Programming (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/climbing-stairs/',
      completedAt: new Date(now - 3600000 * 6).toLocaleString()
    },
    {
      id: '3sum-problem',
      name: '3Sum Problem',
      difficulty: 'medium',
      category: 'Array (Part 1)',
      section: 'Day 1: Array (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/3sum/',
      completedAt: new Date(now - 3600000 * 2).toLocaleString()
    }
  ];

  const savedProblems = [
    {
      id: 'lru-cache',
      name: 'LRU Cache',
      difficulty: 'hard',
      category: 'Linked List (Part 1)',
      section: 'Day 3: Linked List (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/lru-cache/',
      savedAt: new Date(now - 86400000).toLocaleString()
    },
    {
      id: 'longest-consecutive-sequence',
      name: 'Longest Consecutive Sequence',
      difficulty: 'hard',
      category: 'Array (Part 1)',
      section: 'Day 1: Array (Part 1)',
      practiceUrl: 'https://leetcode.com/problems/longest-consecutive/',
      savedAt: new Date(now - 2 * 86400000).toLocaleString()
    }
  ];

  const aptitudeProgress = {
    doneIds: [
      'quant-1-q1', 'quant-1-q2', 'quant-2-q1', 'quant-2-q2', 'quant-3-q1', 'quant-4-q1',
      'logical-1-q1', 'logical-1-q2', 'logical-2-q1', 'logical-3-q1',
      'verbal-1-q1', 'verbal-2-q1'
    ],
    bookmarkedQuestions: ['quant-2-q1', 'logical-2-q1'],
    bookmarkedFormulas: ['quant-1::0'],
    mistakeIds: ['quant-3-q2']
  };

  const mockInterviews = [
    {
      id: 'session_demo_1',
      problemId: 'two-sum-problem',
      problemName: 'Two Sum Problem',
      difficulty: 'Easy',
      date: new Date(now - 3 * 86400000).toLocaleDateString(),
      score: 8.5,
      summary: 'Explained hash map trade-offs clearly and handled edge cases cleanly.'
    },
    {
      id: 'session_demo_2',
      problemId: 'max-subarray-sum-kadane-s',
      problemName: "Max Subarray Sum (Kadane's)",
      difficulty: 'Medium',
      date: new Date(now - 86400000).toLocaleDateString(),
      score: 8,
      summary: 'Strong optimization from O(n^2) brute force to O(n) Kadane approach.'
    }
  ];

  const quizHistory = [
    {
      id: 'quiz_demo_1',
      subject: 'Java',
      label: 'Java Basics',
      correct: 4,
      wrong: 1,
      unanswered: 0,
      total: 5,
      percent: 80,
      timeUsed: 74,
      completedAt: new Date(now - 2 * 86400000).toISOString()
    },
    {
      id: 'quiz_demo_2',
      subject: 'DSA',
      label: 'Searching & Sorting',
      correct: 5,
      wrong: 0,
      unanswered: 0,
      total: 5,
      percent: 100,
      timeUsed: 62,
      completedAt: new Date(now - 86400000).toISOString()
    }
  ];

  const resume = {
    name: 'Aman_Resume_2026.pdf',
    sizeKB: 412,
    uploadedAt: '2 Aug 2026',
    updatedAt: new Date(now - 4 * 86400000).toISOString(),
    status: 'Under Review',
    dataUrl: ''
  };

  return {
    completedProblems: JSON.stringify(completedProblems),
    savedProblems: JSON.stringify(savedProblems),
    solvedProblems: JSON.stringify(completedProblems.map((p) => p.name)),
    dsaProgress: JSON.stringify({
      solved: completedProblems.length,
      streak: 5,
      easy: 5,
      medium: 3,
      hard: 0
    }),
    streak: '5',
    dsaStreakLastDate: todayDateStr,
    placementhub_aptitude_v1: JSON.stringify(aptitudeProgress),
    placementhub_aptitude_qotd_v1: JSON.stringify({ streak: 3, lastSolvedDate: todayLocalKey }),
    mockInterviews: JSON.stringify(mockInterviews),
    placementhub_quiz_history: JSON.stringify(quizHistory),
    placementhubQuizStreak: '2',
    placementhubQuizDay: todayDateStr,
    placementhub_resume_v1: JSON.stringify(resume)
  };
}

function switchWorkspaceOwner(nextOwnerEmail) {
  const prevOwner = localStorage.getItem(ACTIVE_OWNER_KEY) || 'guest';
  const nextOwner = nextOwnerEmail ? normalizeEmail(nextOwnerEmail) : 'guest';

  if (prevOwner === nextOwner) {
    // Ensure demo user gets starter data if workspace is completely empty
    if (nextOwner === normalizeEmail(DEMO_USER_CREDENTIALS.email) && !readSnapshot(nextOwner)) {
      const current = captureCurrentWorkspaceData();
      const hasAnyData = Object.keys(current).length > 0;
      if (!hasAnyData) {
        const seeded = buildDemoStarterSnapshot();
        writeSnapshot(nextOwner, seeded);
        applyWorkspaceData(seeded);
      }
    }
    return;
  }

  // Persist outgoing user's data
  writeSnapshot(prevOwner, captureCurrentWorkspaceData());

  // Load incoming user's snapshot (or seed demo user on first sign-in)
  let nextSnapshot = readSnapshot(nextOwner);
  if (!nextSnapshot && nextOwner === normalizeEmail(DEMO_USER_CREDENTIALS.email)) {
    nextSnapshot = buildDemoStarterSnapshot();
    writeSnapshot(nextOwner, nextSnapshot);
  }

  applyWorkspaceData(nextSnapshot);
  localStorage.setItem(ACTIVE_OWNER_KEY, nextOwner);
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

export function signInUser(email, password, remember = true) {
  const cleanEmail = normalizeEmail(email);
  const users = getAllUsers();
  const matched = users.find((u) => normalizeEmail(u.email) === cleanEmail);

  if (!matched || matched.password !== password) {
    return {
      ok: false,
      error: 'Invalid email or password. Use the demo credentials below or create a new account.'
    };
  }

  switchWorkspaceOwner(cleanEmail);

  const safeUser = sanitizeUser(matched);
  const serialized = JSON.stringify(safeUser);
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  if (remember) {
    localStorage.setItem(SESSION_KEY, serialized);
  } else {
    sessionStorage.setItem(SESSION_KEY, serialized);
  }

  notifyAuthAndProgressUpdated();
  return { ok: true, user: safeUser };
}

export function signUpUser({ fullName, email, password, remember = true }) {
  const cleanEmail = normalizeEmail(email);
  const cleanName = String(fullName || '').trim();
  const users = getAllUsers();

  if (users.some((u) => normalizeEmail(u.email) === cleanEmail)) {
    return {
      ok: false,
      error: 'An account with this email already exists. Please sign in instead.'
    };
  }

  const newUser = {
    id: `user_${Date.now()}`,
    fullName: cleanName,
    email: cleanEmail,
    password,
    isDemo: false,
    createdAt: new Date().toISOString()
  };

  const registered = getRegisteredUsers();
  registered.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(registered));

  // New accounts start with a clean workspace
  writeSnapshot(cleanEmail, {});
  switchWorkspaceOwner(cleanEmail);

  const safeUser = sanitizeUser(newUser);
  const serialized = JSON.stringify(safeUser);
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  if (remember) {
    localStorage.setItem(SESSION_KEY, serialized);
  } else {
    sessionStorage.setItem(SESSION_KEY, serialized);
  }

  notifyAuthAndProgressUpdated();
  return { ok: true, user: safeUser };
}

export function signOutUser() {
  switchWorkspaceOwner('guest');
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  notifyAuthAndProgressUpdated();
}
