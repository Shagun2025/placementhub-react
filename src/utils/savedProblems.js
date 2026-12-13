/**
 * Saved & Completed DSA Problems Utility
 * Single source of truth for syncing bookmarked and completed DSA problems
 * across Dsa, Saved, and Progress pages via localStorage.
 */
import { getAll as getAllDsaProblems, getByName } from '../data/dsaProblems.js';

const SAVED_KEY = 'savedProblems';
const COMPLETED_KEY = 'completedProblems';
const SOLVED_KEY = 'solvedProblems';
const PROGRESS_KEY = 'dsaProgress';
const STREAK_KEY = 'streak';
const STREAK_DATE_KEY = 'dsaStreakLastDate';

export const DSA_STORAGE_EVENT = 'dsa-storage-updated';

function notifyStorageUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(DSA_STORAGE_EVENT));
  }
}

function normalizeName(problemOrName) {
  if (!problemOrName) return '';
  if (typeof problemOrName === 'string') return problemOrName.trim();
  return String(problemOrName.name || problemOrName.id || '').trim();
}

function matchesProblem(entry, target) {
  if (!entry || !target) return false;
  const targetId = typeof target === 'object' ? target.id : target;
  const targetName = normalizeName(target).toLowerCase();
  const entryName = normalizeName(entry).toLowerCase();

  if (typeof entry === 'string') {
    return entryName === targetName;
  }
  if (targetId && entry.id && entry.id === targetId) return true;
  return Boolean(targetName) && entryName === targetName;
}

function enrichProblem(problemOrName, extra = {}) {
  const rawName = normalizeName(problemOrName);
  const catalogMatch = rawName ? getByName(rawName) : null;
  const base = typeof problemOrName === 'object' && problemOrName ? problemOrName : {};

  const difficulty = String(
    base.difficulty || catalogMatch?.difficulty || extra.difficulty || 'medium'
  ).toLowerCase();

  return {
    ...base,
    id: base.id || catalogMatch?.id || rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: catalogMatch?.name || rawName,
    difficulty,
    category: base.category || catalogMatch?.category || 'General',
    section: base.section || catalogMatch?.section || '',
    practiceUrl: base.practiceUrl || catalogMatch?.practiceUrl || '',
    ...extra
  };
}

function readArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return [];
  }
}

function syncDerivedCompletionKeys(completedList) {
  const solvedNames = completedList.map((p) => p.name);
  localStorage.setItem(SOLVED_KEY, JSON.stringify(solvedNames));

  let easy = 0;
  let medium = 0;
  let hard = 0;
  completedList.forEach((p) => {
    const diff = String(p.difficulty || '').toLowerCase();
    if (diff === 'easy') easy += 1;
    else if (diff === 'medium') medium += 1;
    else if (diff === 'hard') hard += 1;
  });

  const existing = (() => {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
    } catch {
      return {};
    }
  })();

  const streak = getStreakDays();
  localStorage.setItem(
    PROGRESS_KEY,
    JSON.stringify({
      ...existing,
      solved: completedList.length,
      streak,
      easy,
      medium,
      hard
    })
  );
}

function bumpStreakForToday() {
  const today = new Date();
  const todayStr = today.toDateString();
  const lastDate = localStorage.getItem(STREAK_DATE_KEY);
  if (lastDate === todayStr) return;

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const current = parseInt(localStorage.getItem(STREAK_KEY), 10) || 0;

  const nextStreak = lastDate === yesterday.toDateString() ? current + 1 : Math.max(1, current);
  localStorage.setItem(STREAK_KEY, String(nextStreak));
  localStorage.setItem(STREAK_DATE_KEY, todayStr);
}

export function getSavedProblems() {
  return readArray(SAVED_KEY)
    .filter((item) => Boolean(normalizeName(item)))
    .map((item) => enrichProblem(item));
}

export function saveProblem(problem) {
  try {
    const list = getSavedProblems();
    if (list.some((item) => matchesProblem(item, problem))) {
      return false;
    }
    list.push(enrichProblem(problem, { savedAt: new Date().toLocaleString() }));
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
    notifyStorageUpdated();
    return true;
  } catch (error) {
    console.error('Error saving problem:', error);
    return false;
  }
}

export function removeSavedProblem(indexOrId) {
  try {
    let list = getSavedProblems();
    if (typeof indexOrId === 'number') {
      list.splice(indexOrId, 1);
    } else {
      list = list.filter((p) => !matchesProblem(p, indexOrId));
    }
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
    notifyStorageUpdated();
    return list;
  } catch (error) {
    console.error('Error removing problem:', error);
    return getSavedProblems();
  }
}

