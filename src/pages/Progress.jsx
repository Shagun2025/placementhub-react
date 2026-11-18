import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DsaNavbar from '../components/DsaNavbar';
import '../styles/styleh.css';
import '../styles/dsa.css';
import '../styles/progress.css';

// Progress Tracker page component
export default function Progress() {
  useEffect(() => {
    // Progress page JavaScript
// Features and behavior are kept the same.

const CATEGORIES = {
      'Array': ['Reverse Array', 'Max Subarray Sum (Kadane\'s)', 'Two Sum Problem', '3Sum Problem', 'Longest Consecutive Sequence', 'Merge Sorted Arrays'],
      'Strings': ['Reverse String', 'Palindrome Check', 'Longest Substring Without Repeating', 'Anagram Check', 'Regular Expression Matching'],
      'Linked List': ['Reverse Linked List', 'Detect Cycle in Linked List', 'Merge Two Sorted Lists', 'LRU Cache'],
      'Stacks & Queues': ['Valid Parentheses', 'Implement Queue Using Stacks', 'Trapping Rain Water', 'Largest Rectangle in Histogram', 'Min Stack'],
      'Trees': ['Inorder Traversal', 'Level Order Traversal', 'Same Tree', 'Invert Binary Tree', 'Maximum Depth'],
      'Graphs': ['Number of Islands', 'Surrounded Regions', 'Clone Graph', 'Word Search', 'Word Search II'],
      'Dynamic Programming': ['Climbing Stairs', 'House Robber', 'House Robber II', 'Word Break', 'Word Break II']
    };

    function loadProgress() {
      try {
        const saved = JSON.parse(localStorage.getItem('savedProblems')) || [];
        const completed = JSON.parse(localStorage.getItem('completedProblems')) || [];
        const total = Array.isArray(saved) ? saved.length : 0;
        const comp = Array.isArray(completed) ? completed.length : 0;
        const rate = total > 0 ? Math.round((comp / total) * 100) : 0;

        const totalEl = document.getElementById('totalProblems');
        const compEl = document.getElementById('completedCount');
        const rateEl = document.getElementById('completionRate');
        const savedBarEl = document.getElementById('savedBar');
        const compBarEl = document.getElementById('completedBar');
        const rateBarEl = document.getElementById('rateBar');
        const streakEl = document.getElementById('streakDays');

        if (totalEl) totalEl.textContent = total;
        if (compEl) compEl.textContent = comp;
        if (rateEl) rateEl.textContent = rate + '%';
        if (savedBarEl) savedBarEl.style.width = (Math.min(total, 193) / 193 * 100) + '%';
        if (compBarEl) compBarEl.style.width = rate + '%';
        if (rateBarEl) rateBarEl.style.width = rate + '%';

        const diffs = { 'easy': 41, 'medium': 119, 'hard': 33 };
        Object.keys(diffs).forEach(d => {
          const completedInDiff = Array.isArray(completed) ? completed.filter(c => {
            if (!c) return false;
            const diff = typeof c === 'object' ? (c.difficulty || '') : '';
            return diff.toLowerCase() === d;
          }).length : 0;
          const totalInDiff = diffs[d];
          const pct = totalInDiff > 0 ? Math.round((completedInDiff / totalInDiff) * 100) : 0;
          const countEl = document.getElementById(d + 'Count');
          const barEl = document.getElementById(d + 'Bar');
          if (countEl) countEl.textContent = completedInDiff + ' / ' + totalInDiff;
          if (barEl) barEl.style.width = pct + '%';
        });

        updateCategoryProgress(saved, completed);
        let streak = parseInt(localStorage.getItem('streak')) || 0;
        if (streakEl) streakEl.textContent = streak;

        // Update Mock Interview stats
        try {
          const mockInterviews = JSON.parse(localStorage.getItem('mockInterviews')) || [];
          const interviewAvgEl = document.getElementById('interviewAvgScore');
          const interviewBarEl = document.getElementById('interviewScoreBar');
          const interviewCountEl = document.getElementById('interviewCount');
          const interviewAvgTextEl = document.getElementById('interviewAvgText');
          const recentInterviewsList = document.getElementById('recentInterviewsList');

          if (Array.isArray(mockInterviews) && mockInterviews.length > 0) {
            const totalScore = mockInterviews.reduce(function(acc, item) { return acc + (Number(item.score) || 0); }, 0);
            const avgScore = (totalScore / mockInterviews.length).toFixed(1);
            const pct = Math.min(100, Math.round((avgScore / 10) * 100));

            if (interviewAvgEl) interviewAvgEl.textContent = avgScore + '/10';
            if (interviewBarEl) interviewBarEl.style.width = pct + '%';
            if (interviewCountEl) interviewCountEl.textContent = mockInterviews.length;
            if (interviewAvgTextEl) interviewAvgTextEl.textContent = avgScore + ' / 10 (' + pct + '%)';

            if (recentInterviewsList) {
              const recent = mockInterviews.slice(-3).reverse();
              recentInterviewsList.innerHTML = recent.map(function(session) {
                return '<div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border);">' +
                  '<span><strong>' + (session.problemName || 'Problem') + '</strong> <small style="color: var(--text-tertiary); margin-left: 8px;">' + (session.date || '') + '</small></span>' +
                  '<span style="color: var(--accent-tertiary); font-weight: 600;">' + session.score + '/10</span>' +
                  '</div>';
              }).join('');
            }
          }
        } catch (err) {
          console.error('Error loading mock interview stats:', err);
        }
      } catch (err) {
        console.error('Error loading progress:', err);
      }
    }

    function updateCategoryProgress(saved, completed) {
      const container = document.getElementById('categoryProgress');
      if (!container) return;
      if (!Array.isArray(saved) || saved.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: var(--spacing-3xl) var(--spacing-lg);">Save problems from DSA sheet to see category breakdown</p>';
        return;
      }

      let html = '';
      Object.keys(CATEGORIES).forEach(category => {
        const categoryProblems = CATEGORIES[category];
        const completedInCategory = Array.isArray(completed) ? completed.filter(c => {
          if (!c) return false;
          const name = typeof c === 'object' ? c.name : c;
          return categoryProblems.includes(name);
        }).length : 0;
        const pct = Math.round((completedInCategory / categoryProblems.length) * 100);

        html += `
          <div class="category-item">
            <div class="category-name">${category}</div>
            <div class="category-stats">
              <div class="category-bar">
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${pct}%; background: var(--primary);"></div>
                </div>
              </div>
              <div class="category-count">${completedInCategory}/${categoryProblems.length}</div>
            </div>
          </div>
        `;
      });

      container.innerHTML = html;
    }

    function resetProgress() {
      if(confirm('Reset all progress?')) {
        localStorage.removeItem('completedProblems');
        loadProgress();
        alert('Progress reset!');
      }
    }

    function exportProgress() {
      const data = JSON.stringify({saved: JSON.parse(localStorage.getItem('savedProblems'))||[], completed: JSON.parse(localStorage.getItem('completedProblems'))||[]}, null, 2);
      const blob = new Blob([data], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'progress.json';
      a.click();
    }

    window.addEventListener('load', loadProgress);


    window.loadProgress = loadProgress;
    window.resetProgress = resetProgress;
    window.exportProgress = exportProgress;

    loadProgress();

    return () => {
      delete window.loadProgress;
      delete window.resetProgress;
      delete window.exportProgress;
    };
  }, []);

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
              <li>Monitor your problem-solving progress</li>
              <li>View statistics by difficulty level and category</li>
              <li>Track completion rate and maintain your streak 🔥</li>
            </ul>
          </div>

          <div className="header-actions">
            <button className="action-pill" onClick={() => { if (window.loadProgress) window.loadProgress(); }}>
              <i className="fas fa-sync"></i> Refresh
            </button>
            <button className="action-pill" onClick={() => { if (window.resetProgress) window.resetProgress(); }}>
              <i className="fas fa-redo"></i> Reset
            </button>
            <button className="action-pill" onClick={() => { if (window.exportProgress) window.exportProgress(); }}>
              <i className="fas fa-download"></i> Export
            </button>
          </div>
        </header>

        <div className="progress-container">

      <div className="progress-stats">
        <div className="stat-card">
          <div className="stat-value" id="totalProblems">0</div>
          <div className="stat-label">Saved Problems</div>
          <div className="progress-bar"><div className="progress-fill" id="savedBar" style={{"width":"0%"}}></div></div>
        </div>
        <div className="stat-card">
          <div className="stat-value" id="completedCount">0</div>
          <div className="stat-label">Completed</div>
          <div className="progress-bar"><div className="progress-fill" id="completedBar" style={{"width":"0%"}}></div></div>
        </div>
        <div className="stat-card">
          <div className="stat-value" id="completionRate">0%</div>
          <div className="stat-label">Completion Rate</div>
          <div className="progress-bar"><div className="progress-fill" id="rateBar" style={{"width":"0%"}}></div></div>
        </div>
        <div className="stat-card">
          <div className="stat-value" id="streakDays">0</div>
          <div className="stat-label">Day Streak 🔥</div>
        </div>
              <div className="stat-card">
          <div className="stat-value" id="interviewAvgScore">-</div>
          <div className="stat-label">Interview Avg /10 🤖</div>
          <div className="progress-bar"><div className="progress-fill" id="interviewScoreBar" style={{"width":"0%","background":"var(--accent-tertiary)"}}></div></div>
        </div>
      </div>

      <h2 style={{"color":"var(--text-primary)"}}>Progress by Difficulty</h2>
      <div className="difficulty-breakdown">
        <div className="difficulty-card">
          <h3 style={{"color":"#10b981"}}>🟢 Easy</h3>
          <p id="easyCount" style={{"color":"var(--text-secondary)"}}>0 / 41</p>
          <div className="progress-bar"><div className="progress-fill" id="easyBar" style={{"width":"0%","background":"#10b981"}}></div></div>
        </div>
        <div className="difficulty-card">
          <h3 style={{"color":"#f59e0b"}}>🟡 Medium</h3>
          <p id="mediumCount" style={{"color":"var(--text-secondary)"}}>0 / 119</p>
          <div className="progress-bar"><div className="progress-fill" id="mediumBar" style={{"width":"0%","background":"#f59e0b"}}></div></div>
        </div>
        <div className="difficulty-card">
          <h3 style={{"color":"#ef4444"}}>🔴 Hard</h3>
          <p id="hardCount" style={{"color":"var(--text-secondary)"}}>0 / 33</p>
          <div className="progress-bar"><div className="progress-fill" id="hardBar" style={{"width":"0%","background":"#ef4444"}}></div></div>
        </div>
      </div>

      <h2 style={{"color":"var(--text-primary)"}}>Progress by Category</h2>
      <div className="category-progress" id="categoryProgress">
        <p style={{"textAlign":"center","color":"var(--text-secondary)"}}>Save problems from DSA sheet to see category breakdown</p>
      </div>

      <h2 style={{"color":"var(--text-primary)","marginTop":"var(--spacing-2xl)"}}>AI Mock Interview Performance</h2>
      <div className="difficulty-card" style={{"marginTop":"var(--spacing-sm)","borderLeft":"4px solid var(--accent-tertiary)"}}>
        <div style={{"display":"flex","justifyContent":"space-between","alignItems":"center","flexWrap":"wrap","gap":"12px","marginBottom":"12px"}}>
          <div>
            <h3 style={{"color":"var(--primary-light)","margin":"0"}}>Completed Sessions: <span id="interviewCount">0</span></h3>
            <p style={{"color":"var(--text-secondary)","margin":"4px 0 0 0","fontSize":"0.9rem"}}>Average Score: <strong id="interviewAvgText" style={{"color":"var(--accent-tertiary)"}}>None yet</strong></p>
          </div>
          <a href="/mock-interview" className="action-pill" style={{"textDecoration":"none","display":"inline-flex","alignItems":"center","gap":"8px"}}>
            <i className="fas fa-user-astronaut"></i> Go to Mock Interview
          </a>
        </div>
        <div id="recentInterviewsList" style={{"marginTop":"12px","fontSize":"0.9rem","color":"var(--text-secondary)"}}>
          No mock interview sessions recorded yet. Practice with the AI Interviewer to see your progress!
        </div>
      </div>


      <div style={{"background":"var(--surface)","borderLeft":"4px solid var(--primary)","padding":"var(--spacing-lg)","borderRadius":"var(--radius-lg)","marginTop":"var(--spacing-3xl)"}}>
        <h3 style={{"color":"var(--primary)"}}>💡 Pro Tips</h3>
        <ul style={{"color":"var(--text-secondary)"}}>
          <li>Save important interview problems</li>
          <li>Practice 3-5 problems daily</li>
          <li>Focus on understanding the approach</li>
          <li>Start with Easy problems to build confidence</li>
          <li>Maintain a daily streak for consistency</li>
        </ul>
        </div>
      </div></section>
    </div>
  </main>

  
      <Footer />
    </div>
  );
}
