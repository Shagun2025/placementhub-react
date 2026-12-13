import { problems as dsaCatalog } from '../data/dsaProblems';
import { APTITUDE_SUBJECTS } from '../data/aptitudeData';
import ExperienceStore from './experienceStore';
import {
  getCompletedProblems,
  getDsaCatalogStats,
  getSavedProblems,
  getStreakDays
} from './savedProblems';

export const RESUME_STORAGE_KEY = 'placementhub_resume_v1';
export const QUIZ_HISTORY_KEY = 'placementhub_quiz_history';
export const DASHBOARD_UPDATE_EVENT = 'placementhub-dashboard-updated';

const DSA_TRACKS = [
  {
    id: 'arrays-strings',
    label: 'Arrays, Strings & Sliding Window',
    difficultyClass: 'difficulty-easy',
    categories: ['Array (Part 1)', 'Strings (Part 1)', 'Sliding Window & Hash Maps']
  },
  {
    id: 'linked-list-stacks',
    label: 'Linked Lists, Stacks & Queues',
    difficultyClass: 'difficulty-easy',
    categories: ['Linked List (Part 1)', 'Linked List (Part 2)', 'Stacks & Queues']
  },
  {
    id: 'trees-tries',
    label: 'Trees, BST & Tries',
    difficultyClass: 'difficulty-medium',
    categories: [
      'Binary Trees (Part 1)',
      'Binary Trees (Part 2)',
      'BST (Part 1)',
      'Trie & Hashing',
      'Advanced Trees & Intervals'
    ]
  },
  {
    id: 'sorting-greedy-heaps',
    label: 'Sorting, Heaps, Greedy & Bits',
    difficultyClass: 'difficulty-medium',
    categories: [
      'Sorting & Searching (Part 1)',
      'Heaps & Priority Queues',
      'Greedy Algorithms',
      'Bit Manipulation'
    ]
  },
  {
    id: 'graphs-backtracking',
    label: 'Graphs & Backtracking',
    difficultyClass: 'difficulty-hard',
    categories: [
      'Graphs & DFS',
      'BFS & Graphs (Part 2)',
      'Backtracking (Part 1)',
      'Backtracking (Part 2)'
    ]
  },
  {
    id: 'dp-matrix',
    label: 'Dynamic Programming & Matrix',
    difficultyClass: 'difficulty-hard',
    categories: [
      'Dynamic Programming (Part 1)',
      'DP (Part 2) - Longest Subsequence',
      'DP (Part 3) - 2D DP',
      'Matrix & Advanced Topics',
      'Final Hard Problems & Review'
    ]
  }
];

function safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function parseTimestamp(value) {
  if (!value) return 0;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatDisplayTime(value) {
  if (!value) return 'Recently';
  if (typeof value === 'number' && Number.isFinite(value)) {
    return new Date(value).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }
  const ts = Date.parse(value);
  if (!Number.isFinite(ts)) return String(value);
  const diffMs = Date.now() - ts;
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} min ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hr${diffHours === 1 ? '' : 's'} ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return new Date(ts).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function getResumeData() {
  const saved = safeReadJson(RESUME_STORAGE_KEY, null);
  if (!saved || !saved.name) return null;
  return saved;
}

export function saveResumeData(resumeObj) {
  try {
    localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resumeObj));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(DASHBOARD_UPDATE_EVENT));
    }
    return true;
  } catch (err) {
    console.warn('Could not save resume:', err);
    return false;
  }
}

