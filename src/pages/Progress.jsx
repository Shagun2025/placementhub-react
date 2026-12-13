import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DsaNavbar from '../components/DsaNavbar';
import {
  DSA_STORAGE_EVENT,
  getCompletedProblems,
  getDsaCatalogStats,
  getSavedProblems,
  getStreakDays,
  resetCompletedProblems,
  toggleCompletedProblem
} from '../utils/savedProblems';
import '../styles/styleh.css';
import '../styles/dsa.css';
import '../styles/progress.css';

function readMockInterviews() {
  try {
    const raw = localStorage.getItem('mockInterviews');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Progress Tracker page component
export default function Progress() {
  const catalogStats = useMemo(() => getDsaCatalogStats(), []);
  const [saved, setSaved] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [streak, setStreak] = useState(0);
  const [mockInterviews, setMockInterviews] = useState([]);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const loadProgress = useCallback(() => {
    setSaved(getSavedProblems());
    setCompleted(getCompletedProblems());
    setStreak(getStreakDays());
    setMockInterviews(readMockInterviews());
  }, []);

  useEffect(() => {
    loadProgress();
    window.addEventListener(DSA_STORAGE_EVENT, loadProgress);
    window.addEventListener('storage', loadProgress);
    return () => {
      window.removeEventListener(DSA_STORAGE_EVENT, loadProgress);
      window.removeEventListener('storage', loadProgress);
    };
  }, [loadProgress]);

  const savedSet = useMemo(
    () => new Set(saved.map((p) => p.name.toLowerCase())),
    [saved]
  );
  const completedSet = useMemo(
    () => new Set(completed.map((p) => p.name.toLowerCase())),
    [completed]
  );

  const savedCompletedCount = useMemo(
    () => saved.filter((p) => completedSet.has(p.name.toLowerCase())).length,
    [saved, completedSet]
  );

  const totalSheet = catalogStats.total || 110;
  const savedPct = Math.round((Math.min(saved.length, totalSheet) / totalSheet) * 100);
  const completedPct = Math.round((Math.min(completed.length, totalSheet) / totalSheet) * 100);
  const completionRate =
    saved.length > 0
      ? Math.round((savedCompletedCount / saved.length) * 100)
      : completedPct;

  const difficultyRows = useMemo(() => {
    const meta = [
      { key: 'easy', label: '🟢 Easy', color: '#10b981' },
      { key: 'medium', label: '🟡 Medium', color: '#f59e0b' },
      { key: 'hard', label: '🔴 Hard', color: '#ef4444' }
    ];

    return meta.map((item) => {
      const totalInDiff = catalogStats.difficulties[item.key] || 0;
      const completedInDiff = completed.filter(
        (c) => (c.difficulty || '').toLowerCase() === item.key
      ).length;
      const savedInDiff = saved.filter(
        (s) => (s.difficulty || '').toLowerCase() === item.key
      ).length;
      const pct = totalInDiff > 0 ? Math.min(100, Math.round((completedInDiff / totalInDiff) * 100)) : 0;

      return { ...item, totalInDiff, completedInDiff, savedInDiff, pct };
    });
  }, [catalogStats, completed, saved]);

  const categoryRows = useMemo(() => {
    return catalogStats.categories.map((cat) => {
      const totalInCat = cat.problems.length;
      let completedInCat = 0;
      let savedInCat = 0;

      cat.problems.forEach((p) => {
        const key = p.name.toLowerCase();
        if (completedSet.has(key)) completedInCat += 1;
        if (savedSet.has(key)) savedInCat += 1;
      });

      const pct = totalInCat > 0 ? Math.round((completedInCat / totalInCat) * 100) : 0;
      return {
        category: cat.category,
        totalInCat,
        completedInCat,
        savedInCat,
        pct
      };
    });
  }, [catalogStats, completedSet, savedSet]);

  const activeCategoryRows = useMemo(
    () => categoryRows.filter((c) => c.savedInCat > 0 || c.completedInCat > 0),
    [categoryRows]
  );

  const visibleCategories = showAllCategories ? categoryRows : activeCategoryRows;

  const interviewStats = useMemo(() => {
    if (!mockInterviews.length) {
      return { count: 0, avgScore: null, pct: 0, recent: [] };
    }
    const totalScore = mockInterviews.reduce((acc, item) => acc + (Number(item.score) || 0), 0);
    const avgScore = (totalScore / mockInterviews.length).toFixed(1);
    const pct = Math.min(100, Math.round((Number(avgScore) / 10) * 100));
    return {
      count: mockInterviews.length,
      avgScore,
      pct,
      recent: mockInterviews.slice(-3).reverse()
    };
  }, [mockInterviews]);

  const handleReset = () => {
    if (window.confirm('Reset all completed progress?')) {
      resetCompletedProblems();
      loadProgress();
    }
  };

  const handleExport = () => {
    const data = JSON.stringify({ saved, completed, streak }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dsa-theme-root progress-page-root">
      <Navbar />
      <main className="dsa-main">
        <div className="dsa-container">
          <DsaNavbar />

          <section className="dsa-content">
            <header className="dsa-header">
              <h1 className="dsa-title">
                <span className="title-primary">Progress Tracker -</span>
                <span className="title-accent">Your DSA Journey</span>
              </h1>

              <div className="header-description">
                <ul className="description-list">
                  <li>Monitor your problem-solving and saved-problem progress</li>
                  <li>View statistics by difficulty level and category</li>
                  <li>Track completion rate and maintain your streak 🔥</li>
                </ul>
              </div>

              <div className="header-actions">
                <button className="action-pill" onClick={loadProgress}>
                  <i className="fas fa-sync"></i> Refresh
                </button>
                <button className="action-pill" onClick={handleReset}>
                  <i className="fas fa-redo"></i> Reset
                </button>
                <button className="action-pill" onClick={handleExport}>
                  <i className="fas fa-download"></i> Export
                </button>
              </div>
            </header>

            <div className="progress-container">
              <div className="progress-stats">
                <div className="stat-card">
                  <div className="stat-value" id="totalProblems">{saved.length}</div>
                  <div className="stat-label">Saved Problems</div>
                  <div className="progress-bar">
                    <div className="progress-fill" id="savedBar" style={{ width: `${savedPct}%` }}></div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-value" id="completedCount">{completed.length}</div>
                  <div className="stat-label">Completed ({totalSheet} total)</div>
                  <div className="progress-bar">
                    <div className="progress-fill" id="completedBar" style={{ width: `${completedPct}%` }}></div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-value" id="completionRate">{completionRate}%</div>
                  <div className="stat-label">
                    {saved.length > 0
                      ? `Saved Completed (${savedCompletedCount}/${saved.length})`
                      : 'Completion Rate'}
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" id="rateBar" style={{ width: `${completionRate}%` }}></div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-value" id="streakDays">{streak}</div>
                  <div className="stat-label">Day Streak 🔥</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value" id="interviewAvgScore">
                    {interviewStats.avgScore !== null ? `${interviewStats.avgScore}/10` : '-'}
                  </div>
                  <div className="stat-label">Interview Avg /10 🤖</div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      id="interviewScoreBar"
                      style={{ width: `${interviewStats.pct}%`, background: 'var(--accent-tertiary)' }}
                    ></div>
                  </div>
                </div>
              </div>

              <h2 style={{ color: 'var(--text-primary)' }}>Progress by Difficulty</h2>
              <div className="difficulty-breakdown">
                {difficultyRows.map((d) => (
                  <div key={d.key} className="difficulty-card">
                    <h3 style={{ color: d.color }}>{d.label}</h3>
                    <p id={`${d.key}Count`} style={{ color: 'var(--text-secondary)', marginBottom: '6px' }}>
                      {d.completedInDiff} / {d.totalInDiff} completed
                    </p>
                    <p style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem', marginTop: 0 }}>
                      Saved: <strong>{d.savedInDiff}</strong>
                    </p>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        id={`${d.key}Bar`}
                        style={{ width: `${d.pct}%`, background: d.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <h2 style={{ color: 'var(--text-primary)', margin: 0 }}>Progress by Category</h2>
                <button
                  className="action-pill"
                  onClick={() => setShowAllCategories((prev) => !prev)}
                >
                  {showAllCategories ? 'Show Active Categories' : `Show All ${categoryRows.length} Topics`}
                </button>
              </div>
              <div className="category-progress" id="categoryProgress" style={{ marginTop: '16px' }}>
                {visibleCategories.length === 0 ? (
                  <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--spacing-2xl) var(--spacing-lg)' }}>
                    Save or complete problems from the <Link to="/dsa" style={{ color: 'var(--primary)' }}>DSA Sheet</Link> to see your category breakdown.
                  </p>
                ) : (
                  visibleCategories.map((cat) => (
                    <div key={cat.category} className="category-item">
                      <div className="category-name">
                        {cat.category}
                        {cat.savedInCat > 0 && (
                          <span style={{ display: 'block', fontSize: '12px', color: '#ec4899', fontWeight: 500 }}>
                            {cat.savedInCat} saved
                          </span>
                        )}
                      </div>
                      <div className="category-stats">
                        <div className="category-bar">
                          <div className="progress-bar" style={{ marginTop: 0 }}>
                            <div
                              className="progress-fill"
                              style={{ width: `${cat.pct}%`, background: 'var(--primary)' }}
                            ></div>
                          </div>
                        </div>
                        <div className="category-count">
                          {cat.completedInCat}/{cat.totalInCat}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <h2 style={{ color: 'var(--text-primary)', margin: 0 }}>
                  Saved Problems ({saved.length})
                </h2>
                <Link to="/saved" className="action-pill" style={{ textDecoration: 'none' }}>
                  <i className="fas fa-bookmark"></i> Open Saved Page
                </Link>
              </div>
              <div className="category-progress" style={{ marginTop: '16px' }}>
                {saved.length === 0 ? (
                  <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--spacing-xl) var(--spacing-lg)' }}>
                    No saved problems yet. Bookmark questions in the <Link to="/dsa" style={{ color: 'var(--primary)' }}>DSA Sheet</Link> to track them here.
                  </p>
                ) : (
                  saved.map((problem) => {
                    const isDone = completedSet.has(problem.name.toLowerCase());
                    return (
                      <div key={problem.id || problem.name} className="category-item">
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                            {problem.name}
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                            {(problem.difficulty || 'medium').toUpperCase()}
                            {problem.category ? ` · ${problem.category}` : ''}
                          </div>
                        </div>
                        <button
                          className="action-pill"
                          onClick={() => {
                            toggleCompletedProblem(problem);
                            loadProgress();
                          }}
                          style={
                            isDone
                              ? { borderColor: '#10b981', color: '#10b981' }
                              : undefined
                          }
                        >
                          <i className={isDone ? 'fas fa-check-circle' : 'far fa-check-circle'}></i>{' '}
                          {isDone ? 'Completed' : 'Mark Complete'}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              <h2 style={{ color: 'var(--text-primary)', marginTop: 'var(--spacing-2xl)' }}>
                AI Mock Interview Performance
              </h2>
              <div className="difficulty-card" style={{ marginTop: 'var(--spacing-sm)', borderLeft: '4px solid var(--accent-tertiary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ color: 'var(--primary-light)', margin: 0 }}>
                      Completed Sessions: <span id="interviewCount">{interviewStats.count}</span>
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0', fontSize: '0.9rem' }}>
                      Average Score:{' '}
                      <strong id="interviewAvgText" style={{ color: 'var(--accent-tertiary)' }}>
                        {interviewStats.avgScore !== null
                          ? `${interviewStats.avgScore} / 10 (${interviewStats.pct}%)`
                          : 'None yet'}
                      </strong>
                    </p>
                  </div>
                  <Link
                    to="/mock-interview"
                    className="action-pill"
                    style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <i className="fas fa-user-astronaut"></i> Go to Mock Interview
                  </Link>
                </div>
                <div id="recentInterviewsList" style={{ marginTop: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {interviewStats.recent.length === 0 ? (
                    'No mock interview sessions recorded yet. Practice with the AI Interviewer to see your progress!'
                  ) : (
                    interviewStats.recent.map((session, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '8px 0',
                          borderBottom: '1px solid var(--border)'
                        }}
                      >
                        <span>
                          <strong>{session.problemName || 'Problem'}</strong>{' '}
                          <small style={{ color: 'var(--text-tertiary)', marginLeft: '8px' }}>
                            {session.date || ''}
                          </small>
                        </span>
                        <span style={{ color: 'var(--accent-tertiary)', fontWeight: 600 }}>
                          {session.score}/10
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div
                style={{
                  background: 'var(--surface)',
                  borderLeft: '4px solid var(--primary)',
                  padding: 'var(--spacing-lg)',
                  borderRadius: 'var(--radius-lg)',
                  marginTop: 'var(--spacing-3xl)'
                }}
              >
                <h3 style={{ color: 'var(--primary)' }}>💡 Pro Tips</h3>
                <ul style={{ color: 'var(--text-secondary)' }}>
                  <li>Save important interview problems</li>
                  <li>Practice 3-5 problems daily</li>
                  <li>Focus on understanding the approach</li>
                  <li>Start with Easy problems to build confidence</li>
                  <li>Maintain a daily streak for consistency</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
