import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import '../styles/style.css';
import '../styles/home.css';

// Home page component
export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [openFaq, setOpenFaq] = useState(null);
  const [counts, setCounts] = useState({ problems: 0, quizzes: 0, experiences: 0, success: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  // Animate stats counter when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            const targets = { problems: 500, quizzes: 100, experiences: 250, success: 95 };
            const duration = 2000;
            const steps = 50;
            const stepTime = duration / steps;
            let step = 0;

            const timer = setInterval(() => {
              step++;
              setCounts({
                problems: Math.min(Math.round((targets.problems / steps) * step), targets.problems),
                quizzes: Math.min(Math.round((targets.quizzes / steps) * step), targets.quizzes),
                experiences: Math.min(Math.round((targets.experiences / steps) * step), targets.experiences),
                success: Math.min(Math.round((targets.success / steps) * step), targets.success)
              });

              if (step >= steps) {
                clearInterval(timer);
              }
            }, stepTime);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your submission!');
    e.target.reset();
  };

  return (
    <div className="home-page-root">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Ace Your Campus Placements with Confidence</h1>
              <p>
                Prepare smarter with coding practice, aptitude quizzes, interview experiences, and progress tracking—all in one platform.
              </p>
              <div className="hero-buttons">
                <button
                  className="btn-hero-primary"
                  onClick={() => navigate(isAuthenticated ? '/dashboard' : '/signin')}
                >
                  {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
                </button>
                <button
                  className="btn-hero-secondary"
                  onClick={() => {
                    const el = document.getElementById('features');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Explore Features
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="trusted-section">
          <div className="container">
            <p className="trusted-title">Trusted By Students From</p>
            <div className="company-logo-grid">
              <div className="company-logo">Google</div>
              <div className="company-logo">Microsoft</div>
              <div className="company-logo">Amazon</div>
              <div className="company-logo">Adobe</div>
              <div className="company-logo">Infosys</div>
              <div className="company-logo">TCS</div>
              <div className="company-logo">Accenture</div>
              <div className="company-logo">Cognizant</div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="section stats-section" ref={statsRef}>
          <div className="container">
            <div className="stats-grid">
              <div className="stats-card">
                <div className="number">{counts.problems}</div>
                <p className="title">Coding Problems</p>
              </div>
              <div className="stats-card">
                <div className="number">{counts.quizzes}</div>
                <p className="title">Mock Quizzes</p>
              </div>
              <div className="stats-card">
                <div className="number">{counts.experiences}</div>
                <p className="title">Interview Experiences</p>
              </div>
              <div className="stats-card">
                <div className="number">{counts.success}</div>
                <p className="title">% Success Rate</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="section features-section" id="features">
          <div className="container">
            <div className="section-heading">
              <p className="section-heading-label">Features</p>
              <h2>Everything You Need to Crack Placements</h2>
              <p>Prepare smarter with our comprehensive suite of tools designed for your success.</p>
            </div>
            <div className="features-grid">
              <div className="feature-card">
                <i className="fas fa-code feature-icon"></i>
                <h3>DSA Tracker</h3>
                <p>Track your coding progress topic-wise. Master data structures and algorithms with our curated problem sets.</p>
                <Link to="/dsa" className="btn btn-secondary btn-sm">Learn More</Link>
              </div>
              <div className="feature-card">
                <i className="fas fa-pen-fancy feature-icon"></i>
                <h3>Mock Quiz</h3>
                <p>Practice timed aptitude and technical quizzes. Get instant feedback and detailed solutions.</p>
                <Link to="/quiz" className="btn btn-secondary btn-sm">Learn More</Link>
              </div>
              <div className="feature-card">
                <i className="fas fa-calculator feature-icon"></i>
                <h3>Aptitude Practice</h3>
                <p>Prepare quantitative, logical, and verbal aptitude. Improve your score with targeted exercises.</p>
                <Link to="/aptitude" className="btn btn-secondary btn-sm">Learn More</Link>
              </div>
              <div className="feature-card">
                <i className="fas fa-comments feature-icon"></i>
                <h3>Interview Experience</h3>
                <p>Learn from seniors' real interview experiences. Get insights into company-specific questions.</p>
                <Link to="/experience" className="btn btn-secondary btn-sm">Learn More</Link>
              </div>
              <div className="feature-card">
                <i className="fas fa-chart-line feature-icon"></i>
                <h3>Progress Dashboard</h3>
                <p>Monitor your overall preparation progress with detailed analytics and insights.</p>
                <Link to="/dashboard" className="btn btn-secondary btn-sm">Learn More</Link>
              </div>
              <div className="feature-card">
                <i className="fas fa-file-pdf feature-icon"></i>
                <h3>Resume Support</h3>
                <p>Upload and manage your resumes. Get feedback to make them stand out.</p>
                <Link to="/dashboard" className="btn btn-secondary btn-sm">Learn More</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap Section */}
        <section className="section roadmap-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-heading-label">Your Journey</p>
              <h2>Placement Preparation Roadmap</h2>
              <p>Follow our step-by-step roadmap to get placement ready.</p>
            </div>
            <div className="roadmap-timeline">
              <div className="roadmap-step">
                <div className="roadmap-content">
                  <h4>Step 1: Build Resume</h4>
                  <p>Create a professional resume that gets you noticed by recruiters.</p>
                </div>
              </div>
              <div className="roadmap-step">
                <div className="roadmap-content">
                  <h4>Step 2: Learn DSA</h4>
                  <p>Master data structures and algorithms with our comprehensive course.</p>
                </div>
              </div>
              <div className="roadmap-step">
                <div className="roadmap-content">
                  <h4>Step 3: Practice Aptitude</h4>
                  <p>Strengthen your quantitative and logical reasoning skills.</p>
                </div>
              </div>
              <div className="roadmap-step">
                <div className="roadmap-content">
                  <h4>Step 4: Take Mock Tests</h4>
                  <p>Simulate real placement scenarios with our timed mock tests.</p>
                </div>
              </div>
              <div className="roadmap-step">
                <div className="roadmap-content">
                  <h4>Step 5: Read Interview Experiences</h4>
                  <p>Learn from real experiences shared by students who got placed.</p>
                </div>
              </div>
              <div className="roadmap-step">
                <div className="roadmap-content">
                  <h4>Step 6: Get Placement Ready</h4>
                  <p>You're ready! Ace your interviews and land your dream job.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="section why-choose-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-heading-label">Why Choose Us</p>
              <h2>Why PlacementHub?</h2>
              <p>Discover what makes PlacementHub the best choice for your placement preparation.</p>
            </div>
            <div className="why-choose-grid">
              <div className="why-choose-card">
                <h3>Structured Learning</h3>
                <p>Follow a systematic approach to learning. Our curriculum is designed by industry experts to ensure you learn the right concepts in the right order.</p>
              </div>
              <div className="why-choose-card">
                <h3>Track Progress</h3>
                <p>Monitor your learning journey with detailed analytics. Identify weak areas and focus on improvement.</p>
              </div>
              <div className="why-choose-card">
                <h3>Practice Company-wise</h3>
                <p>Practice problems and questions specific to your target companies. Get insights into their hiring patterns.</p>
              </div>
              <div className="why-choose-card">
                <h3>Interview Preparation</h3>
                <p>Comprehensive resources for interview preparation. From behavioral to technical, we've got you covered.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="section testimonials-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-heading-label">Success Stories</p>
              <h2>What Our Students Say</h2>
              <p>Real feedback from students who achieved their placement dreams.</p>
            </div>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">AJ</div>
                  <div className="testimonial-info">
                    <h4>Aman Jain</h4>
                    <p className="branch">Computer Science</p>
                  </div>
                </div>
                <p className="testimonial-text">"PlacementHub transformed my preparation. The structured approach helped me master DSA and land my dream job at Google."</p>
                <div className="testimonial-rating">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">PS</div>
                  <div className="testimonial-info">
                    <h4>Priya Singh</h4>
                    <p className="branch">Information Technology</p>
                  </div>
                </div>
                <p className="testimonial-text">"The interview experiences section was incredibly helpful. Reading about real interviews gave me the confidence I needed."</p>
                <div className="testimonial-rating">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">RK</div>
                  <div className="testimonial-info">
                    <h4>Rajesh Kumar</h4>
                    <p className="branch">Electronics & Communication</p>
                  </div>
                </div>
                <p className="testimonial-text">"The aptitude practice section is phenomenal. I went from scoring 40% to 95% in my interviews. Highly recommended!"</p>
                <div className="testimonial-rating">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section faq-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-heading-label">Questions</p>
              <h2>Frequently Asked Questions</h2>
              <p>Find answers to common questions about PlacementHub.</p>
            </div>
            <div className="faq-container">
              <div className="accordion">
                {[
                  {
                    q: 'What is PlacementHub?',
                    a: 'PlacementHub is a comprehensive platform designed to help college students prepare for placements. It offers DSA coding problems, aptitude quizzes, interview experiences, and progress tracking—all in one place.'
                  },
                  {
                    q: 'Is PlacementHub free?',
                    a: 'Yes! PlacementHub offers a free tier with access to core features. We also offer premium plans for advanced features and personalized mentoring.'
                  },
                  {
                    q: 'Can I track my progress?',
                    a: 'Absolutely! Our progress dashboard provides detailed analytics about your learning journey. You can track problems solved, quizzes attempted, and overall preparation status.'
                  },
                  {
                    q: 'Are quizzes timed?',
                    a: 'Yes, our quizzes are timed to simulate real placement scenarios. This helps you practice time management and builds your confidence for actual interviews.'
                  },
                  {
                    q: 'Can I upload my resume?',
                    a: 'Yes! You can upload your resume and get feedback from our community. Share it for review or use our templates to create a professional resume.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className={`accordion-item ${openFaq === idx ? 'open' : ''}`}>
                    <div className="accordion-header" onClick={() => toggleFaq(idx)}>
                      <h4>{item.q}</h4>
                      <span className="accordion-toggle">{openFaq === idx ? '−' : '+'}</span>
                    </div>
                    {openFaq === idx && (
                      <div className="accordion-content" style={{ display: 'block' }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="section-heading">
              <p className="section-heading-label">Get In Touch</p>
              <h2>Contact Us</h2>
              <p>Have questions? We'd love to hear from you. Send us a message and we'll get back to you as soon as possible.</p>
            </div>
            <div className="contact-container">
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-input" placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-input" placeholder="Your email" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input type="text" className="form-input" placeholder="Subject" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" placeholder="Your message" required></textarea>
                </div>
                <button type="submit" className="contact-submit">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
