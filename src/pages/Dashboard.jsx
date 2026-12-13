import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { AUTH_STORAGE_EVENT } from '../utils/authStore';
import {
  DASHBOARD_UPDATE_EVENT,
  getDashboardSnapshot,
  saveResumeData
} from '../utils/dashboardStore';
import { DSA_STORAGE_EVENT } from '../utils/savedProblems';
import '../styles/style.css';
import '../styles/dashboard.css';

// Dashboard page component
export default function Dashboard() {
  const fileInputRef = useRef(null);
  const { user } = useAuth();
  const [snapshot, setSnapshot] = useState(() => getDashboardSnapshot());
  const [resumeNotice, setResumeNotice] = useState('');

  const refreshDashboard = useCallback(() => {
    setSnapshot(getDashboardSnapshot());
  }, []);

  useEffect(() => {
    refreshDashboard();
    window.addEventListener(DSA_STORAGE_EVENT, refreshDashboard);
    window.addEventListener(AUTH_STORAGE_EVENT, refreshDashboard);
    window.addEventListener(DASHBOARD_UPDATE_EVENT, refreshDashboard);
    window.addEventListener('storage', refreshDashboard);
    window.addEventListener('focus', refreshDashboard);
    return () => {
      window.removeEventListener(DSA_STORAGE_EVENT, refreshDashboard);
      window.removeEventListener(AUTH_STORAGE_EVENT, refreshDashboard);
      window.removeEventListener(DASHBOARD_UPDATE_EVENT, refreshDashboard);
      window.removeEventListener('storage', refreshDashboard);
      window.removeEventListener('focus', refreshDashboard);
    };
  }, [refreshDashboard]);

  const handleResumeReplace = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeKB = Math.max(1, Math.round(file.size / 1024));
    const today = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const persist = (dataUrl = '') => {
      saveResumeData({
        name: file.name,
        sizeKB,
        uploadedAt: today,
        updatedAt: new Date().toISOString(),
        status: 'Uploaded',
        dataUrl
      });
      refreshDashboard();
      setResumeNotice(`Uploaded ${file.name} (${sizeKB} KB)`);
      setTimeout(() => setResumeNotice(''), 3000);
    };

    if (file.size <= 1.5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => persist(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => persist('');
      reader.readAsDataURL(file);
    } else {
      persist('');
    }
  };

  const handleResumeDownload = () => {
    const resume = snapshot.resume;
    if (!resume) {
      setResumeNotice('Upload a resume first to download it.');
      setTimeout(() => setResumeNotice(''), 2500);
      return;
    }

    if (resume.dataUrl) {
      const a = document.createElement('a');
      a.href = resume.dataUrl;
      a.download = resume.name;
      a.click();
      return;
    }

    // Fallback for pre-seeded demo resume metadata or oversized file
    const summaryText = [
      `PlacementHub Resume Record`,
      `Candidate: ${user?.fullName || 'Student'} (${user?.email || ''})`,
      `File: ${resume.name}`,
      `Uploaded: ${resume.uploadedAt} (${resume.sizeKB} KB)`,
      `Status: ${resume.status || 'Under Review'}`,
      ``,
      `Tip: Click "Replace" on your Dashboard to upload a local PDF/DOCX up to 1.5 MB for direct file download.`
    ].join('\n');
    const blob = new Blob([summaryText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resume.name.replace(/\.[^.]+$/, '')}_info.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const firstName = user?.fullName?.split(/\s+/)[0] || 'Student';
  const {
    overallProgress,
    currentStreak,
    dsa,
    aptitude,
    mockInterview,
    quiz,
    resources,
    resume,
    recentActivities
  } = snapshot;

  return (
    <div className="dashboard-page-root">
      <Navbar />

      <main>
        <div className="container">
          {/* Welcome Banner */}
          <section className="section" style={{ paddingBottom: 0 }}>
            <div className="welcome-banner">
              <div className="welcome-text">
                <p className="eyebrow">
                  Welcome back · {user?.email || 'Student Workspace'}
                </p>
                <h1>Hey {firstName}, let&apos;s keep the streak going! 🚀</h1>
                <p>
                  You&apos;ve solved <strong>{dsa.completedCount}</strong> of {dsa.totalCount} DSA problems,{' '}
                  <strong>{aptitude.solvedCount}</strong> aptitude questions, and completed{' '}
                  <strong>{mockInterview.count + quiz.count}</strong> mock sessions.
                </p>
              </div>
              <div className="progress-ring" style={{ '--percent': overallProgress }}>
                <div className="progress-ring-inner">
                  <span className="percent">{overallProgress}%</span>
                  <span className="label">Overall Progress</span>
                </div>
              </div>
            </div>

            {/* Quick Stats (Live & Linked to Pages) */}
            <div className="quick-stats-grid">
              <Link to="/dsa" className="quick-stat-card quick-stat-link">
                <div className="quick-stat-icon blue"><i className="fas fa-code"></i></div>
                <div className="quick-stat-info">
                  <div className="value">{dsa.completedCount} / {dsa.totalCount}</div>
                  <div className="label">DSA Problems Solved</div>
                </div>
              </Link>
              <Link to="/aptitude" className="quick-stat-card quick-stat-link">
                <div className="quick-stat-icon pink"><i className="fas fa-calculator"></i></div>
                <div className="quick-stat-info">
                  <div className="value">{aptitude.pct}%</div>
                  <div className="label">Aptitude ({aptitude.solvedCount}/{aptitude.totalCount})</div>
                </div>
              </Link>
              <Link to="/mock-interview" className="quick-stat-card quick-stat-link">
                <div className="quick-stat-icon green"><i className="fas fa-robot"></i></div>
                <div className="quick-stat-info">
                  <div className="value">
                    {mockInterview.avgScore !== null ? `${mockInterview.avgScore}/10` : `${quiz.count} Quizzes`}
                  </div>
                  <div className="label">
                    {mockInterview.count} AI Mock · {quiz.count} Quiz
                  </div>
                </div>
              </Link>
              <Link to="/progress" className="quick-stat-card quick-stat-link">
                <div className="quick-stat-icon amber"><i className="fas fa-fire"></i></div>
                <div className="quick-stat-info">
                  <div className="value">{currentStreak} {currentStreak === 1 ? 'Day' : 'Days'}</div>
                  <div className="label">Current Streak</div>
                </div>
              </Link>
            </div>
          </section>

          {/* DSA Progress + Resume & Workspace Summary */}
          <section className="section">
            <div className="dashboard-grid-2">
              {/* DSA Progress */}
              <div className="card">
                <div className="dash-section-title">
                  <div>
                    <h2>DSA Progress</h2>
                    <p>Live track-wise breakdown from your DSA Sheet ({dsa.completedCount}/{dsa.totalCount})</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link to="/progress" className="badge badge-success">Analytics</Link>
                    <Link to="/dsa" className="badge badge-primary">Open Sheet</Link>
                  </div>
                </div>
                <div className="progress-list">
                  {dsa.tracks.map((track) => (
                    <div key={track.id} className={`progress-item ${track.difficultyClass}`}>
                      <div className="progress-item-top">
                        <span className="topic-name">{track.label}</span>
                        <span className="topic-count">{track.solved} / {track.total}</span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill-bar" style={{ width: `${track.pct}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resume Card + Cross-Page Shortcuts */}
              <div className="card resume-card">
                <h3>Resume &amp; Saved Workspace</h3>
                <div className="resume-file-row">
                  <div className="resume-file-icon"><i className="fas fa-file-pdf"></i></div>
                  <div className="resume-file-info">
                    <div className="file-name" id="resumeFileName">
                      {resume ? resume.name : 'No resume uploaded yet'}
                    </div>
                    <div className="file-meta" id="resumeFileMeta">
                      {resume
                        ? `Uploaded on ${resume.uploadedAt} · ${resume.sizeKB} KB`
                        : 'Upload a PDF or DOCX to keep it ready for placements'}
                    </div>
                  </div>
                  <span className={`badge ${resume ? 'badge-warning' : 'badge-primary'}`}>
                    {resume ? resume.status : 'Pending'}
                  </span>
                </div>
                <div className="resume-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    id="replaceResumeBtn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <i className="fas fa-arrow-up-from-bracket"></i> {resume ? 'Replace' : 'Upload'}
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={handleResumeDownload}>
                    <i className="fas fa-download"></i> Download
                  </button>
                </div>
                {resumeNotice && <p className="resume-notice">{resumeNotice}</p>}
                <input
                  type="file"
                  ref={fileInputRef}
                  id="resumeInput"
                  accept=".pdf,.doc,.docx"
                  style={{ display: 'none' }}
                  onChange={handleResumeReplace}
                />
                <p className="resume-tip">PDF or DOCX, saved locally in your account workspace.</p>

                <div className="workspace-links-grid">
                  <Link to="/saved" className="workspace-mini-pill">
                    <i className="fas fa-bookmark"></i>
                    <span>{dsa.savedCount} Saved DSA</span>
                  </Link>
                  <Link to="/notes" className="workspace-mini-pill">
                    <i className="fas fa-book"></i>
                    <span>{resources.downloadedNotesCount} Notes PDF</span>
                  </Link>
                  <Link to="/experience" className="workspace-mini-pill">
                    <i className="fas fa-comments"></i>
                    <span>{resources.savedExperiencesCount} Saved Exp</span>
                  </Link>
                  <Link to="/share-experience" className="workspace-mini-pill">
                    <i className="fas fa-pen-to-square"></i>
                    <span>{resources.sharedExperiencesCount} Shared</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Aptitude Progress */}
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="card">
              <div className="dash-section-title">
                <div>
                  <h2>Aptitude Progress</h2>
                  <p>
                    Synced from Aptitude Practice ({aptitude.solvedCount} / {aptitude.totalCount} solved
                    {aptitude.mistakesCount > 0 ? ` · ${aptitude.mistakesCount} to retry` : ''})
                  </p>
                </div>
                <Link to="/aptitude" className="badge badge-primary">Practice More</Link>
              </div>
              <div className="aptitude-grid">
                {aptitude.subjects.map((sub) => (
                  <div key={sub.id} className="aptitude-card">
                    <div className="apt-score">{sub.pct}%</div>
                    <div className="apt-label">{sub.label}</div>
                    <div className="apt-meta">
                      {sub.solved} / {sub.total} questions solved
                      {sub.mistakes > 0 ? ` · ${sub.mistakes} mistakes` : ''}
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill-bar" style={{ width: `${sub.pct}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Mock Interview & Quiz Summary */}
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="dashboard-grid-2 dashboard-assessments-grid">
              <div className="card">
                <div className="dash-section-title">
                  <div>
                    <h2>AI Mock Interviews</h2>
                    <p>Synced from your AI Mock Interview sessions</p>
                  </div>
                  <Link to="/mock-interview" className="badge badge-primary">Start Session</Link>
                </div>
                <div className="assessment-summary-row">
                  <div className="assessment-metric">
                    <span className="metric-num">{mockInterview.count}</span>
                    <span className="metric-lbl">Sessions Completed</span>
                  </div>
                  <div className="assessment-metric">
                    <span className="metric-num">
                      {mockInterview.avgScore !== null ? `${mockInterview.avgScore}/10` : '—'}
                    </span>
                    <span className="metric-lbl">Average Score</span>
                  </div>
                </div>
                <p className="assessment-latest">
                  {mockInterview.latest
                    ? `Latest: ${mockInterview.latest.problemName} (${mockInterview.latest.score}/10 · ${mockInterview.latest.date})`
                    : 'No AI mock interviews completed yet. Pick a DSA problem and practice!'}
                </p>
              </div>

              <div className="card">
                <div className="dash-section-title">
                  <div>
                    <h2>Timed Mock Quizzes</h2>
                    <p>Synced from your Mock Tests &amp; Quizzes</p>
                  </div>
                  <Link to="/quiz" className="badge badge-primary">Take Quiz</Link>
                </div>
                <div className="assessment-summary-row">
                  <div className="assessment-metric">
                    <span className="metric-num">{quiz.count}</span>
                    <span className="metric-lbl">Quizzes Completed</span>
                  </div>
                  <div className="assessment-metric">
                    <span className="metric-num">
                      {quiz.avgPercent !== null ? `${quiz.avgPercent}%` : '—'}
                    </span>
                    <span className="metric-lbl">Average Score</span>
                  </div>
                </div>
                <p className="assessment-latest">
                  {quiz.latest
                    ? `Latest: ${quiz.latest.label} (${quiz.latest.correct}/${quiz.latest.total} · ${quiz.latest.percent}%)`
                    : 'No mock quizzes completed yet. Take a timed test in Java, DSA, OS, Web, or Aptitude!'}
                </p>
              </div>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="card">
              <div className="dash-section-title">
                <div>
                  <h2>Recent Activity</h2>
                  <p>Real-time log of your actions across PlacementHub</p>
                </div>
                <button type="button" className="badge badge-primary dash-refresh-btn" onClick={refreshDashboard}>
                  <i className="fas fa-sync"></i> Refresh
                </button>
              </div>

              {recentActivities.length === 0 ? (
                <div className="activity-empty-state">
                  <p>No activity recorded yet for this account.</p>
                  <div className="activity-empty-links">
                    <Link to="/dsa" className="btn btn-primary btn-sm">Solve a DSA Problem</Link>
                    <Link to="/aptitude" className="btn btn-secondary btn-sm">Practice Aptitude</Link>
                    <Link to="/quiz" className="btn btn-secondary btn-sm">Take a Quiz</Link>
                  </div>
                </div>
              ) : (
                <div className="activity-list">
                  {recentActivities.map((item) => (
                    <Link key={item.id} to={item.to} className="activity-item activity-item-link">
                      <div className={`activity-icon ${item.tone}`}>
                        <i className={item.icon}></i>
                      </div>
                      <div className="activity-content">
                        <div className="activity-title">{item.title}</div>
                        <div className="activity-desc">{item.desc}</div>
                        <div className="activity-time">{item.time}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