export function getDashboardSnapshot() {
  // 1. DSA stats (from savedProblems.js + dsaProblems.js)
  const completedProblems = getCompletedProblems();
  const savedProblems = getSavedProblems();
  const catalogStats = getDsaCatalogStats();
  const dsaStreak = getStreakDays();
  const completedNames = new Set(completedProblems.map((p) => p.name.toLowerCase()));

  const dsaTotal = catalogStats.total || dsaCatalog.length || 110;
  const dsaCompletedCount = completedProblems.length;
  const dsaPct = dsaTotal > 0 ? Math.min(100, Math.round((dsaCompletedCount / dsaTotal) * 100)) : 0;

  const dsaTracks = DSA_TRACKS.map((track) => {
    const trackProblems = dsaCatalog.filter((p) => track.categories.includes(p.category));
    const solvedInTrack = trackProblems.filter((p) =>
      completedNames.has(p.name.toLowerCase())
    ).length;
    const totalInTrack = trackProblems.length;
    const pct = totalInTrack > 0 ? Math.round((solvedInTrack / totalInTrack) * 100) : 0;
    return {
      ...track,
      solved: solvedInTrack,
      total: totalInTrack,
      pct
    };
  });

  // 2. Aptitude stats (from Aptitude.jsx localStorage keys + aptitudeData.js)
  const aptRaw = safeReadJson('placementhub_aptitude_v1', {});
  const aptDoneIds = Array.isArray(aptRaw.doneIds) ? aptRaw.doneIds : [];
  const aptMistakeIds = Array.isArray(aptRaw.mistakeIds) ? aptRaw.mistakeIds : [];
  const aptBookmarkedQuestions = Array.isArray(aptRaw.bookmarkedQuestions)
    ? aptRaw.bookmarkedQuestions
    : [];
  const aptBookmarkedFormulas = Array.isArray(aptRaw.bookmarkedFormulas)
    ? aptRaw.bookmarkedFormulas
    : [];
  const aptQotd = safeReadJson('placementhub_aptitude_qotd_v1', { streak: 0, lastSolvedDate: null });
  const aptDoneSet = new Set(aptDoneIds);
  const aptMistakeSet = new Set(aptMistakeIds);

  const aptitudeSubjects = APTITUDE_SUBJECTS.map((subject) => {
    const questionIds = subject.topics.flatMap((t) => t.questions.map((q) => q.id));
    const solvedCount = questionIds.filter((id) => aptDoneSet.has(id)).length;
    const mistakesCount = questionIds.filter((id) => aptMistakeSet.has(id)).length;
    const totalCount = questionIds.length;
    const pct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;
    return {
      id: subject.id,
      label: subject.label.replace(' Aptitude', ''),
      fullLabel: subject.label,
      solved: solvedCount,
      total: totalCount,
      mistakes: mistakesCount,
      pct
    };
  });

  const aptTotalQuestions = aptitudeSubjects.reduce((sum, s) => sum + s.total, 0);
  const aptTotalSolved = aptitudeSubjects.reduce((sum, s) => sum + s.solved, 0);
  const aptOverallPct =
    aptTotalQuestions > 0 ? Math.round((aptTotalSolved / aptTotalQuestions) * 100) : 0;

  // 3. AI Mock Interviews (from MockInterview.jsx)
  const mockInterviewsRaw = safeReadJson('mockInterviews', []);
  const mockInterviews = Array.isArray(mockInterviewsRaw) ? mockInterviewsRaw : [];
  const mockAvgScore =
    mockInterviews.length > 0
      ? Number(
          (
            mockInterviews.reduce((sum, item) => sum + (Number(item.score) || 0), 0) /
            mockInterviews.length
          ).toFixed(1)
        )
      : null;

  // 4. Mock Quizzes (from Quiz.jsx)
  const quizHistoryRaw = safeReadJson(QUIZ_HISTORY_KEY, []);
  const quizHistory = Array.isArray(quizHistoryRaw) ? quizHistoryRaw : [];
  const quizAvgPct =
    quizHistory.length > 0
      ? Math.round(
          quizHistory.reduce((sum, item) => sum + (Number(item.percent) || 0), 0) /
            quizHistory.length
        )
      : null;
  const quizStreak = parseInt(localStorage.getItem('placementhubQuizStreak'), 10) || 0;

  // 5. Notes & Interview Experiences
  const downloadedNotesRaw = safeReadJson('downloadedNotes', []);
  const downloadedNotes = Array.isArray(downloadedNotesRaw) ? downloadedNotesRaw : [];
  const sharedExperiences = ExperienceStore.getAll();
  const savedExperienceIdsRaw = safeReadJson('placementhub_exp_saved_v1', []);
  const savedExperienceIds = Array.isArray(savedExperienceIdsRaw) ? savedExperienceIdsRaw : [];

  // 6. Resume
  const resume = getResumeData();

  // 7. Combined Streak & Overall Progress
  const currentStreak = Math.max(dsaStreak, Number(aptQotd.streak) || 0, quizStreak);

  // Weighted readiness: 50% DSA + 30% Aptitude + 20% Practice Assessments (Mock Interviews & Quizzes)
  const practiceTargetScore = Math.min(
    100,
    Math.round(((mockInterviews.length + quizHistory.length) / 5) * 100)
  );
  const overallProgress = Math.min(
    100,
    Math.round(dsaPct * 0.5 + aptOverallPct * 0.3 + practiceTargetScore * 0.2)
  );

  // 8. Recent Activity Feed (aggregated from real user actions)
  const activities = [];

  completedProblems.forEach((p, idx) => {
    activities.push({
      id: `dsa-${p.id || idx}`,
      icon: 'fas fa-code',
      tone: 'blue',
      title: `Solved "${p.name}"`,
      desc: `${p.category || 'DSA Sheet'} · ${(p.difficulty || 'medium').toUpperCase()}`,
      time: formatDisplayTime(p.completedAt),
      ts: parseTimestamp(p.completedAt) || idx + 1,
      to: '/dsa'
    });
  });

  mockInterviews.forEach((session, idx) => {
    activities.push({
      id: `mock-${session.id || idx}`,
      icon: 'fas fa-robot',
      tone: 'purple',
      title: `Completed AI Mock Interview: "${session.problemName || 'DSA Problem'}"`,
      desc: `Scored ${session.score}/10 · ${session.difficulty || 'Medium'}`,
      time: formatDisplayTime(session.date),
      ts: parseTimestamp(session.date) || idx + 1,
      to: '/mock-interview'
    });
  });

  quizHistory.forEach((q, idx) => {
    activities.push({
      id: `quiz-${q.id || idx}`,
      icon: 'fas fa-pen-fancy',
      tone: 'purple',
      title: `Completed ${q.label || q.subject} Mock Test`,
      desc: `Scored ${q.correct}/${q.total} (${q.percent}%)`,
      time: formatDisplayTime(q.completedAt),
      ts: parseTimestamp(q.completedAt) || idx + 1,
      to: '/quiz'
    });
  });

  downloadedNotes.forEach((note, idx) => {
    activities.push({
      id: `note-${note.id || idx}`,
      icon: 'fas fa-book',
      tone: 'blue',
      title: `Downloaded "${note.title}" PDF notes`,
      desc: 'Saved to your offline DSA notes',
      time: formatDisplayTime(note.downloadedAt),
      ts: parseTimestamp(note.downloadedAt) || idx + 1,
      to: '/notes'
    });
  });

  sharedExperiences.forEach((exp, idx) => {
    const companyName = ExperienceStore.COMPANIES[exp.company]?.name || exp.company || 'Company';
    activities.push({
      id: `exp-${exp.id || idx}`,
      icon: 'fas fa-comments',
      tone: 'amber',
      title: `Shared ${companyName} interview experience`,
      desc: exp.role ? `Role: ${exp.role}` : 'Community contribution',
      time: formatDisplayTime(exp.id),
      ts: typeof exp.id === 'number' ? exp.id : idx + 1,
      to: '/experience'
    });
  });

  if (resume) {
    activities.push({
      id: 'resume-upload',
      icon: 'fas fa-file-pdf',
      tone: 'green',
      title: `Uploaded ${resume.name}`,
      desc: `${resume.status || 'Under Review'} · ${resume.sizeKB} KB`,
      time: resume.uploadedAt || formatDisplayTime(resume.updatedAt),
      ts: parseTimestamp(resume.updatedAt) || 1,
      to: '/dashboard'
    });
  }

  if (aptTotalSolved > 0) {
    activities.push({
      id: 'aptitude-summary',
      icon: 'fas fa-calculator',
      tone: 'purple',
      title: `Solved ${aptTotalSolved} Aptitude Practice Question${aptTotalSolved === 1 ? '' : 's'}`,
      desc: `${aptBookmarkedQuestions.length} saved questions · ${aptBookmarkedFormulas.length} saved formulas`,
      time: aptQotd.lastSolvedDate ? formatDisplayTime(aptQotd.lastSolvedDate) : 'Active',
      ts: parseTimestamp(aptQotd.lastSolvedDate) || 1,
      to: '/aptitude'
    });
  }

  activities.sort((a, b) => b.ts - a.ts);

  return {
    overallProgress,
    currentStreak,
    dsa: {
      completedCount: dsaCompletedCount,
      totalCount: dsaTotal,
      pct: dsaPct,
      savedCount: savedProblems.length,
      streak: dsaStreak,
      tracks: dsaTracks
    },
    aptitude: {
      solvedCount: aptTotalSolved,
      totalCount: aptTotalQuestions,
      pct: aptOverallPct,
      mistakesCount: aptMistakeIds.length,
      savedCount: aptBookmarkedQuestions.length + aptBookmarkedFormulas.length,
      qotdStreak: Number(aptQotd.streak) || 0,
      subjects: aptitudeSubjects
    },
    mockInterview: {
      count: mockInterviews.length,
      avgScore: mockAvgScore,
      latest: mockInterviews.length > 0 ? mockInterviews[mockInterviews.length - 1] : null
    },
    quiz: {
      count: quizHistory.length,
      avgPercent: quizAvgPct,
      streak: quizStreak,
      latest: quizHistory.length > 0 ? quizHistory[quizHistory.length - 1] : null
    },
    resources: {
      downloadedNotesCount: downloadedNotes.length,
      sharedExperiencesCount: sharedExperiences.length,
      savedExperiencesCount: savedExperienceIds.length
    },
    resume,
    recentActivities: activities.slice(0, 7)
  };
}
