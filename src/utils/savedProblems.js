/**
 * Saved Problems Utility
 * Manages bookmarked DSA problems in localStorage ('savedProblems' key).
 */

const STORAGE_KEY = 'savedProblems';

export function getSavedProblems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error reading saved problems:', error);
    return [];
  }
}

export function saveProblem(problem) {
  try {
    const list = getSavedProblems();
    const exists = list.some((p) => (p.id && p.id === problem.id) || p.name === problem.name);
    if (!exists) {
      list.push(problem);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    }
    return false;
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
      list = list.filter((p) => p.id !== indexOrId && p.name !== indexOrId);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return list;
  } catch (error) {
    console.error('Error removing problem:', error);
    return getSavedProblems();
  }
}

export function isProblemSaved(idOrName) {
  const list = getSavedProblems();
  return list.some((p) => p.id === idOrName || p.name === idOrName);
}
