import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ExperienceCard from '../components/ExperienceCard';
import {
  ReadingProgressBar,
  ScrollToTopFab,
  ToastBanner
} from '../components/PageEnhancements';
import ExperienceStore, { writeAll } from '../utils/experienceStore';
import { EXPERIENCE_COMPANIES } from '../data/experienceData';
import '../styles/style.css';
import '../styles/experience.css';
import '../styles/pageEnhancements.css';

const CATEGORIES = ['All', 'Product', 'Service', 'Finance', 'Startup'];
const SAVED_STORAGE_KEY = 'placementhub_exp_saved_v1';
const HELPFUL_STORAGE_KEY = 'placementhub_exp_helpful_v1';

const COMPANY_CATEGORIES = {
  google: 'Product',
  microsoft: 'Product',
  amazon: 'Product',
  adobe: 'Product',
  oracle: 'Product',
  cisco: 'Product',
  atlassian: 'Product',
  linkedin: 'Product',
  infosys: 'Service',
  tcs: 'Service',
  accenture: 'Service',
  wipro: 'Service',
  capgemini: 'Service',
  cognizant: 'Service',
  'goldman-sachs': 'Finance',
  'american-express': 'Finance',
  'jp-morgan': 'Finance',
  paypal: 'Finance',
  flipkart: 'Startup',
  zomato: 'Startup',
  blinkit: 'Startup',
  meesho: 'Startup'
};

function loadIdList(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveIdList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Ignore storage errors
  }
}

function getExperienceFields(exp) {
  const rawMeta = exp.meta || '';
  const parts = rawMeta.split('·').map((p) => p.trim()).filter(Boolean);
  const branch = exp.branch || parts[0] || '';
  let batch = exp.batch ? String(exp.batch) : '';
  if (!batch) {
    const batchPart = parts.find((p) => /^Batch\s+\d{4}$/i.test(p));
    if (batchPart) batch = batchPart.replace(/^Batch\s+/i, '').trim();
  }
  const role = exp.role || (parts.length > 1 ? parts[parts.length - 1] : '');
  return { branch, batch, role };
}

