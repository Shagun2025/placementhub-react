import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ExperienceStore from '../utils/experienceStore';
import '../styles/style.css';
import '../styles/shareExperience.css';

// Share Experience page component
export default function ShareExperience() {
  const navigate = useNavigate();

  useEffect(() => {
    const shareForm = document.getElementById('share-form');
    const readValue = (id) => document.getElementById(id)?.value.trim() || '';

    const buildInitials = (fullName) => {
      const parts = fullName.trim().split(/\s+/).filter(Boolean);
      if (!parts.length) return 'AS';
      const first = parts[0][0];
      const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
      return (first + last).toUpperCase();
    };

    const collectRounds = () => {
      const rounds = [];
      for (let i = 1; i <= 5; i++) {
        const title = readValue(`round-title-${i}`);
        const detail = readValue(`round-detail-${i}`);
        if (title || detail) {
          rounds.push({
            title: title || `Round ${i}`,
            detail: detail || 'No details shared.'
          });
        }
      }
      return rounds;
    };

    const collectTopics = () =>
      Array.from(document.querySelectorAll('input[name="topics"]:checked'), (el) => el.value);

    const sanitiseUrl = (url) => {
      try {
        const parsed = new URL(url);
        return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : '';
      } catch {
        return '';
      }
    };

    const toggleError = (id, show) => {
      const el = document.getElementById(id);
      if (el) el.hidden = !show;
    };

    const validateForm = () => {
      const company = document.querySelector('input[name="company"]:checked');
      const consent = document.getElementById('consent');

      toggleError('company-error', !company);
      toggleError('consent-error', consent && !consent.checked);

      if (!company) {
        document.querySelector('.company-picker')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return null;
      }

      if (shareForm && !shareForm.checkValidity()) {
        const firstInvalid = shareForm.querySelector(':invalid');
        if (firstInvalid && firstInvalid.type !== 'radio') {
          firstInvalid.focus();
          firstInvalid.reportValidity();
        }
        return null;
      }

      return company;
    };

    const buildExperience = (companyId) => {
      const isAnonymous = document.getElementById('anonymous')?.checked;
      const rawName = readValue('name');

      return {
        id: Date.now(),
        company: companyId,
        name: isAnonymous ? 'Anonymous Student' : rawName,
        initials: isAnonymous ? 'AS' : buildInitials(rawName),
        branch: readValue('branch'),
        batch: readValue('batch'),
        role: readValue('role'),
        jobType: document.querySelector('input[name="jobType"]:checked')?.value || 'Full-time',
        year: readValue('year'),
        package: readValue('package'),
        mode: readValue('mode'),
        summary: readValue('summary'),
        tip: readValue('tip'),
        topics: collectTopics(),
        rounds: collectRounds(),
        videoUrl: sanitiseUrl(readValue('video-url')),
        videoTitle: readValue('video-title') || 'Watch this experience on YouTube'
      };
    };

    const setupCompanyPicker = () => {
      document.querySelectorAll('.company-card').forEach((label) => {
        label.addEventListener('click', (e) => {
          e.preventDefault();
          const radio = document.getElementById(label.getAttribute('for'));
          if (radio) {
            radio.checked = true;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
          }
        });
      });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const company = validateForm();
      if (!company) return;

      const saved = ExperienceStore.add(buildExperience(company.value));
      if (!saved) {
        alert('Your browser blocked local storage, so this experience could not be saved. Try disabling private browsing.');
        return;
      }

      navigate(`/experience?submitted=${company.value}`);
    };

    if (shareForm) {
      shareForm.addEventListener('submit', handleSubmit);
    }
    setupCompanyPicker();

    return () => {
      if (shareForm) {
        shareForm.removeEventListener('submit', handleSubmit);
      }
    };
  }, [navigate]);

  return (
    <div className="share-experience-page-root">
      <Navbar />
      <main>
        
    
    <section className="page-banner">
      <div className="container">
        <p className="page-banner-label">Give Back</p>
        <h1>Share Your Interview Experience</h1>
        <p className="page-banner-text">
          Your story could be the reason a junior cracks their dream company.
          Tell us about the rounds, the questions, and what you wish you had known earlier.
        </p>
        <ol className="step-indicator">
          <li>Company</li>
          <li>Details</li>
          <li>Rounds</li>
          <li>Submit</li>
        </ol>
      </div>
    </section>

    
    <section className="section share-form-section">
      <div className="container">
        <p className="posting-strip">
          <i className="fas fa-circle-user"></i>
          Posting as <strong>Guest</strong> — <a href="signin.html">sign in</a> to get your experience verified.
        </p>

        
        <form className="share-form" id="share-form" data-custom-submit novalidate>

          
          <fieldset className="form-section">
            <legend>Which company was this for?</legend>

            <div className="experience-explorer company-picker">
              <input className="company-input" type="radio" name="company" id="c-google" value="google" />
              <input className="company-input" type="radio" name="company" id="c-microsoft" value="microsoft" />
              <input className="company-input" type="radio" name="company" id="c-amazon" value="amazon" />
              <input className="company-input" type="radio" name="company" id="c-adobe" value="adobe" />
              <input className="company-input" type="radio" name="company" id="c-infosys" value="infosys" />
              <input className="company-input" type="radio" name="company" id="c-tcs" value="tcs" />
              <input className="company-input" type="radio" name="company" id="c-accenture" value="accenture" />
              <input className="company-input" type="radio" name="company" id="c-wipro" value="wipro" />
              <input className="company-input" type="radio" name="company" id="c-oracle" value="oracle" />
              <input className="company-input" type="radio" name="company" id="c-capgemini" value="capgemini" />
              <input className="company-input" type="radio" name="company" id="c-goldman-sachs" value="goldman-sachs" />
              <input className="company-input" type="radio" name="company" id="c-american-express" value="american-express" />
              <input className="company-input" type="radio" name="company" id="c-jp-morgan" value="jp-morgan" />
              <input className="company-input" type="radio" name="company" id="c-cisco" value="cisco" />
              <input className="company-input" type="radio" name="company" id="c-atlassian" value="atlassian" />
              <input className="company-input" type="radio" name="company" id="c-flipkart" value="flipkart" />
              <input className="company-input" type="radio" name="company" id="c-zomato" value="zomato" />
              <input className="company-input" type="radio" name="company" id="c-linkedin" value="linkedin" />
              <input className="company-input" type="radio" name="company" id="c-paypal" value="paypal" />
              <input className="company-input" type="radio" name="company" id="c-blinkit" value="blinkit" />
              <input className="company-input" type="radio" name="company" id="c-meesho" value="meesho" />
              <input className="company-input" type="radio" name="company" id="c-cognizant" value="cognizant" />

              <ul className="company-grid">
                <li>
                  <label className="company-card" htmlFor="c-google">
                    <span className="company-logo-plate">
                      <img src="/images/companies/google.svg" alt="Google logo" />
                    </span>
                    <span className="company-name">Google</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-microsoft">
                    <span className="company-logo-plate">
                      <img src="/images/companies/microsoft.svg" alt="Microsoft logo" />
                    </span>
                    <span className="company-name">Microsoft</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-amazon">
                    <span className="company-logo-plate">
                      <img src="/images/companies/amazon.svg" alt="Amazon logo" />
                    </span>
                    <span className="company-name">Amazon</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-adobe">
                    <span className="company-logo-plate">
                      <img src="/images/companies/adobe.svg" alt="Adobe logo" />
                    </span>
                    <span className="company-name">Adobe</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-infosys">
                    <span className="company-logo-plate">
                      <img src="/images/companies/infosys.svg" alt="Infosys logo" />
                    </span>
                    <span className="company-name">Infosys</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-tcs">
                    <span className="company-logo-plate">
                      <img src="/images/companies/tcs.svg" alt="Tata Consultancy Services logo" />
                    </span>
                    <span className="company-name">TCS</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-accenture">
                    <span className="company-logo-plate">
                      <img src="/images/companies/accenture.svg" alt="Accenture logo" />
                    </span>
                    <span className="company-name">Accenture</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-wipro">
                    <span className="company-logo-plate">
                      <img src="/images/companies/wipro.svg" alt="Wipro logo" />
                    </span>
                    <span className="company-name">Wipro</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-oracle">
                    <span className="company-logo-plate">
                      <img src="/images/companies/oracle.svg" alt="Oracle logo" />
                    </span>
                    <span className="company-name">Oracle</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-capgemini">
                    <span className="company-logo-plate">
                      <img src="/images/companies/capgemini.svg" alt="Capgemini logo" />
                    </span>
                    <span className="company-name">Capgemini</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-goldman-sachs">
                    <span className="company-logo-plate">
                      <img src="/images/companies/goldman-sachs.svg" alt="Goldman Sachs logo" />
                    </span>
                    <span className="company-name">Goldman Sachs</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-american-express">
                    <span className="company-logo-plate">
                      <img src="/images/companies/american-express.svg" alt="American Express logo" />
                    </span>
                    <span className="company-name">American Express</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-jp-morgan">
                    <span className="company-logo-plate">
                      <img src="/images/companies/jp-morgan.svg" alt="J.P. Morgan logo" />
                    </span>
                    <span className="company-name">J.P. Morgan</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-cisco">
                    <span className="company-logo-plate">
                      <img src="/images/companies/cisco.svg" alt="Cisco logo" />
                    </span>
                    <span className="company-name">Cisco</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-atlassian">
                    <span className="company-logo-plate">
                      <img src="/images/companies/atlassian.svg" alt="Atlassian logo" />
                    </span>
                    <span className="company-name">Atlassian</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-flipkart">
                    <span className="company-logo-plate">
                      <img src="/images/companies/flipkart.svg" alt="Flipkart logo" />
                    </span>
                    <span className="company-name">Flipkart</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-zomato">
                    <span className="company-logo-plate">
                      <img src="/images/companies/zomato.svg" alt="Zomato logo" />
                    </span>
                    <span className="company-name">Zomato</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-linkedin">
                    <span className="company-logo-plate">
                      <img src="/images/companies/linkedin.svg" alt="LinkedIn logo" />
                    </span>
                    <span className="company-name">LinkedIn</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-paypal">
                    <span className="company-logo-plate">
                      <img src="/images/companies/paypal.svg" alt="PayPal logo" />
                    </span>
                    <span className="company-name">PayPal</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-blinkit">
                    <span className="company-logo-plate">
                      <img src="/images/companies/blinkit.svg" alt="Blinkit logo" />
                    </span>
                    <span className="company-name">Blinkit</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-meesho">
                    <span className="company-logo-plate">
                      <img src="/images/companies/meesho.svg" alt="Meesho logo" />
                    </span>
                    <span className="company-name">Meesho</span>
                  </label>
                </li>
                <li>
                  <label className="company-card" htmlFor="c-cognizant">
                    <span className="company-logo-plate">
                      <img src="/images/companies/cognizant.svg" alt="Cognizant logo" />
                    </span>
                    <span className="company-name">Cognizant</span>
                  </label>
                </li>
              </ul>
            </div>

            <p className="field-error" id="company-error" hidden>Please pick a company.</p>
          </fieldset>

          
          <fieldset className="form-section">
            <legend>Role &amp; offer details</legend>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="role">Role / Position <span className="req">*</span></label>
                <input type="text" id="role" className="form-input" placeholder="e.g. Software Engineer" required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="year">Interview year</label>
                <select id="year" className="form-input">
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="package">Package offered <span className="optional">(optional)</span></label>
                <input type="text" id="package" className="form-input" placeholder="e.g. 12 LPA" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="mode">How did you apply?</label>
                <select id="mode" className="form-input">
                  <option value="On-campus">On-campus</option>
                  <option value="Off-campus">Off-campus</option>
                  <option value="Referral">Referral</option>
                  <option value="Internship conversion">Internship conversion</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <span className="form-label">Job type</span>
              <div className="choice-group">
                <input type="radio" name="jobType" id="job-fulltime" value="Full-time" defaultChecked />
                <label htmlFor="job-fulltime">Full-time</label>
                <input type="radio" name="jobType" id="job-intern" value="Internship" />
                <label htmlFor="job-intern">Internship</label>
              </div>
            </div>
          </fieldset>

          
          <fieldset className="form-section">
            <legend>About you</legend>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="name">Your name <span className="req">*</span></label>
                <input type="text" id="name" className="form-input" placeholder="e.g. Amit Sharma" required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="branch">Branch <span className="req">*</span></label>
                <input type="text" id="branch" className="form-input" placeholder="e.g. Computer Science" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="batch">Batch year</label>
                <input type="text" id="batch" className="form-input" placeholder="e.g. 2026" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email <span className="optional">(optional, never shown)</span></label>
                <input type="email" id="email" className="form-input" placeholder="you@college.edu" />
              </div>
            </div>

            <div className="checkbox-row">
              <input type="checkbox" id="anonymous" />
              <label htmlFor="anonymous">
                Post anonymously
                <span className="checkbox-hint">Your name will be hidden and shown as “Anonymous Student”.</span>
              </label>
            </div>
          </fieldset>

          
          <fieldset className="form-section">
            <legend>Interview rounds</legend>
            <p className="section-hint">
              Describe each round in your own words — what was asked, how long it lasted, and how it went.
              Leave any round blank if it does not apply.
            </p>

            <div className="round-input" data-round="1">
              <span className="round-number">1</span>
              <div className="round-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="round-title-1">Round 1 name <span className="req">*</span></label>
                  <input type="text" id="round-title-1" className="form-input" placeholder="e.g. Online Assessment" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="round-detail-1">What happened in this round? <span className="req">*</span></label>
                  <textarea id="round-detail-1" className="form-textarea" placeholder="Two DSA problems in 90 minutes — a sliding window question and a graph shortest-path problem." required></textarea>
                </div>
              </div>
            </div>

            <div className="round-input" data-round="2">
              <span className="round-number">2</span>
              <div className="round-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="round-title-2">Round 2 name</label>
                  <input type="text" id="round-title-2" className="form-input" placeholder="e.g. Technical Interview 1" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="round-detail-2">What happened in this round?</label>
                  <textarea id="round-detail-2" className="form-textarea" placeholder="Describe the questions asked."></textarea>
                </div>
              </div>
            </div>

            <div className="round-input" data-round="3">
              <span className="round-number">3</span>
              <div className="round-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="round-title-3">Round 3 name</label>
                  <input type="text" id="round-title-3" className="form-input" placeholder="e.g. HR Round" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="round-detail-3">What happened in this round?</label>
                  <textarea id="round-detail-3" className="form-textarea" placeholder="Describe the questions asked."></textarea>
                </div>
              </div>
            </div>

            
            <details className="more-rounds">
              <summary>Add more rounds</summary>

              <div className="round-input" data-round="4">
                <span className="round-number">4</span>
                <div className="round-fields">
                  <div className="form-group">
                    <label className="form-label" htmlFor="round-title-4">Round 4 name</label>
                    <input type="text" id="round-title-4" className="form-input" placeholder="e.g. Managerial Round" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="round-detail-4">What happened in this round?</label>
                    <textarea id="round-detail-4" className="form-textarea" placeholder="Describe the questions asked."></textarea>
                  </div>
                </div>
              </div>

              <div className="round-input" data-round="5">
                <span className="round-number">5</span>
                <div className="round-fields">
                  <div className="form-group">
                    <label className="form-label" htmlFor="round-title-5">Round 5 name</label>
                    <input type="text" id="round-title-5" className="form-input" placeholder="e.g. Bar Raiser" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="round-detail-5">What happened in this round?</label>
                    <textarea id="round-detail-5" className="form-textarea" placeholder="Describe the questions asked."></textarea>
                  </div>
                </div>
              </div>
            </details>
          </fieldset>

          
          <fieldset className="form-section">
            <legend>Topics you were asked about</legend>
            <p className="section-hint">Pick everything that came up. These become the tags on your experience card.</p>

            <div className="chip-group">
              <input type="checkbox" name="topics" id="t-arrays" value="Arrays" />
              <label htmlFor="t-arrays">Arrays</label>
              <input type="checkbox" name="topics" id="t-strings" value="Strings" />
              <label htmlFor="t-strings">Strings</label>
              <input type="checkbox" name="topics" id="t-linkedlists" value="Linked Lists" />
              <label htmlFor="t-linkedlists">Linked Lists</label>
              <input type="checkbox" name="topics" id="t-trees" value="Trees" />
              <label htmlFor="t-trees">Trees</label>
              <input type="checkbox" name="topics" id="t-graphs" value="Graphs" />
              <label htmlFor="t-graphs">Graphs</label>
              <input type="checkbox" name="topics" id="t-dp" value="Dynamic Programming" />
              <label htmlFor="t-dp">Dynamic Programming</label>
              <input type="checkbox" name="topics" id="t-oops" value="OOPs" />
              <label htmlFor="t-oops">OOPs</label>
              <input type="checkbox" name="topics" id="t-dbms" value="DBMS" />
              <label htmlFor="t-dbms">DBMS</label>
              <input type="checkbox" name="topics" id="t-os" value="Operating Systems" />
              <label htmlFor="t-os">Operating Systems</label>
              <input type="checkbox" name="topics" id="t-networking" value="Networking" />
              <label htmlFor="t-networking">Networking</label>
              <input type="checkbox" name="topics" id="t-design" value="System Design" />
              <label htmlFor="t-design">System Design</label>
              <input type="checkbox" name="topics" id="t-aptitude" value="Aptitude" />
              <label htmlFor="t-aptitude">Aptitude</label>
              <input type="checkbox" name="topics" id="t-puzzles" value="Puzzles" />
              <label htmlFor="t-puzzles">Puzzles</label>
              <input type="checkbox" name="topics" id="t-hr" value="HR" />
              <label htmlFor="t-hr">HR</label>
            </div>
          </fieldset>

          
          <fieldset className="form-section">
            <legend>Video walkthrough</legend>
            <p className="section-hint">
              Recorded your experience. Drop the link here.
            </p>

            <div className="video-input-row">
              <span className="video-input-logo">
                <img src="/images/youtube.svg" alt="YouTube" />
              </span>
              <div className="video-input-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="video-url">YouTube link <span className="optional">(optional)</span></label>
                  <input type="url" id="video-url" className="form-input" placeholder="https://www.youtube.com/watch?v=..." />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="video-title">Video title <span className="optional">(optional)</span></label>
                  <input type="text" id="video-title" className="form-input" placeholder="e.g. My Google interview — all 5 rounds" />
                </div>
              </div>
            </div>
          </fieldset>

          
          <fieldset className="form-section">
            <legend>Your overall experience</legend>

            <div className="form-group">
              <label className="form-label" htmlFor="summary">Summary <span className="req">*</span></label>
              <textarea id="summary" className="form-textarea summary-textarea" placeholder="How did the whole process feel? What surprised you? What would you do differently?" required minlength="80"></textarea>
              <p className="field-hint">Write at least 80 characters — detail is what makes an experience useful.</p>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="tip">One tip for juniors <span className="optional">(optional)</span></label>
              <textarea id="tip" className="form-textarea tip-textarea" placeholder="e.g. Do not skip system design — practise explaining trade-offs out loud."></textarea>
            </div>

            <div className="checkbox-row">
              <input type="checkbox" id="consent" required />
              <label htmlFor="consent">
                I confirm this is my own experience <span className="req">*</span>
                <span className="checkbox-hint">Do not share anything covered by an NDA or any confidential question paper.</span>
              </label>
            </div>
            <p className="field-error" id="consent-error" hidden>Please confirm before submitting.</p>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg">Publish My Experience</button>
              <a href="/experience" className="btn btn-secondary">Cancel</a>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  
      </main>
      <Footer />
    </div>
  );
}
