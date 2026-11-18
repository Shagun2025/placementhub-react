import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/style.css';
import '../styles/dashboard.css';

// Dashboard page component
export default function Dashboard() {
  const fileInputRef = useRef(null);
  const [resumeData, setResumeData] = useState({
    name: 'Aman_Resume_2026.pdf',
    meta: 'Uploaded on 2 Aug 2026 · 412 KB'
  });

  const handleResumeReplace = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKB = Math.round(file.size / 1024);
    const today = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    setResumeData({
      name: file.name,
      meta: `Uploaded on ${today} · ${sizeKB} KB`
    });
  };

  return (
    <div className="dashboard-page-root">
      <Navbar />

      <main>
        <div className="container">
          {/* Welcome Banner */}
          <section className="section" style={{ paddingBottom: 0 }}>
            <div className="welcome-banner">
              <div className="welcome-text">
                <p className="eyebrow">Welcome back</p>
                <h1>Hey Aman, let's keep the streak going! 🚀</h1>
                <p>You've solved 8 problems this week. Stay consistent — placement season waits for no one.</p>
              </div>
              <div className="progress-ring" style={{ '--percent': 64 }}>
                <div className="progress-ring-inner">
                  <span className="percent">64%</span>
                  <span className="label">Overall Progress</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="quick-stats-grid">
              <div className="quick-stat-card">
                <div className="quick-stat-icon blue"><i className="fas fa-code"></i></div>
                <div className="quick-stat-info">
                  <div className="value">128 / 500</div>
                  <div className="label">Problems Solved</div>
                </div>
              </div>
              <div className="quick-stat-card">
                <div className="quick-stat-icon pink"><i className="fas fa-calculator"></i></div>
                <div className="quick-stat-info">
                  <div className="value">78%</div>
                  <div className="label">Avg. Aptitude Score</div>
                </div>
              </div>
              <div className="quick-stat-card">
                <div className="quick-stat-icon green"><i className="fas fa-file-pdf"></i></div>
                <div className="quick-stat-info">
                  <div className="value">Under Review</div>
                  <div className="label">Resume Status</div>
                </div>
              </div>
              <div className="quick-stat-card">
                <div className="quick-stat-icon amber"><i className="fas fa-fire"></i></div>
                <div className="quick-stat-info">
                  <div className="value">12 Days</div>
                  <div className="label">Current Streak</div>
                </div>
              </div>
            </div>
          </section>

          {/* DSA Progress + Resume */}
          <section className="section">
            <div className="dashboard-grid-2">
              {/* DSA Progress */}
              <div className="card">
                <div className="dash-section-title">
                  <div>
                    <h2>DSA Progress</h2>
                    <p>Topic-wise breakdown of problems solved</p>
                  </div>
                  <Link to="/dsa" className="badge badge-primary">View All</Link>
                </div>
                <div className="progress-list">
                  <div className="progress-item difficulty-easy">
                    <div className="progress-item-top">
                      <span className="topic-name">Arrays &amp; Strings</span>
                      <span className="topic-count">34 / 60</span>
                    </div>
                    <div className="progress-track"><div className="progress-fill-bar" style={{ width: '57%' }}></div></div>
                  </div>
                  <div className="progress-item difficulty-easy">
                    <div className="progress-item-top">
                      <span className="topic-name">Linked List</span>
                      <span className="topic-count">18 / 30</span>
                    </div>
                    <div className="progress-track"><div className="progress-fill-bar" style={{ width: '60%' }}></div></div>
                  </div>
                  <div className="progress-item difficulty-medium">
                    <div className="progress-item-top">
                      <span className="topic-name">Trees &amp; Graphs</span>
                      <span className="topic-count">22 / 70</span>
                    </div>
                    <div className="progress-track"><div className="progress-fill-bar" style={{ width: '31%' }}></div></div>
                  </div>
                  <div className="progress-item difficulty-medium">
                    <div className="progress-item-top">
                      <span className="topic-name">Sorting &amp; Searching</span>
                      <span className="topic-count">28 / 40</span>
                    </div>
                    <div className="progress-track"><div className="progress-fill-bar" style={{ width: '70%' }}></div></div>
                  </div>
                  <div className="progress-item difficulty-hard">
                    <div className="progress-item-top">
                      <span className="topic-name">Dynamic Programming</span>
                      <span className="topic-count">14 / 60</span>
                    </div>
                    <div className="progress-track"><div className="progress-fill-bar" style={{ width: '23%' }}></div></div>
                  </div>
                  <div className="progress-item difficulty-hard">
                    <div className="progress-item-top">
                      <span className="topic-name">Graph Algorithms</span>
                      <span className="topic-count">12 / 50</span>
                    </div>
                    <div className="progress-track"><div className="progress-fill-bar" style={{ width: '24%' }}></div></div>
                  </div>
                </div>
              </div>

              {/* Resume Card */}
              <div className="card resume-card">
                <h3>Resume</h3>
                <div className="resume-file-row">
                  <div className="resume-file-icon"><i className="fas fa-file-pdf"></i></div>
                  <div className="resume-file-info">
                    <div className="file-name" id="resumeFileName">{resumeData.name}</div>
                    <div className="file-meta" id="resumeFileMeta">{resumeData.meta}</div>
                  </div>
                  <span className="badge badge-warning">Under Review</span>
                </div>
                <div className="resume-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    id="replaceResumeBtn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <i className="fas fa-arrow-up-from-bracket"></i> Replace
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={() => alert('Downloading resume...')}>
                    <i className="fas fa-download"></i> Download
                  </button>
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  id="resumeInput"
                  accept=".pdf,.doc,.docx"
                  style={{ display: 'none' }}
                  onChange={handleResumeReplace}
                />
                <p className="resume-tip">PDF or DOCX, up to 5MB. Reviewers usually respond within 2-3 days.</p>
              </div>
            </div>
          </section>

          {/* Aptitude Progress */}
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="card">
              <div className="dash-section-title">
                <div>
                  <h2>Aptitude Progress</h2>
                  <p>Your performance across aptitude categories</p>
                </div>
                <Link to="/aptitude" className="badge badge-primary">Practice More</Link>
              </div>
              <div className="aptitude-grid">
                <div className="aptitude-card">
                  <div className="apt-score">82%</div>
                  <div className="apt-label">Quantitative</div>
                  <div className="apt-meta">Last attempt: 3 days ago</div>
                  <div className="progress-track"><div className="progress-fill-bar" style={{ width: '82%' }}></div></div>
                </div>
                <div className="aptitude-card">
                  <div className="apt-score">75%</div>
                  <div className="apt-label">Logical Reasoning</div>
                  <div className="apt-meta">Last attempt: 5 days ago</div>
                  <div className="progress-track"><div className="progress-fill-bar" style={{ width: '75%' }}></div></div>
                </div>
                <div className="aptitude-card">
                  <div className="apt-score">68%</div>
                  <div className="apt-label">Verbal Ability</div>
                  <div className="apt-meta">Last attempt: 1 week ago</div>
                  <div className="progress-track"><div className="progress-fill-bar" style={{ width: '68%' }}></div></div>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="card">
              <div className="dash-section-title">
                <div>
                  <h2>Recent Activity</h2>
                  <p>Your latest actions on PlacementHub</p>
                </div>
              </div>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon blue"><i className="fas fa-code"></i></div>
                  <div className="activity-content">
                    <div className="activity-title">Solved "Merge Intervals"</div>
                    <div className="activity-desc">Arrays &amp; Strings · Medium difficulty</div>
                    <div className="activity-time">Today, 10:24 AM</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon purple"><i className="fas fa-calculator"></i></div>
                  <div className="activity-content">
                    <div className="activity-title">Completed Quantitative Aptitude quiz</div>
                    <div className="activity-desc">Scored 82% · 25 questions</div>
                    <div className="activity-time">3 days ago</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon green"><i className="fas fa-file-pdf"></i></div>
                  <div className="activity-content">
                    <div className="activity-title">Uploaded Aman_Resume_2026.pdf</div>
                    <div className="activity-desc">Submitted for community review</div>
                    <div className="activity-time">2 Aug 2026</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon amber"><i className="fas fa-comments"></i></div>
                  <div className="activity-content">
                    <div className="activity-title">Read Google SDE interview experience</div>
                    <div className="activity-desc">Shared by a final-year CS student</div>
                    <div className="activity-time">4 days ago</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon blue"><i className="fas fa-code"></i></div>
                  <div className="activity-content">
                    <div className="activity-title">Solved "Binary Tree Level Order Traversal"</div>
                    <div className="activity-desc">Trees &amp; Graphs · Medium difficulty</div>
                    <div className="activity-time">5 days ago</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