export function toggleSavedProblem(problem) {
  const list = getSavedProblems();
  const idx = list.findIndex((item) => matchesProblem(item, problem));
  if (idx === -1) {
    const enriched = enrichProblem(problem, { savedAt: new Date().toLocaleString() });
    list.push(enriched);
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
    notifyStorageUpdated();
    return { saved: true, problem: enriched, list };
  }
  const [removed] = list.splice(idx, 1);
  localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  notifyStorageUpdated();
  return { saved: false, problem: removed, list };
}

export function isProblemSaved(idOrName) {
  return getSavedProblems().some((p) => matchesProblem(p, idOrName));
}

export function getCompletedProblems() {
  const completedRaw = readArray(COMPLETED_KEY);
  const solvedRaw = readArray(SOLVED_KEY);

  const byKey = new Map();
  completedRaw.forEach((item) => {
    const enriched = enrichProblem(item);
    if (enriched.name) {
      byKey.set(enriched.name.toLowerCase(), enriched);
    }
  });

  // Merge any legacy checkbox-only solvedProblems entries if not already present
  let mergedLegacy = false;
  solvedRaw.forEach((nameOrObj) => {
    const name = normalizeName(nameOrObj);
    if (name && !byKey.has(name.toLowerCase())) {
      byKey.set(
        name.toLowerCase(),
        enrichProblem(nameOrObj, { completedAt: new Date().toLocaleString() })
      );
      mergedLegacy = true;
    }
  });

  const list = Array.from(byKey.values());
  if (mergedLegacy) {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(list));
  }
  return list;
}

export function isProblemCompleted(idOrName) {
  return getCompletedProblems().some((p) => matchesProblem(p, idOrName));
}

export function setProblemCompleted(problem, completed) {
  const list = getCompletedProblems();
  const idx = list.findIndex((item) => matchesProblem(item, problem));

  if (completed && idx === -1) {
    const enriched = enrichProblem(problem, { completedAt: new Date().toLocaleString() });
    list.push(enriched);
    bumpStreakForToday();
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(list));
    syncDerivedCompletionKeys(list);
    notifyStorageUpdated();
    return { completed: true, problem: enriched, list };
  }

  if (!completed && idx !== -1) {
    const [removed] = list.splice(idx, 1);
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(list));
    syncDerivedCompletionKeys(list);
    notifyStorageUpdated();
    return { completed: false, problem: removed, list };
  }

  return { completed: idx !== -1, problem: idx !== -1 ? list[idx] : enrichProblem(problem), list };
}

export function toggleCompletedProblem(problem) {
  const currentlyCompleted = isProblemCompleted(problem);
  return setProblemCompleted(problem, !currentlyCompleted);
}

export function setProblemsCompletedBatch(problems, completed) {
  const list = getCompletedProblems();
  const byKey = new Map(list.map((p) => [p.name.toLowerCase(), p]));

  problems.forEach((problem) => {
    const enriched = enrichProblem(problem, { completedAt: new Date().toLocaleString() });
    const key = enriched.name.toLowerCase();
    if (completed) {
      if (!byKey.has(key)) byKey.set(key, enriched);
    } else {
      byKey.delete(key);
    }
  });

  const nextList = Array.from(byKey.values());
  if (completed && nextList.length > list.length) {
    bumpStreakForToday();
  }
  localStorage.setItem(COMPLETED_KEY, JSON.stringify(nextList));
  syncDerivedCompletionKeys(nextList);
  notifyStorageUpdated();
  return nextList;
}

export function resetCompletedProblems() {
  localStorage.removeItem(COMPLETED_KEY);
  localStorage.removeItem(SOLVED_KEY);
  localStorage.removeItem(PROGRESS_KEY);
  notifyStorageUpdated();
}

export function getStreakDays() {
  return parseInt(localStorage.getItem(STREAK_KEY), 10) || 0;
}

export function getDsaCatalogStats() {
  const all = getAllDsaProblems();
  const difficulties = { easy: 0, medium: 0, hard: 0 };
  const categories = new Map();

  all.forEach((p) => {
    const diff = p.difficulty.toLowerCase();
    if (difficulties[diff] !== undefined) difficulties[diff] += 1;

    const cat = p.category || 'General';
    if (!categories.has(cat)) {
      categories.set(cat, { category: cat, section: p.section, problems: [] });
    }
    categories.get(cat).problems.push(p);
  });

  return {
    total: all.length,
    difficulties,
    categories: Array.from(categories.values())
  };
}