function getTopTopics(experiences, limit = 4) {
  const counts = {};
  experiences.forEach((exp) => {
    (exp.topics || []).forEach((t) => {
      const key = t.trim();
      if (key) counts[key] = (counts[key] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([topic]) => topic);
}

function getRoundSummary(experiences) {
  const counts = experiences
    .map((e) => (Array.isArray(e.rounds) ? e.rounds.length : 0))
    .filter((n) => n > 0);
  if (counts.length === 0) return 'Not specified';
  const min = Math.min(...counts);
  const max = Math.max(...counts);
  return min === max ? `${min} rounds` : `${min}–${max} rounds`;
}

// Experience page component
export default function Experience() {
  const location = useLocation();
  const panelRefs = useRef({});
  const [userExperiences, setUserExperiences] = useState(() => ExperienceStore.getAll());
  const [selectedCompany, setSelectedCompany] = useState(() => {
    const submitted = new URLSearchParams(location.search).get('submitted');
    return submitted && ExperienceStore.COMPANIES[submitted] ? submitted : 'google';
  });

  const [viewTab, setViewTab] = useState('browse'); // 'browse' | 'saved'
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('All');
  const [batchFilter, setBatchFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'helpful'

  const [savedIds, setSavedIds] = useState(() => loadIdList(SAVED_STORAGE_KEY));
  const [helpfulIds, setHelpfulIds] = useState(() => loadIdList(HELPFUL_STORAGE_KEY));

  const [showCompare, setShowCompare] = useState(false);
  const [compareA, setCompareA] = useState('google');
  const [compareB, setCompareB] = useState('microsoft');

  const [modalData, setModalData] = useState(null); // { experience, companyName }
  const [editingExp, setEditingExp] = useState(null); // form state when editing own submission
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);
  const touchStartRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const submittedCompanyId = new URLSearchParams(location.search).get('submitted');
  const submittedCompany = submittedCompanyId
    ? ExperienceStore.COMPANIES[submittedCompanyId]
    : null;

  useEffect(() => {
    setUserExperiences(ExperienceStore.getAll());
    if (submittedCompanyId && ExperienceStore.COMPANIES[submittedCompanyId]) {
      setSelectedCompany(submittedCompanyId);
      setViewTab('browse');
    }
  }, [location.search, submittedCompanyId]);

  useEffect(() => {
    saveIdList(SAVED_STORAGE_KEY, savedIds);
  }, [savedIds]);

  useEffect(() => {
    saveIdList(HELPFUL_STORAGE_KEY, helpfulIds);
  }, [helpfulIds]);

  useEffect(() => {
    if (!modalData && !editingExp) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalData(null);
        setEditingExp(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalData, editingExp]);

  const toggleSaved = (expId) => {
    const exists = savedIds.includes(expId);
    setSavedIds((prev) =>
      prev.includes(expId) ? prev.filter((id) => id !== expId) : [...prev, expId]
    );
    showToast(exists ? 'Removed from Saved' : 'Experience saved');
  };

  const toggleHelpful = (expId) => {
    const exists = helpfulIds.includes(expId);
    setHelpfulIds((prev) =>
      prev.includes(expId) ? prev.filter((id) => id !== expId) : [...prev, expId]
    );
    showToast(exists ? 'Helpful vote removed' : 'Marked as helpful');
  };

  // Combine static and user experiences per company
  const companiesWithAll = useMemo(() => {
    return EXPERIENCE_COMPANIES.map((company) => {
      const companyUser = userExperiences
        .filter((e) => e.company === company.id)
        .slice()
        .reverse()
        .map((e) => ({ ...e, _isUserSubmitted: true }));
      const combined = [...companyUser, ...company.experiences];
      return {
        ...company,
        category: COMPANY_CATEGORIES[company.id] || 'Product',
        topTopics: getTopTopics(combined, 4),
        allExperiences: combined
      };
    });
  }, [userExperiences]);

  // Dynamic banner stats from actual data
  const bannerStats = useMemo(() => {
    const allExp = companiesWithAll.flatMap((c) => c.allExperiences);
    return {
      totalExperiences: allExp.length,
      totalCompanies: companiesWithAll.length,
      totalVideos: allExp.filter((e) => Boolean(e.videoUrl)).length
    };
  }, [companiesWithAll]);

  // Unique branches & batches present in data
  const { branchOptions, batchOptions } = useMemo(() => {
    const branches = new Set();
    const batches = new Set();
    companiesWithAll.forEach((c) => {
      c.allExperiences.forEach((exp) => {
        const { branch, batch } = getExperienceFields(exp);
        if (branch) branches.add(branch);
        if (batch) batches.add(batch);
      });
    });
    return {
      branchOptions: Array.from(branches).sort(),
      batchOptions: Array.from(batches).sort((a, b) => b.localeCompare(a))
    };
  }, [companiesWithAll]);

  // Filter & sort companies and their experiences
  const filteredCompanies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return companiesWithAll
      .filter((c) => activeCategory === 'All' || c.category === activeCategory)
      .map((c) => {
        const companyMatches = q ? c.name.toLowerCase().includes(q) : true;
        const matching = c.allExperiences.filter((exp) => {
          const { branch, batch, role } = getExperienceFields(exp);
          if (branchFilter !== 'All' && branch !== branchFilter) return false;
          if (batchFilter !== 'All' && batch !== batchFilter) return false;
          if (!q) return true;
          if (companyMatches) return true;
          if (role.toLowerCase().includes(q)) return true;
          if (exp.name?.toLowerCase().includes(q)) return true;
          if (exp.summary?.toLowerCase().includes(q)) return true;
          if (exp.topics?.some((t) => t.toLowerCase().includes(q))) return true;
          return false;
        });

        const sorted =
          sortBy === 'helpful'
            ? [...matching].sort((a, b) => {
                const aScore = helpfulIds.includes(a.id) ? 1 : 0;
                const bScore = helpfulIds.includes(b.id) ? 1 : 0;
                return bScore - aScore;
              })
            : matching;

        return {
          ...c,
          matchingExperiences: sorted
        };
      })
      .filter((c) => c.matchingExperiences.length > 0);
  }, [companiesWithAll, activeCategory, searchQuery, branchFilter, batchFilter, sortBy, helpfulIds]);

  // Saved experiences list for the Saved tab
  const savedExperiences = useMemo(() => {
    const list = [];
    companiesWithAll.forEach((company) => {
      company.allExperiences.forEach((exp) => {
        if (savedIds.includes(exp.id)) {
          list.push({ ...exp, _companyName: company.name });
        }
      });
    });
    if (sortBy === 'helpful') {
      return [...list].sort((a, b) => {
        const aScore = helpfulIds.includes(a.id) ? 1 : 0;
        const bScore = helpfulIds.includes(b.id) ? 1 : 0;
        return bScore - aScore;
      });
    }
    return list;
  }, [companiesWithAll, savedIds, sortBy, helpfulIds]);

  // Keep selectedCompany valid when filters change
  useEffect(() => {
    if (
      filteredCompanies.length > 0 &&
      !filteredCompanies.some((c) => c.id === selectedCompany)
    ) {
      setSelectedCompany(filteredCompanies[0].id);
    }
  }, [filteredCompanies, selectedCompany]);

  const hasActiveFilters =
    activeCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    branchFilter !== 'All' ||
    batchFilter !== 'All';

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setBranchFilter('All');
    setBatchFilter('All');
  };

  const handleCompanyClick = (companyId) => {
    setSelectedCompany(companyId);
    const panel = panelRefs.current[companyId];
    if (panel) {
      requestAnimationFrame(() => panel.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  };

  const handleRemoveSubmission = (id) => {
    if (window.confirm('Remove this experience from your browser?')) {
      ExperienceStore.remove(id);
      setUserExperiences(ExperienceStore.getAll());
      showToast('Submission removed');
    }
  };

  const openEditModal = (exp) => {
    setEditingExp({
      id: exp.id,
      name: exp.name || '',
      branch: exp.branch || '',
      batch: exp.batch || '',
      role: exp.role || '',
      summary: exp.summary || '',
      topicsText: (exp.topics || []).join(', '),
      tip: exp.tip || ''
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingExp) return;
    const all = ExperienceStore.getAll();
    const updated = all.map((item) => {
      if (String(item.id) !== String(editingExp.id)) return item;
      const cleanName = editingExp.name.trim() || item.name;
      const initials = cleanName
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      return {
        ...item,
        name: cleanName,
        initials: initials || item.initials,
        branch: editingExp.branch.trim(),
        batch: editingExp.batch.trim(),
        role: editingExp.role.trim(),
        summary: editingExp.summary.trim(),
        topics: editingExp.topicsText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        tip: editingExp.tip.trim()
      };
    });
    writeAll(updated);
    setUserExperiences(ExperienceStore.getAll());
    setEditingExp(null);
    showToast('Submission updated');
  };

  const handlePanelTouchStart = (e) => {
    const t = e.touches?.[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handlePanelTouchEnd = (e) => {
    const start = touchStartRef.current;
    const t = e.changedTouches?.[0];
    touchStartRef.current = null;
    if (!start || !t || filteredCompanies.length <= 1) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const idx = filteredCompanies.findIndex((c) => c.id === selectedCompany);
    if (idx === -1) return;
    if (dx < 0 && idx < filteredCompanies.length - 1) {
      setSelectedCompany(filteredCompanies[idx + 1].id);
    }
    if (dx > 0 && idx > 0) {
      setSelectedCompany(filteredCompanies[idx - 1].id);
    }
  };

  const compareCompanyA = companiesWithAll.find((c) => c.id === compareA);
  const compareCompanyB = companiesWithAll.find((c) => c.id === compareB);

  return (
    <div className="experience-page-root">
      <ReadingProgressBar />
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
                <span className="banner-stat-number">{bannerStats.totalExperiences}</span>
                <span className="banner-stat-title">Experiences Shared</span>
              </div>
              <div className="banner-stat">
                <span className="banner-stat-number">{bannerStats.totalCompanies}</span>
                <span className="banner-stat-title">Top Companies</span>
              </div>
              <div className="banner-stat">
                <span className="banner-stat-number">{bannerStats.totalVideos}</span>
                <span className="banner-stat-title">Video Walkthroughs</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience-section">
          <div className="container">
            <p className="submission-alert" id="submission-alert" hidden={!submittedCompany}>
              {submittedCompany && (
                <>
                  <i className="fas fa-circle-check"></i>
                  <span>
                    <strong>Thanks for sharing!</strong> Your {submittedCompany.name} experience is
                    now live at the top of the panel below.
                  </span>
                </>
              )}
            </p>

            <div className="section-heading">
              <p className="section-heading-label">Browse By Company</p>
              <h2>Pick a Company to Read Its Experiences</h2>
              <p>Select any company logo below to instantly open the interview experiences shared for it.</p>
            </div>

            <div className="exp-view-bar">
              <div className="exp-view-tabs" role="tablist" aria-label="Experience views">
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewTab === 'browse'}
                  className={`exp-view-tab${viewTab === 'browse' ? ' active' : ''}`}
                  onClick={() => setViewTab('browse')}
                >
                  <i className="fas fa-building"></i> All Companies
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewTab === 'saved'}
                  className={`exp-view-tab${viewTab === 'saved' ? ' active' : ''}`}
                  onClick={() => setViewTab('saved')}
                >
                  <i className="fas fa-bookmark"></i> Saved ({savedExperiences.length})
                </button>
              </div>

              <div className="exp-view-actions">
                <button
                  type="button"
                  className={`exp-compare-toggle${showCompare ? ' active' : ''}`}
                  onClick={() => setShowCompare((s) => !s)}
                >
                  <i className="fas fa-scale-balanced"></i> Compare Companies
                </button>
                <Link to="/share-experience" className="exp-share-btn exp-share-top-btn">
                  <i className="fas fa-pen-to-square"></i> Share Experience
                </Link>
              </div>
            </div>

            {showCompare && (
              <div className="exp-compare-panel">
                <div className="exp-compare-selectors">
                  <select
                    className="exp-select"
                    aria-label="First company to compare"
                    value={compareA}
                    onChange={(e) => setCompareA(e.target.value)}
                  >
                    {companiesWithAll.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <span className="exp-compare-vs">vs</span>
                  <select
                    className="exp-select"
                    aria-label="Second company to compare"
                    value={compareB}
                    onChange={(e) => setCompareB(e.target.value)}
                  >
                    {companiesWithAll.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {compareCompanyA && compareCompanyB && (
                  <div className="exp-compare-grid">
                    {[compareCompanyA, compareCompanyB].map((comp) => (
                      <div key={comp.id} className="exp-compare-card">
                        <div className="exp-compare-head">
                          <span className="company-logo-plate exp-compare-logo">
                            <img src={comp.logo} alt={comp.logoAlt} />
                          </span>
                          <div>
                            <h4>{comp.name}</h4>
                            <span className="exp-compare-cat">{comp.category}</span>
                          </div>
                        </div>
                        <ul className="exp-compare-stats">
                          <li>
                            <span>Experiences:</span>
                            <strong>{comp.allExperiences.length}</strong>
                          </li>
                          <li>
                            <span>Video walkthroughs:</span>
                            <strong>
                              {comp.allExperiences.filter((e) => Boolean(e.videoUrl)).length}
                            </strong>
                          </li>
                          <li>
                            <span>Typical rounds:</span>
                            <strong>{getRoundSummary(comp.allExperiences)}</strong>
                          </li>
                        </ul>
                        <div className="exp-compare-topics">
                          <span className="exp-compare-topics-label">Most asked topics:</span>
                          <ul className="tag-list">
                            {comp.topTopics.map((t, i) => (
                              <li key={i} className="tag">
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {viewTab === 'saved' ? (
              savedExperiences.length === 0 ? (
                <div className="exp-empty-state">
                  <i className="far fa-bookmark"></i>
                  <h3>No saved experiences yet</h3>
                  <p>Click the bookmark icon on any experience card to save it here for quick revision.</p>
                </div>
              ) : (
                <div className="experience-list">
                  {savedExperiences.map((exp) => (
                    <ExperienceCard
                      key={exp.id}
                      experience={exp}
                      companyName={exp._companyName}
                      isUserSubmitted={Boolean(exp._isUserSubmitted)}
                      isSaved
                      isHelpful={helpfulIds.includes(exp.id)}
                      helpfulCount={helpfulIds.includes(exp.id) ? 1 : 0}
                      onToggleSave={toggleSaved}
                      onToggleHelpful={toggleHelpful}
                      onEdit={openEditModal}
                      onRemove={handleRemoveSubmission}
                      onReadMore={(experience, compName) =>
                        setModalData({ experience, companyName: compName })
                      }
                    />
                  ))}
                </div>
              )
            ) : (
              <>
                <div className="exp-controls">
                  <div className="exp-filter-row">
                    <div className="exp-search-wrap">
                      <i className="fas fa-magnifying-glass"></i>
                      <input
                        type="text"
                        className="exp-search-input"
                        placeholder="Search by company, role, or topic..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          className="exp-search-clear"
                          aria-label="Clear search"
                          onClick={() => setSearchQuery('')}
                        >
                          ×
                        </button>
                      )}
                    </div>

                    <select
                      className="exp-select"
                      aria-label="Filter by branch"
                      value={branchFilter}
                      onChange={(e) => setBranchFilter(e.target.value)}
                    >
                      <option value="All">All Branches</option>
                      {branchOptions.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>

                    <select
                      className="exp-select"
                      aria-label="Filter by batch"
                      value={batchFilter}
                      onChange={(e) => setBatchFilter(e.target.value)}
                    >
                      <option value="All">All Batches</option>
                      {batchOptions.map((b) => (
                        <option key={b} value={b}>
                          Batch {b}
                        </option>
                      ))}
                    </select>

                    <select
                      className="exp-select"
                      aria-label="Sort experiences"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="newest">Sort: Newest</option>
                      <option value="helpful">Sort: Most Helpful</option>
                    </select>

                    {hasActiveFilters && (
                      <button type="button" className="exp-reset-btn" onClick={handleResetFilters}>
                        Reset
                      </button>
                    )}
                  </div>

                  <div className="exp-category-chips" role="group" aria-label="Company categories">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        className={`exp-chip${activeCategory === cat ? ' active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredCompanies.length === 0 ? (
                  <div className="exp-empty-state">
                    <i className="fas fa-folder-open"></i>
                    <h3>No matching experiences found</h3>
                    <p>
                      Try clearing your search or filters, or be the first to share an interview
                      experience for this criteria.
                    </p>
                    <div className="exp-empty-actions">
                      {hasActiveFilters && (
                        <button type="button" className="exp-reset-btn" onClick={handleResetFilters}>
                          Reset filters
                        </button>
                      )}
                      <Link to="/share-experience" className="exp-share-btn">
                        <i className="fas fa-pen-to-square"></i> Share yours
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="experience-explorer">
                    {filteredCompanies.map((company) => (
                      <input
                        key={company.id}
                        className="company-input"
                        type="radio"
                        name="company"
                        id={`c-${company.id}`}
                        checked={selectedCompany === company.id}
                        onChange={() => setSelectedCompany(company.id)}
                      />
                    ))}

                    <ul className="company-grid">
                      {filteredCompanies.map((company) => {
                        const count = company.matchingExperiences.length;
                        return (
                          <li key={company.id}>
                            <label
                              className="company-card"
                              htmlFor={`c-${company.id}`}
                              onClick={() => handleCompanyClick(company.id)}
                            >
                              <span className="company-logo-plate">
                                <img src={company.logo} alt={company.logoAlt} />
                              </span>
                              <span className="company-name">{company.name}</span>
                              <span className="company-count">
                                {count} {count === 1 ? 'experience' : 'experiences'}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>

                    <div
                      className="company-panels"
                      onTouchStart={handlePanelTouchStart}
                      onTouchEnd={handlePanelTouchEnd}
                    >
                      {filteredCompanies.map((company) => (
                        <article
                          key={company.id}
                          className="company-panel"
                          id={`p-${company.id}`}
                          ref={(el) => {
                            panelRefs.current[company.id] = el;
                          }}
                        >
                          <header className="panel-header">
                            <span className="company-logo-plate panel-logo">
                              <img src={company.logo} alt={company.logoAlt} />
                            </span>
                            <div className="panel-heading">
                              <h3>{company.heading}</h3>
                              <p>{company.subtitle}</p>
                            </div>
                          </header>

                          {company.topTopics.length > 0 && (
                            <div className="most-asked-bar">
                              <span className="most-asked-label">Most asked topics:</span>
                              <ul className="tag-list">
                                {company.topTopics.map((topic, idx) => (
                                  <li key={idx} className="tag">
                                    {topic}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="experience-list">
                            {company.matchingExperiences.map((exp) => (
                              <ExperienceCard
                                key={exp.id}
                                experience={exp}
                                companyName={company.name}
                                isUserSubmitted={Boolean(exp._isUserSubmitted)}
                                isSaved={savedIds.includes(exp.id)}
                                isHelpful={helpfulIds.includes(exp.id)}
                                helpfulCount={helpfulIds.includes(exp.id) ? 1 : 0}
                                onToggleSave={toggleSaved}
                                onToggleHelpful={toggleHelpful}
                                onEdit={openEditModal}
                                onRemove={handleRemoveSubmission}
                                onReadMore={(experience, compName) =>
                                  setModalData({ experience, companyName: compName })
                                }
                              />
                            ))}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      {modalData && (
        <div
          className="exp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Full interview experience"
          onClick={() => setModalData(null)}
        >
          <div className="exp-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="exp-modal-close"
              aria-label="Close popup"
              onClick={() => setModalData(null)}
            >
              ×
            </button>

            <div className="exp-modal-company">{modalData.companyName}</div>
            <div className="experience-card-head">
              <span className="student-avatar">{modalData.experience.initials}</span>
              <div className="student-info">
                <h4>{modalData.experience.name}</h4>
                <p className="student-meta">
                  {modalData.experience.meta ||
                    [
                      modalData.experience.branch,
                      modalData.experience.batch && `Batch ${modalData.experience.batch}`,
                      modalData.experience.role
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                </p>
              </div>
            </div>

            <p className="exp-modal-summary">{modalData.experience.summary}</p>

            {modalData.experience.topics?.length > 0 && (
              <ul className="tag-list">
                {modalData.experience.topics.map((t, i) => (
                  <li key={i} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            {modalData.experience.rounds?.length > 0 && (
              <div className="exp-modal-rounds">
                <h5>Round-by-Round Timeline</h5>
                <ol className="round-list">
                  {modalData.experience.rounds.map((r, i) => (
                    <li key={i}>
                      <strong>{r.title}</strong>
                      <span>{r.detail}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {modalData.experience.tip && (
              <p className="experience-tip">
                <i className="fas fa-lightbulb"></i>
                <span>{modalData.experience.tip}</span>
              </p>
            )}

            {modalData.experience.videoUrl && (
              <a
                className="video-card"
                href={modalData.experience.videoUrl}
                target="_blank"
                rel="noopener"
              >
                <span className="video-thumb">
                  <img src="/images/youtube.svg" alt="YouTube" />
                </span>
                <span className="video-info">
                  <span className="video-title">{modalData.experience.videoTitle}</span>
                  <span className="video-channel">
                    <i className="fas fa-circle-play"></i> Watch on YouTube
                  </span>
                </span>
              </a>
            )}
          </div>
        </div>
      )}

      {editingExp && (
        <div
          className="exp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Edit your submission"
          onClick={() => setEditingExp(null)}
        >
          <form className="exp-modal exp-edit-form" onClick={(e) => e.stopPropagation()} onSubmit={handleSaveEdit}>
            <button
              type="button"
              className="exp-modal-close"
              aria-label="Close popup"
              onClick={() => setEditingExp(null)}
            >
              ×
            </button>
            <h3>Edit Your Submission</h3>

            <label className="exp-edit-field">
              <span>Your Name</span>
              <input
                type="text"
                required
                value={editingExp.name}
                onChange={(e) => setEditingExp((p) => ({ ...p, name: e.target.value }))}
              />
            </label>

            <div className="exp-edit-row">
              <label className="exp-edit-field">
                <span>Role</span>
                <input
                  type="text"
                  required
                  value={editingExp.role}
                  onChange={(e) => setEditingExp((p) => ({ ...p, role: e.target.value }))}
                />
              </label>
              <label className="exp-edit-field">
                <span>Branch</span>
                <input
                  type="text"
                  value={editingExp.branch}
                  onChange={(e) => setEditingExp((p) => ({ ...p, branch: e.target.value }))}
                />
              </label>
              <label className="exp-edit-field">
                <span>Batch</span>
                <input
                  type="text"
                  value={editingExp.batch}
                  onChange={(e) => setEditingExp((p) => ({ ...p, batch: e.target.value }))}
                />
              </label>
            </div>

            <label className="exp-edit-field">
              <span>Summary</span>
              <textarea
                rows={4}
                required
                value={editingExp.summary}
                onChange={(e) => setEditingExp((p) => ({ ...p, summary: e.target.value }))}
              />
            </label>

            <label className="exp-edit-field">
              <span>Topics (comma separated)</span>
              <input
                type="text"
                value={editingExp.topicsText}
                onChange={(e) => setEditingExp((p) => ({ ...p, topicsText: e.target.value }))}
              />
            </label>

            <label className="exp-edit-field">
              <span>Tip for juniors</span>
              <input
                type="text"
                value={editingExp.tip}
                onChange={(e) => setEditingExp((p) => ({ ...p, tip: e.target.value }))}
              />
            </label>

            <div className="exp-edit-actions">
              <button type="button" className="exp-reset-btn" onClick={() => setEditingExp(null)}>
                Cancel
              </button>
              <button type="submit" className="exp-share-btn">
                Save changes
              </button>
            </div>
          </form>
        </div>
      )}

      <Footer />
      <ScrollToTopFab />
      <ToastBanner message={toastMsg} />
    </div>
  );
}
