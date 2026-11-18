import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ExperienceStore from '../utils/experienceStore';
import '../styles/style.css';
import '../styles/experience.css';

// Experience page component (~2000 lines of verified interview experiences)
export default function Experience() {
  const location = useLocation();

  useEffect(() => {
    const escapeHtml = (value) => String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    const buildMetaLine = (exp) =>
      [exp.branch, exp.batch && `Batch ${exp.batch}`, exp.role].filter(Boolean).join(' · ');

    const buildTagList = (topics) => {
      if (!topics?.length) return '';
      const tags = topics.map(t => `<li class="tag">${escapeHtml(t)}</li>`).join('');
      return `<ul class="tag-list">${tags}</ul>`;
    };

    const buildRounds = (rounds) => {
      if (!rounds?.length) return '';
      const items = rounds.map(r => `
        <li>
          <strong>${escapeHtml(r.title)}</strong>
          <span>${escapeHtml(r.detail)}</span>
        </li>
      `).join('');

      return `
        <details class="round-details">
          <summary>View round-by-round breakdown</summary>
          <ol class="round-list">${items}</ol>
        </details>
      `;
    };

    const buildVideoCard = (exp) => {
      if (!exp.videoUrl) return '';
      return `
        <a class="video-card" href="${escapeHtml(exp.videoUrl)}" target="_blank" rel="noopener">
          <span class="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
          <span class="video-info">
            <span class="video-title">${escapeHtml(exp.videoTitle)}</span>
            <span class="video-channel"><i class="fas fa-circle-play"></i> Watch on YouTube</span>
          </span>
        </a>
      `;
    };

    const buildTip = (tip) => {
      if (!tip) return '';
      return `
        <p class="experience-tip">
          <i class="fas fa-lightbulb"></i>
          <span>${escapeHtml(tip)}</span>
        </p>
      `;
    };

    const buildExperienceCard = (exp) => {
      const card = document.createElement('div');
      card.className = 'experience-card user-submitted';
      card.dataset.id = exp.id;
      card.innerHTML = `
        <div class="experience-card-head">
          <span class="student-avatar">${escapeHtml(exp.initials)}</span>
          <div class="student-info">
            <h4>${escapeHtml(exp.name)}</h4>
            <p class="student-meta">${escapeHtml(buildMetaLine(exp))}</p>
          </div>
          <span class="submission-flag">Your submission</span>
          <button type="button" class="remove-submission" data-id="${escapeHtml(exp.id)}" title="Remove this submission">
            <i class="fas fa-trash-can"></i>
          </button>
        </div>
        <p class="experience-summary">${escapeHtml(exp.summary)}</p>
        ${buildTagList(exp.topics)}
        ${buildRounds(exp.rounds)}
        ${buildTip(exp.tip)}
        ${buildVideoCard(exp)}
      `;
      return card;
    };

    const refreshCompanyCounts = () => {
      Object.keys(ExperienceStore.COMPANIES).forEach(companyId => {
        const panel = document.getElementById(`p-${companyId}`);
        const counter = document.querySelector(`label[for="c-${companyId}"] .company-count`);
        if (panel && counter) {
          const count = panel.querySelectorAll('.experience-card').length;
          counter.textContent = `${count} ${count === 1 ? 'experience' : 'experiences'}`;
        }
      });
    };

    const renderSavedExperiences = () => {
      document.querySelectorAll('.experience-card.user-submitted').forEach(el => el.remove());
      ExperienceStore.getAll().forEach(exp => {
        const list = document.querySelector(`#p-${exp.company} .experience-list`);
        if (list) list.prepend(buildExperienceCard(exp));
      });
      refreshCompanyCounts();
    };

    const showSubmissionAlert = () => {
      const companyId = new URLSearchParams(window.location.search).get('submitted');
      if (!companyId) return;

      const company = ExperienceStore.COMPANIES[companyId];
      const alertBox = document.getElementById('submission-alert');
      if (!company || !alertBox) return;

      alertBox.innerHTML = `
        <i class="fas fa-circle-check"></i>
        <span>
          <strong>Thanks for sharing!</strong>
          Your ${escapeHtml(company.name)} experience is now live at the top of the panel below.
        </span>
      `;
      alertBox.hidden = false;

      const radio = document.getElementById(`c-${companyId}`);
      if (radio) radio.checked = true;
    };

    const setupCompanyScroll = () => {
      document.querySelectorAll('.company-card').forEach(card => {
        card.addEventListener('click', () => {
          const inputId = card.getAttribute('for');
          if (!inputId) return;

          const panel = document.getElementById(`p-${inputId.slice(2)}`);
          if (panel) {
            requestAnimationFrame(() => panel.scrollIntoView({ behavior: 'smooth', block: 'start' }));
          }
        });
      });
    };

    const handleRemoveClick = (e) => {
      const button = e.target.closest('.remove-submission');
      if (!button) return;

      if (window.confirm('Remove this experience from your browser?')) {
        ExperienceStore.remove(button.dataset.id);
        button.closest('.experience-card')?.remove();
        refreshCompanyCounts();
      }
    };

    document.addEventListener('click', handleRemoveClick);

    renderSavedExperiences();
    showSubmissionAlert();
    setupCompanyScroll();

    return () => {
      document.removeEventListener('click', handleRemoveClick);
    };
  }, [location.search]);

  return (
    <div className="experience-page-root">
      <Navbar />
      <main>
        
    

    <section className="page-banner">
      <div className="container">
        <p className="page-banner-label">Interview Experiences</p>
        <h1>Learn From Students Who Already Made It</h1>
        <p className="page-banner-text">
          Real, company-wise interview experiences shared by seniors — every round, every question,
          and hand-picked video walkthroughs to help you prepare with confidence.
        </p>
        <div className="banner-stats">
          <div className="banner-stat">
            <span className="banner-stat-number">250+</span>
            <span className="banner-stat-title">Experiences Shared</span>
          </div>
          <div className="banner-stat">
            <span className="banner-stat-number">22</span>
            <span className="banner-stat-title">Top Companies</span>
          </div>
          <div className="banner-stat">
            <span className="banner-stat-number">60+</span>
            <span className="banner-stat-title">Video Walkthroughs</span>
          </div>
        </div>
      </div>
    </section>

    
    <section className="section experience-section">
      <div className="container">
        
        <p className="submission-alert" id="submission-alert" hidden></p>

        <div className="section-heading">
          <p className="section-heading-label">Browse By Company</p>
          <h2>Pick a Company to Read Its Experiences</h2>
          <p>Select any company logo below to instantly open the interview experiences shared for it.</p>
        </div>

        <div className="experience-explorer">
          
          <input className="company-input" type="radio" name="company" id="c-google" defaultChecked />
          <input className="company-input" type="radio" name="company" id="c-microsoft" />
          <input className="company-input" type="radio" name="company" id="c-amazon" />
          <input className="company-input" type="radio" name="company" id="c-adobe" />
          <input className="company-input" type="radio" name="company" id="c-infosys" />
          <input className="company-input" type="radio" name="company" id="c-tcs" />
          <input className="company-input" type="radio" name="company" id="c-accenture" />
          <input className="company-input" type="radio" name="company" id="c-wipro" />
          <input className="company-input" type="radio" name="company" id="c-oracle" />
          <input className="company-input" type="radio" name="company" id="c-capgemini" />
          <input className="company-input" type="radio" name="company" id="c-goldman-sachs" />
          <input className="company-input" type="radio" name="company" id="c-american-express" />
          <input className="company-input" type="radio" name="company" id="c-jp-morgan" />
          <input className="company-input" type="radio" name="company" id="c-cisco" />
          <input className="company-input" type="radio" name="company" id="c-atlassian" />
          <input className="company-input" type="radio" name="company" id="c-flipkart" />
          <input className="company-input" type="radio" name="company" id="c-zomato" />
          <input className="company-input" type="radio" name="company" id="c-linkedin" />
          <input className="company-input" type="radio" name="company" id="c-paypal" />
          <input className="company-input" type="radio" name="company" id="c-blinkit" />
          <input className="company-input" type="radio" name="company" id="c-meesho" />
          <input className="company-input" type="radio" name="company" id="c-cognizant" />

          
          <ul className="company-grid">
            <li>
              <label className="company-card" htmlFor="c-google">
                <span className="company-logo-plate">
                  <img src="/images/companies/google.svg" alt="Google logo" />
                </span>
                <span className="company-name">Google</span>
                <span className="company-count">3 experiences</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-microsoft">
                <span className="company-logo-plate">
                  <img src="/images/companies/microsoft.svg" alt="Microsoft logo" />
                </span>
                <span className="company-name">Microsoft</span>
                <span className="company-count">2 experiences</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-amazon">
                <span className="company-logo-plate">
                  <img src="/images/companies/amazon.svg" alt="Amazon logo" />
                </span>
                <span className="company-name">Amazon</span>
                <span className="company-count">2 experiences</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-adobe">
                <span className="company-logo-plate">
                  <img src="/images/companies/adobe.svg" alt="Adobe logo" />
                </span>
                <span className="company-name">Adobe</span>
                <span className="company-count">2 experiences</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-infosys">
                <span className="company-logo-plate">
                  <img src="/images/companies/infosys.svg" alt="Infosys logo" />
                </span>
                <span className="company-name">Infosys</span>
                <span className="company-count">2 experiences</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-tcs">
                <span className="company-logo-plate">
                  <img src="/images/companies/tcs.svg" alt="Tata Consultancy Services logo" />
                </span>
                <span className="company-name">TCS</span>
                <span className="company-count">2 experiences</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-accenture">
                <span className="company-logo-plate">
                  <img src="/images/companies/accenture.svg" alt="Accenture logo" />
                </span>
                <span className="company-name">Accenture</span>
                <span className="company-count">2 experiences</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-wipro">
                <span className="company-logo-plate">
                  <img src="/images/companies/wipro.svg" alt="Wipro logo" />
                </span>
                <span className="company-name">Wipro</span>
                <span className="company-count">2 experiences</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-oracle">
                <span className="company-logo-plate">
                  <img src="/images/companies/oracle.svg" alt="Oracle logo" />
                </span>
                <span className="company-name">Oracle</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-capgemini">
                <span className="company-logo-plate">
                  <img src="/images/companies/capgemini.svg" alt="Capgemini logo" />
                </span>
                <span className="company-name">Capgemini</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-goldman-sachs">
                <span className="company-logo-plate">
                  <img src="/images/companies/goldman-sachs.svg" alt="Goldman Sachs logo" />
                </span>
                <span className="company-name">Goldman Sachs</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-american-express">
                <span className="company-logo-plate">
                  <img src="/images/companies/american-express.svg" alt="American Express logo" />
                </span>
                <span className="company-name">American Express</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-jp-morgan">
                <span className="company-logo-plate">
                  <img src="/images/companies/jp-morgan.svg" alt="J.P. Morgan logo" />
                </span>
                <span className="company-name">J.P. Morgan</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-cisco">
                <span className="company-logo-plate">
                  <img src="/images/companies/cisco.svg" alt="Cisco logo" />
                </span>
                <span className="company-name">Cisco</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-atlassian">
                <span className="company-logo-plate">
                  <img src="/images/companies/atlassian.svg" alt="Atlassian logo" />
                </span>
                <span className="company-name">Atlassian</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-flipkart">
                <span className="company-logo-plate">
                  <img src="/images/companies/flipkart.svg" alt="Flipkart logo" />
                </span>
                <span className="company-name">Flipkart</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-zomato">
                <span className="company-logo-plate">
                  <img src="/images/companies/zomato.svg" alt="Zomato logo" />
                </span>
                <span className="company-name">Zomato</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-linkedin">
                <span className="company-logo-plate">
                  <img src="/images/companies/linkedin.svg" alt="LinkedIn logo" />
                </span>
                <span className="company-name">LinkedIn</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-paypal">
                <span className="company-logo-plate">
                  <img src="/images/companies/paypal.svg" alt="PayPal logo" />
                </span>
                <span className="company-name">PayPal</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-blinkit">
                <span className="company-logo-plate">
                  <img src="/images/companies/blinkit.svg" alt="Blinkit logo" />
                </span>
                <span className="company-name">Blinkit</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-meesho">
                <span className="company-logo-plate">
                  <img src="/images/companies/meesho.svg" alt="Meesho logo" />
                </span>
                <span className="company-name">Meesho</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
            <li>
              <label className="company-card" htmlFor="c-cognizant">
                <span className="company-logo-plate">
                  <img src="/images/companies/cognizant.svg" alt="Cognizant logo" />
                </span>
                <span className="company-name">Cognizant</span>
                <span className="company-count">1 experience</span>
              </label>
            </li>
          </ul>

          
          <div className="company-panels">

            
            <article className="company-panel" id="p-google">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/google.svg" alt="Google logo" />
                </span>
                <div className="panel-heading">
                  <h3>Google — Interview Experiences</h3>
                  <p>Software Engineer &amp; SDE Intern roles · On-campus and off-campus drives</p>
                </div>
              </header>

              <div className="experience-list">
                
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">AS</span>
                    <div className="student-info">
                      <h4>Anu Sharma</h4>
                      <p className="student-meta">Computer Science · Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Applied off-campus using a professional referral from a Google employee. The process included a technical phone screen and two on-site coding interviews, focusing entirely on mastering data structures like graphs, trees, and dynamic programming</p>

                  <ul className="tag-list">
                    <li className="tag">Graphs</li>
                    <li className="tag">Dynamic Programming</li>
                    <li className="tag">Trees</li>
                    <li className="tag">Searching and Sorting Algorithms</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span> A 30-minute recruiter-led session covering computer science fundamentals, data structures, and basic algorithms.Also discussed current Projects.</span>
                      </li>
                      <li>
                        <strong>Technical Round 1</strong>
                        <span>45-minute coding round.
                        Focused on graph-related problems with a dynamic programming-based variation as a follow-up.</span>
                      </li>
                      <li>
                        <strong>Technical Round 2</strong>
                        <span>45-minute coding round.
                        Focused on tree data structures, specifically implementing Depth-First Search (DFS), followed by a dynamic programming problem on a tree.</span>
                      </li>
                      
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/dRJe2yEDtLE?si=6Ve0a97vTQFL2HwD" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Google Software Engineer Intern Interview Experience — Full Walkthrough</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">AV</span>
                    <div className="student-info">
                      <h4>Aparna Vasudevan</h4>
                      <p className="student-meta">Computer Science · Data Scientist</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Three-round interview process involving SQL, case studies, and behavioral assessments . She emphasizes the importance of thorough technical preparation, deep research into the specific team's work, and clear communication of one's own project experience.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">SQL Proficiency</li>
                    <li className="tag">Python Basics</li>
                    <li className="tag">Case Study Analysis</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Round 1: Technical Coding</strong>
                        <span>Focused primarily on SQL coding. The candidate was asked to solve three to four problems on a notepad and discuss their approach to finding the solutions.</span>
                      </li>
                      <li>
                        <strong>Round 2: Trust and Safety Case Study </strong>
                        <span>A deep-dive session (approx. 45 minutes) where the candidate brainstormed ideas with the panel on situational problems related to YouTube content, user safety, and browser security.</span>
                      </li>
                      <li>
                        <strong>Round 3: Hiring Manager/Googliness Round</strong>
                        <span>A behavioral interview evaluating leadership style, how the candidate handles specific workplace situations (e.g., credit for projects, team conflict), and overall cultural fit</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/zQYJJ2_aOrk?si=2iIHHDSqEbrPebYi" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Google Interview Experience | Data Scientist Role</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">SK</span>
                    <div className="student-info">
                      <h4>Shivam Kumar</h4>
                      <p className="student-meta">Computer Science · Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Prioritize a balanced profile by mastering DSA and development projects to build a strong resume.Maintain consistency in preparation while ensuring your communication during interviews effectively conveys your thought process.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Trees</li>
                    <li className="tag">Dynamic Programming</li>
                    <li className="tag">CS Fundamentals</li>
                    <li className="tag">Recursion</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span>The assessment featured two coding problems, one based on Dynamic Programming and another involving Euler tours of trees.</span>
                      </li>
                      <li>
                        <strong>Technical Round 1</strong>
                        <span>This round focused on his Code for Good hackathon project.Technical questions included a basic recursion problem and a more complex challenge involving Priority Queues, Maps, and randomized sorting algorithms</span>
                      </li>
                      <li>
                        <strong>Technical Round 2</strong>
                        <span>This round included a problem based on backward Dynamic Programming.He was also tested on space optimization, specifically converting a Dynamic Programming approach from O(n) to O(1) space.The round concluded with theoretical questions regarding the internal working of hash tables.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/iSfrVNowJ9Y?si=U8QrdmkSfqylVwV4" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">From NIT Jamshedpur to Google: Full Placement Journey</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-microsoft">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/microsoft.svg" alt="Microsoft logo" />
                </span>
                <div className="panel-heading">
                  <h3>Microsoft — Interview Experiences</h3>
                  <p>Software Engineer roles · Engage and campus hiring tracks</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">K</span>
                    <div className="student-info">
                      <h4>Kanika</h4>
                      <p className="student-meta">Computer Science · Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Microsoft's rounds felt conversational rather than interrogative. Every interviewer
                    asked me to write production-quality code — naming, edge cases and input validation
                    were all part of the evaluation, not just the algorithm.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Arrays</li>
                    <li className="tag">DBMS</li>
                    <li className="tag">OOPs</li>
                    <li className="tag">Operating System</li>
                    
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Technical Round 1</strong>
                        <span>Focused on a Data Structures and Algorithms (DSA) problem involving array and interval overlapping, followed by a discussion about her DRDO project and OOPs concepts.</span>
                      </li>
                      <li>
                        <strong>Technical Round 2</strong>
                        <span>Started with feedback on the previous round, followed by a deep dive into her resume, internship experience, a Kadane's Algorithm problem, and questions on OOPs and DBMS.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/rKvfa91xBrs?si=q8kbH6XCRJ3qlHRr" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Microsoft OFF-Campus Interview Experience</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                

                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">HV</span>
                    <div className="student-info">
                      <h4>Shreya Shree</h4>
                      <p className="student-meta">Computer Science and Engineering · Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                   Interviews involved deep discussions on her AI/ML projects, specifically focusing on NLP and text retention, followed by technical questions on stacks and implementing a hash map from scratch.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Stack</li>
                    <li className="tag">Hash Map</li>
                    <li className="tag">Dynamic Programming</li>
                    <li className="tag">Graph algorithms</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span>The assessment consisted of two technical questions: one on Dynamic Programming and another on Graph algorithms.</span>
                      </li>
                      <li>
                        <strong>Technical Round 1</strong>
                        <span>This was a combined managerial and technical round. The first 15–20 minutes were dedicated to a deep discussion about her AI/ML projects, specifically her work on NLP and text retention capacity. The round concluded with a technical problem focused on implementing a Stack.</span>
                      </li>
                      <li>
                        <strong>Technical Round 2</strong>
                        <span>This round involved further discussion on her project's architecture and future scope. The technical challenge required her to implement a Hash Map from scratch without using any built-in libraries, covering insertion, deletion, searching, and updating functions.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/64N1nNk0WuQ?si=N6Rj_1fpZkRvDfwO" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Microsoft Internship Interview</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            
            <article className="company-panel" id="p-amazon">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/amazon.svg" alt="Amazon logo" />
                </span>
                <div className="panel-heading">
                  <h3>Amazon — Interview Experiences</h3>
                  <p>SDE-1 and SDE Intern roles · Leadership Principles weigh heavily</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">AU</span>
                    <div className="student-info">
                      <h4>Anonymous User</h4>
                      <p className="student-meta">Computer Science · SDE</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Half of my preparation went into the 16 Leadership Principles and it paid off. Every
                    single interviewer asked at least one behavioural question, and they expected the
                    STAR format with concrete numbers attached to my answers.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">DP</li>
                    <li className="tag">String</li>
                    <li className="tag">Trees</li>
                    <li className="tag">Graph</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span>Three questions: two medium-level (Dynamic Programming and Strings) and one hard-level (Graphs).</span>
                      </li>
                      <li>
                        <strong>Technical Round 1</strong>
                        <span>Focused on Data Structures and Algorithms (DSA).
                        Included an LRU Cache problem and a Binary Search problem similar to aggressive cows.</span>
                      </li>
                      <li>
                        <strong>Technical Round 2</strong>
                        <span> Included a LeetCode hard problem on Binary Trees and a Graph BFS problem.</span>
                      </li>
                      <li>
                        <strong>Round 3</strong>
                        <span>Completely behavioral (Leadership Principles).</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/NSDhCSE4pwU?si=u4zKTUA-HR6ar2vr" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Amazon Interview Experience</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                

                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">AS</span>
                    <div className="student-info">
                      <h4>Anu Sharma</h4>
                      <p className="student-meta">Computer Science · SDE Intern</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The online assessment is the real filter — only about forty students out of six hundred
                    moved forward. Practising under a strict timer helped more than solving extra problems
                    without one.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Hashing</li>
                    <li className="tag">Sliding Window</li>
                    <li className="tag">Stacks</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span>Longest substring without repeating characters and a warehouse-inventory
                        simulation problem.</span>
                      </li>
                      <li>
                        <strong>Technical Round 1</strong>
                        <span>Next greater element and the trapping rain water problem.</span>
                      </li>
                      <li>
                        <strong>Technical Round 2</strong>
                        <span>Resume walkthrough, two LP questions and one easy string problem.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/Gai1iiiAQPc?si=-a2tNV9b-pmkOSht" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">How to Clear the Amazon Online Assessment</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            
            <article className="company-panel" id="p-adobe">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/adobe.svg" alt="Adobe logo" />
                </span>
                <div className="panel-heading">
                  <h3>Adobe — Interview Experiences</h3>
                  <p>Member of Technical Staff and intern roles · Strong CS-fundamentals focus</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">SP</span>
                    <div className="student-info">
                      <h4>Shraddha Pawar</h4>
                      <p className="student-meta">Computer Science · Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Adobe went deeper into core subjects - Operating systems, DBMS and object-oriented design each got a full segment, so
                    revising theory alongside DSA was essential.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">DSA</li>
                    <li className="tag">CS Fundamentals</li>
                    <li className="tag">Aptitude</li>
                    <li className="tag">Mathematics</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span>It included Data Structures and Algorithms (DSA), aptitude questions, mathematics, and core computer science subjects.</span>
                      </li>
                      <li>
                        <strong>Technical Round 1</strong>
                        <span>A problem focused on calculating time and space complexity for a given algorithm, which involved series involving geometric progression.
                        A problem based on permutations and combinations.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/2LzfzmMW9hM?si=NfTFvZthCYIW5gvd" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Adobe Interview Experience — Rounds &amp; Questions</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                

                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">TG</span>
                    <div className="student-info">
                      <h4>Tanvi Gupta</h4>
                      <p className="student-meta">Information Technology · Product Intern</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    I solved both coding questions but could not answer the follow-ups on space
                    optimisation. The lesson I took away: always be ready to explain how you would reduce
                    memory usage, not just runtime.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Dynamic Programming</li>
                    <li className="tag">Space Optimisation</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span>Aptitude section plus edit distance between two strings.</span>
                      </li>
                      <li>
                        <strong>Technical Round 1</strong>
                        <span>Longest common subsequence, then asked to convert the 2D table into a
                        rolling one-dimensional array.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Dynamic+Programming+Space+Optimization+Interview" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">DP Space Optimisation — The Follow-Up Everyone Misses</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-infosys">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/infosys.svg" alt="Infosys logo" />
                </span>
                <div className="panel-heading">
                  <h3>Infosys — Interview Experiences</h3>
                  <p>System Engineer, Digital Specialist and Power Programmer tracks</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">RS</span>
                    <div className="student-info">
                      <h4>Rajeev Singh</h4>
                      <p className="student-meta">Electronics and Communication · Specialist Programmer L1</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The InfyTQ certification gave me a direct interview call. Communication carried real
                    weight here — the interviewer cared as much about how clearly I explained my project
                    as about the code itself.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Aptitude</li>
                    <li className="tag">Python</li>
                    <li className="tag">SQL</li>
                    <li className="tag">Communication</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Test</strong>
                        <span>A 3 hours test with four coding questions.</span>
                      </li>
                      <li>
                        <strong>Technical + Managerial Interview</strong>
                        <span>Primarily focused on DSA, OOPs, and fundamental programming concepts.</span>
                      </li>
                      
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/gcC15wKA8CM?si=2ZS5DgzHJG-mTJfX" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Infosys Interview Experience — Complete Guide</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                

                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">VP</span>
                    <div className="student-info">
                      <h4>Vikram Patel</h4>
                      <p className="student-meta">Mechanical Engineering · System Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Infosys hires across branches, so my mechanical background was never a problem. They
                    focused on aptitude, basic programming logic and whether I was genuinely interested in
                    moving into IT.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Logical Reasoning</li>
                    <li className="tag">C Programming</li>
                    <li className="tag">HR</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Test</strong>
                        <span>Aptitude and reasoning with a strict per-section time limit.</span>
                      </li>
                      <li>
                        <strong>Technical Interview</strong>
                        <span>Difference between arrays and linked lists, what a pointer is, and a
                        program to reverse a number.</span>
                      </li>
                      <li>
                        <strong>HR Interview</strong>
                        <span>Why IT after mechanical, and questions about my strengths.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Infosys+System+Engineer+Interview+Questions+Non+CS" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Infosys Interview for Non-CS Branches — What to Expect</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-tcs">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/tcs.svg" alt="Tata Consultancy Services logo" />
                </span>
                <div className="panel-heading">
                  <h3>TCS — Interview Experiences</h3>
                  <p>Ninja, Digital and Prime tracks through the NQT examination</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">SM</span>
                    <div className="student-info">
                      <h4>Simran Mehta</h4>
                      <p className="student-meta">Information Technology · TCS Digital</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    My NQT score decided which track I was offered, so treating that exam seriously was
                    the single highest-return decision. The interview itself was a friendly forty-minute
                    conversation across technical, managerial and HR panels in one sitting.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">NQT</li>
                    <li className="tag">Java</li>
                    <li className="tag">DBMS</li>
                    <li className="tag">Managerial</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>TCS NQT</strong>
                        <span>Numerical ability, verbal ability, reasoning and two coding questions in C
                        or Java.</span>
                      </li>
                      <li>
                        <strong>Technical Interview</strong>
                        <span>OOPs concepts with examples, SQL queries with group-by, and a project
                        discussion.</span>
                      </li>
                      <li>
                        <strong>Managerial &amp; HR</strong>
                        <span>A situational question about missing a deadline, plus service-agreement
                        and location preferences.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=TCS+Digital+Interview+Experience+NQT" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">TCS NQT to TCS Digital — My Full Interview Experience</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                

                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">AB</span>
                    <div className="student-info">
                      <h4>Arjun Bhatia</h4>
                      <p className="student-meta">Civil Engineering · Batch 2025 · TCS Ninja</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    I started coding only six months before placements. Sticking to one language and
                    practising two problems a day was enough to clear the NQT and answer everything asked
                    in the technical round.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">C Programming</li>
                    <li className="tag">Aptitude</li>
                    <li className="tag">HR</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>TCS NQT</strong>
                        <span>Cleared the cut-off in aptitude with one of two coding questions fully
                        solved.</span>
                      </li>
                      <li>
                        <strong>Technical Interview</strong>
                        <span>Loops, arrays, a swap-without-temp-variable program and basic SQL.</span>
                      </li>
                      <li>
                        <strong>HR Interview</strong>
                        <span>Why the switch from civil to IT, and family background.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=TCS+Ninja+Interview+Questions+Freshers" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">TCS Ninja Interview Questions for Freshers</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-accenture">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/accenture.svg" alt="Accenture logo" />
                </span>
                <div className="panel-heading">
                  <h3>Accenture — Interview Experiences</h3>
                  <p>Associate Software Engineer and Advanced ASE roles</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">A</span>
                    <div className="student-info">
                      <h4>Aayush</h4>
                      <p className="student-meta">Electrical Engineering · Advanced Engineering Application Analyst</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The communication assessment surprised a lot of my batchmates — it is a recorded speaking test, not a written one. Practising short spoken answers beforehand made a visible difference to my score.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Communication</li>
                    <li className="tag">Reasoning</li>
                    <li className="tag">Quant Aptitude</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span>Includes Quantitative Aptitude, Reasoning, and English Comprehension. Two DSA questions of easy-to-medium difficulty within a 40-minute timeframe.</span>
                      </li>
                      <li>
                        <strong>Communication Round</strong>
                        <span>This was a non-eliminatory round that followed the technical assessment.</span>
                      </li>
                      <li>
                        <strong>Technical &amp; HR Interview</strong>
                        <span>Questions on final year projects, internships, programming languages, and basic computer networks. Discussion on challenges faced, conflict resolution within a team, and internship experiences.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/wqr8ergP2aw?si=UkQ1yl7P9OOsIWCD" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Accenture Interview Experience — Full Process</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                

                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">DS</span>
                    <div className="student-info">
                      <h4>Devansh Saxena</h4>
                      <p className="student-meta">Electrical Engineering· ASE</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The whole process finished in a single day. Keep your project explanation to about two
                    minutes — my interviewer stopped me the moment I started drifting into unnecessary
                    detail.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Pseudo Code</li>
                    <li className="tag">Networking</li>
                    <li className="tag">HR</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Online Assessment</strong>
                        <span>Cognitive and technical sections with no negative marking.</span>
                      </li>
                      <li>
                        <strong>Technical Interview</strong>
                        <span>OSI layers, what an IP address is, and basic SQL select queries.</span>
                      </li>
                      <li>
                        <strong>HR Interview</strong>
                        <span>Relocation, notice on the bond period and salary expectations.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Accenture+Technical+Interview+Questions+Answers" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Accenture Technical Interview Questions &amp; Answers</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-wipro">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/wipro.svg" alt="Wipro logo" />
                </span>
                <div className="panel-heading">
                  <h3>Wipro — Interview Experiences</h3>
                  <p>Project Engineer and Turbo hiring through the Elite NTH test</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">IK</span>
                    <div className="student-info">
                      <h4>Ishita Kaur</h4>
                      <p className="student-meta">Computer Science · Project Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The written communication essay in the Elite NTH test is easy to underestimate. It is
                    scored, so I spent one evening practising structured 200-word answers and that alone
                    cleared the section.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Elite NTH</li>
                    <li className="tag">Essay Writing</li>
                    <li className="tag">Python</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Elite NTH Online Test</strong>
                        <span>Aptitude, English, a written-communication essay and two coding questions.</span>
                      </li>
                      <li>
                        <strong>Technical Interview</strong>
                        <span>Python lists versus tuples, a palindrome program and a project
                        walkthrough.</span>
                      </li>
                      <li>
                        <strong>HR Interview</strong>
                        <span>Introduce yourself, strengths and weaknesses, and bond details.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Wipro+Elite+NTH+Interview+Experience" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Wipro Elite NTH — Test and Interview Experience</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>

                

                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">SG</span>
                    <div className="student-info">
                      <h4>Sahil Grover</h4>
                      <p className="student-meta">Information Technology · Batch 2025 · Turbo Track</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The Turbo track needs a higher coding score but pays significantly more, so it is worth
                    attempting both coding questions properly instead of rushing through one.
                  </p>

                  <ul className="tag-list">
                    <li className="tag">Coding</li>
                    <li className="tag">DBMS</li>
                    <li className="tag">HR</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                      <li>
                        <strong>Elite NTH Online Test</strong>
                        <span>Solved both coding questions, which qualified me for the Turbo track.</span>
                      </li>
                      <li>
                        <strong>Technical Interview</strong>
                        <span>Primary key versus foreign key, a star-pattern program and a discussion of
                        my mini project.</span>
                      </li>
                      <li>
                        <strong>HR Interview</strong>
                        <span>Short and straightforward — mostly about availability and relocation.</span>
                      </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Wipro+Turbo+Track+Interview+Questions" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Wipro Turbo Track — Coding Round and Interview</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-oracle">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/oracle.svg" alt="Oracle logo" />
                </span>
                <div className="panel-heading">
                  <h3>Oracle — Interview Experiences</h3>
                  <p>Server Technology and Applications Engineer roles · Campus and off-campus drives</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">IG</span>
                    <div className="student-info">
                      <h4>Ishan Gupta</h4>
                      <p className="student-meta">Electronics and Communication Engineering · SDE1</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Oracle leaned harder on core computer science than on tricky algorithms. Database questions came up in every single round, so revising DBMS properly mattered as much as solving problems on paper.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">Java</li>
                                <li className="tag">DBMS</li>
                                <li className="tag">Trees</li>
                                <li className="tag">Aptitude</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>Twelve Aptitude MCQs, twenty CS-fundamentals MCQs and two coding questions in ninety minutes.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Round 1 &amp; 2</strong>
                                    <span>Both rounds focused on resume-based discussions, Java , OOPs concepts, DSA, and foundational Computer Science topics like DBMS and Computer Networks.</span>
                                  </li>
                                  <li>
                                    <strong>HR Round</strong>
                                    <span> A final interaction to discuss personal fit, career motivations, and behavioral aspects</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/zk_8gJqrlxY?si=wzQbvXqDUGKZRUWl" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Oracle Software Engineer Interview — All Rounds</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-capgemini">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/capgemini.svg" alt="Capgemini logo" />
                </span>
                <div className="panel-heading">
                  <h3>Capgemini — Interview Experiences</h3>
                  <p>Analyst and Senior Analyst roles · National Engineering Talent hiring</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">PI</span>
                    <div className="student-info">
                      <h4>Pooja Iyer</h4>
                      <p className="student-meta">Information Technology · Analyst</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The first round is a set of psychometric games rather than a normal aptitude paper, which threw most of my batch. There is no way to mug up for it — staying calm and reading each game brief carefully is the whole trick.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">Game-based Aptitude</li>
                                <li className="tag">Pseudo Code</li>
                                <li className="tag">Communication</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Game-based Assessment</strong>
                                    <span>Four short reasoning and memory games measuring speed and consistency rather than knowledge.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Interview</strong>
                                    <span>Pseudo-code output questions, difference between an array and a list, and a walkthrough of my mini project.</span>
                                  </li>
                                  <li>
                                    <strong>HR Interview</strong>
                                    <span>Why Capgemini, willingness to work in shifts, and the service-agreement terms.</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Capgemini+Interview+Experience+Analyst+Freshers" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Capgemini Game-Based Round + Interview Explained</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-goldman-sachs">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/goldman-sachs.svg" alt="Goldman Sachs logo" />
                </span>
                <div className="panel-heading">
                  <h3>Goldman Sachs — Interview Experiences</h3>
                  <p>Technology Analyst roles · Engineering division campus hiring</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">PC</span>
                    <div className="student-info">
                      <h4>Prince Chawatia</h4>
                      <p className="student-meta">Information and Communication Technology · SDE1</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The Technical rounds heavily feature DSA, showcasing development projects gave me control over the interview flow and helped me highlight my practical skills. 
                  </p>

                  <ul className="tag-list">
                                <li className="tag">Aptitude</li>
                                <li className="tag">DSA</li>
                                <li className="tag">Puzzles</li>
                                <li className="tag">DBMS</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>Includes 3 coding questions and 10 MCQs.MCQs cover aptitude, logical reasoning, CS fundamentals and language-specific output questions (Java/Python). Coding questions range from easy to medium difficulty, covering strings, maps, and graphs.</span>
                                  </li>
                                  <li>
                                    <strong>First Interview Round</strong>
                                    <span>Resume-based discussion regarding previous internships and project.</span>
                                  </li>
                                  <li>
                                    <strong>Second Interview Round</strong>
                                    <span>Deeper dive into projects and technical depth. The interviewer asked about the choice of technology stack, specific DBMS concepts like SQL vs NoSQL , a quantitative aptitude puzzle.</span>
                                  </li>
                                  <li>
                                    <strong>Third Interview Round</strong>
                                    <span>Completely DSA oriented.A single coding problem focused on Tries.</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/0xlAbN_kCys?si=v9iBUEB-ib82r0tJ" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Goldman Sachs Interview Experience SDE 1</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-american-express">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/american-express.svg" alt="American Express logo" />
                </span>
                <div className="panel-heading">
                  <h3>American Express — Interview Experiences</h3>
                  <p>Engineering Analyst and Data Analyst roles · Campus hiring</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">M</span>
                    <div className="student-info">
                      <h4>Manvi</h4>
                      <p className="student-meta">Electronics and Communication Engineering  · Technology Intern</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    My overall experience was a journey of balancing academic rigour, consistent DSA practice, and hands-on project development.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">DSA</li>
                                <li className="tag">OOPs</li>
                                <li className="tag">DBMS</li>
                                <li className="tag">Behavioural</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>The process began with a 60 min online test that included three coding questions. Two were of medium difficulty, and the third was a hard-level problem (likely related to graphs).</span>
                                  </li>
                                  <li>
                                    <strong>Technical Interview</strong>
                                    <span>Questions on AI/ML concepts, Object-Oriented Programming (OOPs),  Database Management Systems (DBMS) fundamentals, specific project details, Two coding problems were presented to be solved on pen and paper, focusing on the approach and logic rather than syntax.</span>
                                  </li>
                                  <li>
                                    <strong>HR Round</strong>
                                    <span>Deep dives into projects and internships. Behavioral inquiries: Long-term career vision, handling criticism, and managing junior team members.</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/IAuG0_sIf4Y?si=o_XOvRv7ZhlMz0TL" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">American Express Interview</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            
            <article className="company-panel" id="p-jp-morgan">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/jp-morgan.svg" alt="J.P. Morgan logo" />
                </span>
                <div className="panel-heading">
                  <h3>J.P. Morgan — Interview Experiences</h3>
                  <p>Software Engineer Program · Code for Good and campus pathways</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">RS</span>
                    <div className="student-info">
                      <h4>Ruchita Swami</h4>
                      <p className="student-meta">Information Technology · Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    I came in through Code for Good, which is a 24-hour hackathon rather than a normal interview. How well you collaborate is watched as closely as what you build, so do not disappear into your own laptop.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">DSA</li>
                                <li className="tag">Teamwork</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>DSA Round</strong>
                                    <span>Candidates first sit for an online Data Structures and Algorithms (DSA) test. This round typically consists of two problems to be solved within 45 minutes.</span>
                                  </li>
                                  <li>
                                    <strong>AI-Based Behavioral Round</strong>
                                    <span>Selected candidates proceed to an AI-driven behavioral assessment. In this round, participants are presented with behavioral questions, and they must record their responses within a strict time limit.</span>
                                  </li>
                                  <li>
                                    <strong>Code for Good Hackathon</strong>
                                    <span>Twenty-four hours building a tool for a non-profit, with mentors observing how the team worked together.</span>
                                  </li>
                                  
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/Sr2ExBw3Opo?si=dXthrss6M7525c2Y" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">J.P. Morgan Code for Good — Full Experience</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-cisco">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/cisco.svg" alt="Cisco logo" />
                </span>
                <div className="panel-heading">
                  <h3>Cisco — Interview Experiences</h3>
                  <p>Software Engineer and Network Consulting Engineer roles</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">MP</span>
                    <div className="student-info">
                      <h4>Meera Pillai</h4>
                      <p className="student-meta">Electronics &amp; Communication · Batch 2025 · Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Being from ECE actually helped here — networking knowledge is genuinely valued rather than treated as a bonus. Half of my technical rounds were on protocols and the other half on data structures.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">Networking</li>
                                <li className="tag">C++</li>
                                <li className="tag">Operating Systems</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>Aptitude, networking MCQs and two coding problems in C or C++.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Round 1</strong>
                                    <span>TCP versus UDP, what happens when you type a URL into a browser, and a linked-list problem.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Round 2 &amp; HR</strong>
                                    <span>Process versus thread, a debugging scenario, and questions about my final-year project.</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Cisco+Interview+Experience+Software+Engineer+Freshers" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Cisco Interview Experience — Networking + DSA</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-atlassian">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/atlassian.svg" alt="Atlassian logo" />
                </span>
                <div className="panel-heading">
                  <h3>Atlassian — Interview Experiences</h3>
                  <p>Software Engineer roles · Remote-first hiring process</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">KS</span>
                    <div className="student-info">
                      <h4>Kabir Sethi</h4>
                      <p className="student-meta">Computer Science · Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The values interview is a real round, not a formality — one of my friends cleared every technical stage and still did not get an offer. Prepare stories about how you work, not just how you code.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">System Design</li>
                                <li className="tag">JavaScript</li>
                                <li className="tag">Values Interview</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>Two coding problems on a shared editor with tests you are expected to make pass.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Interview</strong>
                                    <span>Build a small feature end to end and extend it when the requirements changed mid-round.</span>
                                  </li>
                                  <li>
                                    <strong>Values Interview</strong>
                                    <span>Detailed behavioural questions mapped to their company values, each needing a concrete example.</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Atlassian+Interview+Experience+Software+Engineer" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Atlassian Interview — Technical and Values Rounds</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-flipkart">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/flipkart.svg" alt="Flipkart logo" />
                </span>
                <div className="panel-heading">
                  <h3>Flipkart — Interview Experiences</h3>
                  <p>SDE-1 roles · Runway programme and campus hiring</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">AU</span>
                    <div className="student-info">
                      <h4>Anonymous User</h4>
                      <p className="student-meta">Computer Science · SDE-1</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Participating in programs like Flipkart Grid allowed me to build projects and gain visibility, which I considers a more effective way to land opportunities than relying solely on campus recruitment.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">DSA</li>
                                <li className="tag">CS Fundamentals</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>A 90-minute round consisting of three questions focused primarily on Dynamic Programming (DP) and Graphs.</span>
                                  </li>
                                  <li>
                                    <strong>Coding Round</strong>
                                    <span>An additional, more difficult round (90 minutes) focusing specifically on Trees and Graphs.</span>
                                  </li>
                                  <li>
                                    <strong>Final Case Study Round (On-site Hackathon)</strong>
                                    <span>Finalists are given a problem statement to solve in teams of four over the course of one week. The project is then presented to judges at the Flipkart headquarters.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Interview Round</strong>
                                    <span>Covers resume, projects, DSA, and Computer Science Fundamentals like OOPs, DBMS, and threads.</span>
                                  </li>
                                  <li>
                                    <strong>HR + Technical Round</strong>
                                    <span>A mix of behavioral questions - team management, pressure handling and advanced DSA problems such as priority queues and heap implementations.</span>
                                  </li>

                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/tkZmtsNPdHc?si=gewGOtSlCIaj0vCG" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">FLIPKART OFF-Campus Interview Experience | Complete Hiring Process of FLIPKART</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            
            <article className="company-panel" id="p-zomato">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/zomato.svg" alt="Zomato logo" />
                </span>
                <div className="panel-heading">
                  <h3>Zomato — Interview Experiences</h3>
                  <p>SDE and Product Engineer roles · Campus and off-campus hiring</p>
                </div>
              </header>

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">P</span>
                    <div className="student-info">
                      <h4>Pawan</h4>
                      <p className="student-meta">Computer Science · SDE-1</p>
                    </div>
                  </div>

                  

                  <p className="experience-summary">
                    The interviewer focused heavily on my microservices-based food delivery project deployed on Kubernetes.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">DSA</li>
                                <li className="tag">CS Fundamentals</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>A 90-minute coding test featuring three challenging problems.Two questions were based on dynamic programming, and one involved binary search combined with tree-based DFS.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Round 1</strong>
                                    <span>This round focused heavily on the candidate's project. The interviewer asked about the High-Level Design (HLD), the architecture of the microservices used, database schemas, and the rationale behind service segregation </span>
                                  </li>
                                  <li>
                                    <strong>Technical Round 2</strong>
                                    <span>This round centered on CS fundamentals, including OS and DBMS.</span>
                                  </li>
                                  <li>
                                    <strong>HR Round</strong>
                                    <span>The final round focusing on behavioral and cultural fit.</span>
                                  </li>

                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/tkJdbRDtktk?si=_gtDBudlmVpKTUIp" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Zomato SDE-1 Interview Experience</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-linkedin">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/linkedin.svg" alt="LinkedIn logo" />
                </span>
                <div className="panel-heading">
                  <h3>LinkedIn — Interview Experiences</h3>
                  <p>Software Engineer and SWE Intern roles · Campus hiring</p>
                </div>
              </header>
        
              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">M</span>
                    <div className="student-info">
                      <h4>Monisha</h4>
                      <p className="student-meta">Computer Science · SWE Intern</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                     Even if you know an optimized solution, it is beneficial to practice the transition from brute force to optimized to truly understand the problem-solving logic.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">Dynamic Programming</li>
                                <li className="tag">Trees</li>
                                <li className="tag">Binary Search</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>Three coding questions ranging from easy to hard difficulty. Specific topics included binary search and array manipulation.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Round 1</strong>
                                    <span>The focus was on Data Structures and Algorithms (DSA).The interviewer asked two questions, specifically covering trees and 1D dynamic programming.</span>
                                  </li>
                                  <li>
                                    <strong>HR Interview</strong>
                                    <span>The discussion centered on the resume, project contributions, and motivation behind the work.</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/-1L4x15kURs?si=X7vAxoXoInuHSBPX" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">LINKEDIN Interview Experience | Complete Hiring Process of LINKEDIN Software Engineer</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-paypal">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/paypal.svg" alt="PayPal logo" />
                </span>
                <div className="panel-heading">
                  <h3>PayPal — Interview Experiences</h3>
                  <p>Software Engineer 1 roles · Campus hiring</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">T</span>
                    <div className="student-info">
                      <h4>Tarun</h4>
                      <p className="student-meta">Computer Science · Software Engineer 1</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    A very balanced process — nothing exotic, but they expect you to be solid across data structures and basic web concepts. Explaining my thought process out loud clearly mattered in both rounds.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">Hashing</li>
                                <li className="tag">Graph</li>
                                <li className="tag">Stack</li>
                                <li className="tag">Linked List</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>This round consisted of two Data Structures and Algorithms questions, focusing on topics like hashing (rolling hash) and graph + dynamic programming.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Round 1</strong>
                                    <span>This round was strictly DSA-oriented.
                                    The interviewer asked four questions covering stacks, hashing, Disjoint Set Union (DSU) and linked lists.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Round 2</strong>
                                    <span>This session began with a discussion on projects and Java OOPS concepts.The interviewer also touched upon technical skills like React hooks.The technical portion included a dynamic programming problem on HackerRank (brute force followed by memoization) and an SQL query focusing on groups and aggregation.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Round &amp; HR</strong>
                                    <span>This final round combined HR questions with technical concepts.The HR portion covered typical behavioral questions regarding strengths, weaknesses, and handling tight deadlines.The technical portion revisited OOPS and explored Java-specific topics like synchronization and concurrency</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/ODOW5gFCTjM?si=73O6vOOVQiZAc9sX" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">PayPal SE-1 Interview Experience</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-blinkit">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/blinkit.svg" alt="Blinkit logo" />
                </span>
                <div className="panel-heading">
                  <h3>Blinkit — Interview Experiences</h3>
                  <p>SDE roles · Quick-commerce engineering teams</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">D</span>
                    <div className="student-info">
                      <h4>Deepika</h4>
                      <p className="student-meta">Computer Science in AI· Software Engineer</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    The interviews focused on real-world problem-solving rather than just theoretical questions. Having basic knowledge of system design (Low-Level Design) helped during interviews.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">Graph</li>
                                <li className="tag">DP</li>
                                <li className="tag">Hash Map</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>Included three Data Structures and Algorithms (DSA) questions (topics included Graphs, DP, and HashMaps) and multiple-choice questions focused on Computer Science fundamentals.</span>
                                  </li>
                                  <li>
                                    <strong>First Technical Interview</strong>
                                    <span>A mix of DSA and CS fundamentals. The interviewer asked a problem regarding arranging document word frequencies and then discussed a project from the resume , focusing on applying theoretical knowledge to real-world LLD (Low-Level Design) problems.</span>
                                  </li>
                                  <li>
                                    <strong>Second Technical Interview</strong>
                                    <span>More DSA-heavy. The candidate was asked to solve the standard "Merge K Sorted Arrays" problem. The interviewer evaluated the thought process, complexity analysis, and ability to handle variations, even when the candidate initially struggled with the implementation.</span>
                                  </li>
                                  <li>
                                    <strong>HR Round</strong>
                                    <span>A casual conversation to assess the candidate's personality and authenticity. Questions included reflecting on past decisions and what the candidate would change if they could restart their college journey.</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/Tc_MJZ8XYYc?si=kzaRFlKeaeuR9ski" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Blinkit SDE Interview Experience</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-meesho">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/meesho.svg" alt="Meesho logo" />
                </span>
                <div className="panel-heading">
                  <h3>Meesho — Interview Experiences</h3>
                  <p>SDE-1 roles · Campus and off-campus hiring</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">P</span>
                    <div className="student-info">
                      <h4>Priyanka</h4>
                      <p className="student-meta">Computer Science · SDE-1</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Successfully cracked this role after navigating through a multi-stage process, including an online assessment, an idea submission phase, an MVP (prototype) creation round, and a final on-site interview round at the Meesho headquarters
                  </p>

                  <ul className="tag-list">
                                <li className="tag">DSA</li>
                                <li className="tag">DBMS</li>
                                <li className="tag">Operating System</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>This round included 15 MCQ questions (covering Operating Systems, DBMS, Security, and Aptitude) and two coding challenges (focusing on Object-Oriented Programming/System Design and Trees).</span>
                                  </li>
                                  <li>
                                    <strong>Idea Submission</strong>
                                    <span>Participants formed teams (up to three members) and submitted a project idea to solve a specific problem.</span>
                                  </li>
                                  <li>
                                    <strong>MVP (Minimum Viable Product) Phase</strong>
                                    <span>Teams developed a prototype based on their submitted idea.</span>
                                  </li>
                                  <li>
                                    <strong>Finale Round</strong>
                                    <span>Out of 36,000 applicants, 40 finalists were invited to   Meesho headquarters for the final evaluation:
                                      -Technical Round: Candidates worked on a Binary Search problem on paper and discussed their approach with interviewers.
                                      -HR/Final Interview Round: Despite being labeled as an HR round, it included in-depth discussions on Operating Systems, DBMS, DSA (specifically Stacks and Recursion), and general behavior questions.
                                    </span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://youtu.be/5S0z61DLz6M?si=1rRw_4RxjMmfVS3d" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">MEESHO Interview Experience SDE1</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

            

            <article className="company-panel" id="p-cognizant">
              <header className="panel-header">
                <span className="company-logo-plate panel-logo">
                  <img src="/images/companies/cognizant.svg" alt="Cognizant logo" />
                </span>
                <div className="panel-heading">
                  <h3>Cognizant — Interview Experiences</h3>
                  <p>GenC, GenC Next and GenC Elevate tracks</p>
                </div>
              </header>

              

              <div className="experience-list">
                <div className="experience-card">
                  <div className="experience-card-head">
                    <span className="student-avatar">AR</span>
                    <div className="student-info">
                      <h4>Ananya Reddy</h4>
                      <p className="student-meta">Electronics &amp; Communication · GenC Next</p>
                    </div>
                  </div>

                  <p className="experience-summary">
                    Which track you land depends almost entirely on your assessment score, so treating that single test seriously changed my package outcome. The interview afterwards was short and friendly.
                  </p>

                  <ul className="tag-list">
                                <li className="tag">Aptitude</li>
                                <li className="tag">Java</li>
                                <li className="tag">Communication</li>
                  </ul>

                  <details className="round-details">
                    <summary>View round-by-round breakdown</summary>
                    <ol className="round-list">
                                  <li>
                                    <strong>Online Assessment</strong>
                                    <span>Aptitude, verbal ability, and two coding questions that decide the GenC track offered.</span>
                                  </li>
                                  <li>
                                    <strong>Technical Interview</strong>
                                    <span>OOPs concepts with real examples, a pattern-printing program and basic SQL queries.</span>
                                  </li>
                                  <li>
                                    <strong>HR Interview</strong>
                                    <span>Relocation, the service agreement and why I chose IT over core electronics.</span>
                                  </li>
                    </ol>
                  </details>

                  <a className="video-card" href="https://www.youtube.com/results?search_query=Cognizant+GenC+Next+Interview+Experience" target="_blank" rel="noopener">
                    <span className="video-thumb"><img src="/images/youtube.svg" alt="YouTube" /></span>
                    <span className="video-info">
                      <span className="video-title">Cognizant GenC Next — Assessment and Interview</span>
                      <span className="video-channel"><i className="fas fa-circle-play"></i> Watch on YouTube</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>

          </div>
        </div>
      </div>
    </section>

    

    <section className="section share-section">
      <div className="container">
        <div className="share-card">
          <i className="fas fa-share-nodes share-icon"></i>
          <h3>Placed Recently? Share Your Experience</h3>
          <p>
            Your interview story could be the reason a junior cracks their dream company.
            Share the rounds, the questions and anything you wish you had known earlier.
          </p>
          <a href="/share-experience" className="btn btn-primary">Share Your Experience</a>
        </div>
      </div>
    </section>
  
      </main>
      <Footer />
    </div>
  );
}
