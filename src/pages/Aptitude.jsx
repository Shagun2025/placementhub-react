import React, { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TopicItem from '../components/TopicItem';
import QuestionItem from '../components/QuestionItem';
import {
  ReadingProgressBar,
  ScrollToTopFab,
  ToastBanner
} from '../components/PageEnhancements';
import { APTITUDE_SUBJECTS } from '../data/aptitudeData';
import '../styles/style.css';
import '../styles/aptitude.css';
import '../styles/pageEnhancements.css';

const STORAGE_KEY = 'placementhub_aptitude_v1';
const QOTD_STORAGE_KEY = 'placementhub_aptitude_qotd_v1';

const EMPTY_STATE = {
  doneIds: [],
  bookmarkedQuestions: [],
  bookmarkedFormulas: [],
  mistakeIds: []
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw);
    return {
      doneIds: Array.isArray(parsed.doneIds) ? parsed.doneIds : [],
      bookmarkedQuestions: Array.isArray(parsed.bookmarkedQuestions)
        ? parsed.bookmarkedQuestions
        : [],
      bookmarkedFormulas: Array.isArray(parsed.bookmarkedFormulas)
        ? parsed.bookmarkedFormulas
        : [],
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : []
    };
  } catch {
    return EMPTY_STATE;
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function getLocalDateKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadQotdState() {
  try {
    const raw = localStorage.getItem(QOTD_STORAGE_KEY);
    if (!raw) return { streak: 0, lastSolvedDate: null };
    const parsed = JSON.parse(raw);
    return {
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      lastSolvedDate: typeof parsed.lastSolvedDate === 'string' ? parsed.lastSolvedDate : null
    };
  } catch {
    return { streak: 0, lastSolvedDate: null };
  }
}

function saveQotdState(state) {
  try {
    localStorage.setItem(QOTD_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

function SubjectProgressRing({ done, total }) {
  const size = 26;
  const stroke = 3;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? done / total : 0;
  const offset = circumference * (1 - ratio);

  return (
    <span className="subject-ring-wrap" title={`${done} of ${total} done`}>
      <svg className="subject-ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="subject-ring-bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
        />
        <circle
          className="subject-ring-fill"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="subject-ring-count">
        {done}/{total}
      </span>
    </span>
  );
}

// Aptitude page component
export default function Aptitude() {
  const [activeTab, setActiveTab] = useState('quant');
  const [viewMode, setViewMode] = useState('study'); // 'study' | 'formulas' | 'flashcards'
  const [topicSearch, setTopicSearch] = useState('');
  const [openTopicIds, setOpenTopicIds] = useState(() =>
    APTITUDE_SUBJECTS.flatMap((s) => s.topics.filter((t) => t.defaultOpen).map((t) => t.id))
  );
  const [progress, setProgress] = useState(loadProgress);
  const [qotdState, setQotdState] = useState(loadQotdState);
  const [showMistakes, setShowMistakes] = useState(false);
  const [copiedFormulaId, setCopiedFormulaId] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Flashcard state
  const [flashIndex, setFlashIndex] = useState(0);
  const [flashFlipped, setFlashFlipped] = useState(false);
  const [flashOrder, setFlashOrder] = useState(null);

  const topicRefs = useRef({});
  const copyTimerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const touchStartRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2200);
  };

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveQotdState(qotdState);
  }, [qotdState]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Reset flashcard index when switching subject
  useEffect(() => {
    setFlashIndex(0);
    setFlashFlipped(false);
    setFlashOrder(null);
  }, [activeTab]);

  const toggleListItem = (key, id) => {
    const exists = progress[key].includes(id);
    setProgress((prev) => {
      const list = prev[key];
      const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
      return { ...prev, [key]: next };
    });
    if (key === 'doneIds') showToast(exists ? 'Marked as not done' : 'Question marked done');
    if (key === 'bookmarkedQuestions') {
      showToast(exists ? 'Removed from Saved' : 'Question saved');
    }
    if (key === 'bookmarkedFormulas') {
      showToast(exists ? 'Formula removed from Saved' : 'Formula saved');
    }
  };

  const handleAttempt = (questionId, isCorrect) => {
    setProgress((prev) => {
      if (isCorrect) {
        return {
          ...prev,
          doneIds: prev.doneIds.includes(questionId)
            ? prev.doneIds
            : [...prev.doneIds, questionId],
          mistakeIds: prev.mistakeIds.filter((id) => id !== questionId)
        };
      }
      return {
        ...prev,
        mistakeIds: prev.mistakeIds.includes(questionId)
          ? prev.mistakeIds
          : [...prev.mistakeIds, questionId]
      };
    });
  };

  const handleCopyFormula = async (formulaText, formulaId) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formulaText);
      }
      setCopiedFormulaId(formulaId);
      showToast('Formula copied to clipboard');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedFormulaId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const allQuestionsList = useMemo(() => {
    const list = [];
    APTITUDE_SUBJECTS.forEach((subject) => {
      subject.topics.forEach((topic) => {
        topic.questions.forEach((q) => {
          list.push({ ...q, topicTitle: topic.title, subjectLabel: subject.label });
        });
      });
    });
    return list;
  }, []);

  const allQuestionsMap = useMemo(() => {
    const map = {};
    allQuestionsList.forEach((q) => {
      map[q.id] = q;
    });
    return map;
  }, [allQuestionsList]);

  const allFormulasMap = useMemo(() => {
    const map = {};
    APTITUDE_SUBJECTS.forEach((subject) => {
      subject.topics.forEach((topic) => {
        topic.formulas.forEach((formula, idx) => {
          const formulaId = `${topic.id}::${idx}`;
          map[formulaId] = {
            id: formulaId,
            formula,
            topicTitle: topic.title,
            subjectLabel: subject.label
          };
        });
      });
    });
    return map;
  }, []);

  // Deterministic Question of the Day based on local date
  const todayKey = getLocalDateKey(0);
  const yesterdayKey = getLocalDateKey(-1);
  const qotdQuestion = useMemo(() => {
    if (allQuestionsList.length === 0) return null;
    let hash = 0;
    for (let i = 0; i < todayKey.length; i += 1) {
      hash = (hash * 31 + todayKey.charCodeAt(i)) % 100000;
    }
    return allQuestionsList[hash % allQuestionsList.length];
  }, [allQuestionsList, todayKey]);

  const handleQotdAttempt = (questionId, isCorrect) => {
    handleAttempt(questionId, isCorrect);
    if (isCorrect) {
      setQotdState((prev) => {
        if (prev.lastSolvedDate === todayKey) return prev;
        const nextStreak = prev.lastSolvedDate === yesterdayKey ? prev.streak + 1 : 1;
        return { streak: nextStreak, lastSolvedDate: todayKey };
      });
    }
  };

  const activeSubject = APTITUDE_SUBJECTS.find((s) => s.id === activeTab) || null;

  const filteredTopics = useMemo(() => {
    if (!activeSubject) return [];
    const q = topicSearch.trim().toLowerCase();
    if (!q) return activeSubject.topics;
    return activeSubject.topics.filter((topic) => {
      if (topic.title.toLowerCase().includes(q)) return true;
      if (topic.notes.some((n) => n.toLowerCase().includes(q))) return true;
      if (topic.formulas.some((f) => f.toLowerCase().includes(q))) return true;
      if (topic.questions.some((item) => item.question.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [activeSubject, topicSearch]);

  const handleToggleTopic = (topicId, isOpen) => {
    setOpenTopicIds((prev) => {
      if (isOpen) return prev.includes(topicId) ? prev : [...prev, topicId];
      return prev.filter((id) => id !== topicId);
    });
  };

  const handleExpandAll = () => {
    if (!activeSubject) return;
    const ids = filteredTopics.map((t) => t.id);
    setOpenTopicIds((prev) => Array.from(new Set([...prev, ...ids])));
  };

  const handleCollapseAll = () => {
    if (!activeSubject) return;
    const ids = new Set(activeSubject.topics.map((t) => t.id));
    setOpenTopicIds((prev) => prev.filter((id) => !ids.has(id)));
  };

  const handleJumpToTopic = (topicId) => {
    setOpenTopicIds((prev) => (prev.includes(topicId) ? prev : [...prev, topicId]));
    requestAnimationFrame(() => {
      topicRefs.current[topicId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  // Flashcards for active subject
  const subjectFlashcards = useMemo(() => {
    if (!activeSubject) return [];
    const base = activeSubject.topics.flatMap((topic) =>
      topic.questions.map((q) => ({ ...q, topicTitle: topic.title }))
    );
    if (!flashOrder || flashOrder.length !== base.length) return base;
    return flashOrder.map((idx) => base[idx]).filter(Boolean);
  }, [activeSubject, flashOrder]);

  const handleShuffleFlashcards = () => {
    if (!activeSubject) return;
    const len = subjectFlashcards.length;
    const indices = Array.from({ length: len }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setFlashOrder(indices);
    setFlashIndex(0);
    setFlashFlipped(false);
  };

  const mistakeQuestions = progress.mistakeIds
    .map((id) => allQuestionsMap[id])
    .filter(Boolean);

  const savedQuestions = progress.bookmarkedQuestions
    .map((id) => allQuestionsMap[id])
    .filter(Boolean);

  const savedFormulas = progress.bookmarkedFormulas
    .map((id) => allFormulasMap[id])
    .filter(Boolean);

  const totalSaved = savedQuestions.length + savedFormulas.length;
  const activeFlashcard = subjectFlashcards[flashIndex] || null;

  const tabOrder = [...APTITUDE_SUBJECTS.map((s) => s.id), 'saved'];

  const handlePanelTouchStart = (e) => {
    const t = e.touches?.[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handlePanelTouchEnd = (e) => {
    const start = touchStartRef.current;
    const t = e.changedTouches?.[0];
    touchStartRef.current = null;
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const idx = tabOrder.indexOf(activeTab);
    if (dx < 0 && idx < tabOrder.length - 1) setActiveTab(tabOrder[idx + 1]);
    if (dx > 0 && idx > 0) setActiveTab(tabOrder[idx - 1]);
  };

  return (
    <div className="aptitude-page-root">
      <ReadingProgressBar />
      <Navbar />
      <main>
        <section className="page-banner">
          <div className="container">
            <p className="page-banner-label">Aptitude Preparation</p>
            <h1>Master the Round That Filters Everyone First</h1>
            <p className="page-banner-text">
              Quick notes, ready-to-use formulas, and practice questions across the three areas
              almost every placement test covers.
            </p>
            <div className="banner-stats">
              <div className="banner-stat">
                <span className="banner-stat-number">3</span>
                <span className="banner-stat-title">Subjects</span>
              </div>
              <div className="banner-stat">
                <span className="banner-stat-number">26</span>
                <span className="banner-stat-title">Topics</span>
              </div>
              <div className="banner-stat">
                <span className="banner-stat-number">52</span>
                <span className="banner-stat-title">Practice Questions</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section aptitude-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-heading-label">Pick A Subject</p>
              <h2>Notes, Formulas &amp; Practice — In One Place</h2>
              <p>Switch between subjects, open a topic, and try the questions before checking the answer.</p>
            </div>

            {qotdQuestion && (
              <div className="qotd-card">
                <div className="qotd-header">
                  <div className="qotd-title-group">
                    <span className="qotd-badge">
                      <i className="fas fa-bolt"></i> Question of the Day
                    </span>
                    <span className="qotd-topic">
                      {qotdQuestion.subjectLabel} · {qotdQuestion.topicTitle}
                    </span>
                  </div>
                  <span className="qotd-streak" title="Consecutive days solved">
                    <i className="fas fa-fire"></i> Streak: {qotdState.streak}{' '}
                    {qotdState.streak === 1 ? 'day' : 'days'}
                    {qotdState.lastSolvedDate === todayKey && (
                      <span className="qotd-done-tag">Solved today</span>
                    )}
                  </span>
                </div>
                <ol className="question-list qotd-question-list">
                  <QuestionItem
                    question={qotdQuestion}
                    isDone={progress.doneIds.includes(qotdQuestion.id)}
                    isBookmarked={progress.bookmarkedQuestions.includes(qotdQuestion.id)}
                    isMistake={progress.mistakeIds.includes(qotdQuestion.id)}
                    onToggleDone={(id) => toggleListItem('doneIds', id)}
                    onToggleBookmark={(id) => toggleListItem('bookmarkedQuestions', id)}
                    onAttempt={handleQotdAttempt}
                  />
                </ol>
              </div>
            )}

            {mistakeQuestions.length > 0 && (
              <div className="mistakes-panel">
                <div className="mistakes-panel-head">
                  <button
                    type="button"
                    className="mistakes-toggle-btn"
                    onClick={() => setShowMistakes((s) => !s)}
                  >
                    <i className="fas fa-rotate-left"></i>
                    <span>Retry my mistakes ({mistakeQuestions.length})</span>
                    <i className={`fas fa-chevron-${showMistakes ? 'up' : 'down'}`}></i>
                  </button>
                  <button
                    type="button"
                    className="mistakes-clear-btn"
                    onClick={() => setProgress((prev) => ({ ...prev, mistakeIds: [] }))}
                  >
                    Clear list
                  </button>
                </div>

                {showMistakes && (
                  <ol className="question-list mistakes-list">
                    {mistakeQuestions.map((q) => (
                      <QuestionItem
                        key={q.id}
                        question={q}
                        prefixLabel={`[${q.topicTitle}]`}
                        isDone={progress.doneIds.includes(q.id)}
                        isBookmarked={progress.bookmarkedQuestions.includes(q.id)}
                        isMistake
                        onToggleDone={(id) => toggleListItem('doneIds', id)}
                        onToggleBookmark={(id) => toggleListItem('bookmarkedQuestions', id)}
                        onAttempt={handleAttempt}
                      />
                    ))}
                  </ol>
                )}
              </div>
            )}

            <div className="subject-tabs-sticky">
              <div className="subject-tabs" role="tablist" aria-label="Aptitude subjects">
                {APTITUDE_SUBJECTS.map((subject) => {
                  const subjectQuestionIds = subject.topics.flatMap((t) =>
                    t.questions.map((q) => q.id)
                  );
                  const doneCount = subjectQuestionIds.filter((id) =>
                    progress.doneIds.includes(id)
                  ).length;

                  return (
                    <button
                      key={subject.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === subject.id}
                      className={`subject-tab${activeTab === subject.id ? ' active' : ''}`}
                      onClick={() => setActiveTab(subject.id)}
                    >
                      <i className={subject.icon}></i>
                      <span>{subject.label}</span>
                      <SubjectProgressRing done={doneCount} total={subjectQuestionIds.length} />
                    </button>
                  );
                })}

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'saved'}
                  className={`subject-tab${activeTab === 'saved' ? ' active' : ''}`}
                  onClick={() => setActiveTab('saved')}
                >
                  <i className="fas fa-bookmark"></i>
                  <span>Saved ({totalSaved})</span>
                </button>
              </div>
            </div>

            <div
              className="subject-panels"
              onTouchStart={handlePanelTouchStart}
              onTouchEnd={handlePanelTouchEnd}
            >
              {activeSubject && (
                <div className="subject-panel active" id={`panel-${activeSubject.id}`}>
                  <p className="subject-panel-intro">{activeSubject.intro}</p>

                  <div className="aptitude-toolbar">
                    <div className="view-mode-pills" role="group" aria-label="View mode">
                      <button
                        type="button"
                        className={`view-mode-btn${viewMode === 'study' ? ' active' : ''}`}
                        onClick={() => setViewMode('study')}
                      >
                        <i className="fas fa-book-open"></i> Study
                      </button>
                      <button
                        type="button"
                        className={`view-mode-btn${viewMode === 'formulas' ? ' active' : ''}`}
                        onClick={() => setViewMode('formulas')}
                      >
                        <i className="fas fa-square-root-variable"></i> Formula Sheet
                      </button>
                      <button
                        type="button"
                        className={`view-mode-btn${viewMode === 'flashcards' ? ' active' : ''}`}
                        onClick={() => setViewMode('flashcards')}
                      >
                        <i className="fas fa-layer-group"></i> Flashcards
                      </button>
                    </div>

                    {viewMode === 'study' && (
                      <div className="toolbar-right">
                        <div className="topic-search-wrap">
                          <i className="fas fa-magnifying-glass"></i>
                          <input
                            type="text"
                            className="topic-search-input"
                            placeholder="Search topics, formulas..."
                            value={topicSearch}
                            onChange={(e) => setTopicSearch(e.target.value)}
                          />
                          {topicSearch && (
                            <button
                              type="button"
                              className="topic-search-clear"
                              aria-label="Clear search"
                              onClick={() => setTopicSearch('')}
                            >
                              ×
                            </button>
                          )}
                        </div>
                        <div className="expand-collapse-group">
                          <button type="button" className="toolbar-btn" onClick={handleExpandAll}>
                            Expand all
                          </button>
                          <button type="button" className="toolbar-btn" onClick={handleCollapseAll}>
                            Collapse all
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {viewMode === 'study' && (
                    <>
                      {filteredTopics.length > 0 && (
                        <div className="topic-jump-list" aria-label="Jump to topic">
                          {filteredTopics.map((topic) => (
                            <button
                              key={topic.id}
                              type="button"
                              className="topic-jump-pill"
                              onClick={() => handleJumpToTopic(topic.id)}
                            >
                              {topic.number}. {topic.title}
                            </button>
                          ))}
                        </div>
                      )}

                      {filteredTopics.length === 0 ? (
                        <div className="saved-empty-state">
                          <i className="fas fa-magnifying-glass"></i>
                          <p>No topics match &ldquo;{topicSearch}&rdquo;.</p>
                        </div>
                      ) : (
                        <div className="topic-accordion">
                          {filteredTopics.map((topic) => (
                            <TopicItem
                              key={topic.id}
                              topic={topic}
                              formulaHeading={activeSubject.formulaHeading}
                              isOpen={openTopicIds.includes(topic.id)}
                              onToggle={handleToggleTopic}
                              topicRef={(el) => {
                                topicRefs.current[topic.id] = el;
                              }}
                              doneIds={progress.doneIds}
                              bookmarkedQuestions={progress.bookmarkedQuestions}
                              bookmarkedFormulas={progress.bookmarkedFormulas}
                              mistakeIds={progress.mistakeIds}
                              copiedFormulaId={copiedFormulaId}
                              onToggleDone={(id) => toggleListItem('doneIds', id)}
                              onToggleQuestionBookmark={(id) =>
                                toggleListItem('bookmarkedQuestions', id)
                              }
                              onToggleFormulaBookmark={(id) =>
                                toggleListItem('bookmarkedFormulas', id)
                              }
                              onCopyFormula={handleCopyFormula}
                              onAttempt={handleAttempt}
                            />
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {viewMode === 'formulas' && (
                    <div className="formula-sheet-grid">
                      {activeSubject.topics.map((topic) => (
                        <div key={topic.id} className="formula-sheet-card">
                          <h3 className="formula-sheet-title">
                            <span className="topic-number">{topic.number}</span>
                            <span>{topic.title}</span>
                          </h3>
                          <div className="formula-box">
                            {topic.formulas.map((formula, idx) => {
                              const formulaId = `${topic.id}::${idx}`;
                              const isSaved = progress.bookmarkedFormulas.includes(formulaId);
                              const isCopied = copiedFormulaId === formulaId;
                              return (
                                <div key={idx} className="formula-row">
                                  <code>{formula}</code>
                                  <div className="formula-actions">
                                    <button
                                      type="button"
                                      className={`formula-bookmark-btn${isCopied ? ' active-copy' : ''}`}
                                      title="Copy formula"
                                      onClick={() => handleCopyFormula(formula, formulaId)}
                                    >
                                      <i className={isCopied ? 'fas fa-check' : 'far fa-copy'}></i>
                                      {isCopied && <span className="copy-label">Copied</span>}
                                    </button>
                                    <button
                                      type="button"
                                      className={`formula-bookmark-btn${isSaved ? ' active' : ''}`}
                                      title={isSaved ? 'Remove formula bookmark' : 'Bookmark formula'}
                                      onClick={() => toggleListItem('bookmarkedFormulas', formulaId)}
                                    >
                                      <i className={isSaved ? 'fas fa-bookmark' : 'far fa-bookmark'}></i>
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {viewMode === 'flashcards' && activeFlashcard && (
                    <div className="flashcard-stage">
                      <div className="flashcard-meta">
                        <span>
                          Card {flashIndex + 1} of {subjectFlashcards.length} ·{' '}
                          <strong>{activeFlashcard.topicTitle}</strong>
                        </span>
                        <button
                          type="button"
                          className="toolbar-btn"
                          onClick={handleShuffleFlashcards}
                        >
                          <i className="fas fa-shuffle"></i> Shuffle
                        </button>
                      </div>

                      <button
                        type="button"
                        className={`flashcard-card${flashFlipped ? ' is-flipped' : ''}`}
                        onClick={() => setFlashFlipped((f) => !f)}
                      >
                        <span className="flashcard-side-label">
                          {flashFlipped ? 'Answer' : 'Question (click to flip)'}
                        </span>
                        <span className="flashcard-content">
                          {flashFlipped ? activeFlashcard.answer : activeFlashcard.question}
                        </span>
                      </button>

                      <div className="flashcard-nav">
                        <button
                          type="button"
                          className="toolbar-btn"
                          onClick={() => {
                            setFlashIndex((i) =>
                              i === 0 ? subjectFlashcards.length - 1 : i - 1
                            );
                            setFlashFlipped(false);
                          }}
                        >
                          <i className="fas fa-arrow-left"></i> Previous
                        </button>
                        <button
                          type="button"
                          className="toolbar-btn primary-btn"
                          onClick={() => setFlashFlipped((f) => !f)}
                        >
                          {flashFlipped ? 'Show Question' : 'Flip Card'}
                        </button>
                        <button
                          type="button"
                          className="toolbar-btn"
                          onClick={() => {
                            setFlashIndex((i) => (i + 1) % subjectFlashcards.length);
                            setFlashFlipped(false);
                          }}
                        >
                          Next <i className="fas fa-arrow-right"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div
                className={`subject-panel${activeTab === 'saved' ? ' active' : ''}`}
                id="panel-saved"
              >
                <p className="subject-panel-intro">
                  Your bookmarked questions and formulas are saved in this browser for quick revision.
                </p>

                {totalSaved === 0 ? (
                  <div className="saved-empty-state">
                    <i className="far fa-bookmark"></i>
                    <p>No saved questions or formulas yet. Click the bookmark icon on any item to save it here.</p>
                  </div>
                ) : (
                  <div className="saved-sections">
                    {savedQuestions.length > 0 && (
                      <div className="saved-block">
                        <h3 className="topic-subhead">Bookmarked Questions ({savedQuestions.length})</h3>
                        <ol className="question-list">
                          {savedQuestions.map((q) => (
                            <QuestionItem
                              key={q.id}
                              question={q}
                              prefixLabel={`[${q.topicTitle}]`}
                              isDone={progress.doneIds.includes(q.id)}
                              isBookmarked
                              isMistake={progress.mistakeIds.includes(q.id)}
                              onToggleDone={(id) => toggleListItem('doneIds', id)}
                              onToggleBookmark={(id) => toggleListItem('bookmarkedQuestions', id)}
                              onAttempt={handleAttempt}
                            />
                          ))}
                        </ol>
                      </div>
                    )}

                    {savedFormulas.length > 0 && (
                      <div className="saved-block">
                        <h3 className="topic-subhead">Bookmarked Formulas &amp; Rules ({savedFormulas.length})</h3>
                        <div className="formula-box">
                          {savedFormulas.map((item) => {
                            const isCopied = copiedFormulaId === item.id;
                            return (
                              <div key={item.id} className="formula-row">
                                <div className="saved-formula-content">
                                  <span className="saved-formula-topic">{item.topicTitle}</span>
                                  <code>{item.formula}</code>
                                </div>
                                <div className="formula-actions">
                                  <button
                                    type="button"
                                    className={`formula-bookmark-btn${isCopied ? ' active-copy' : ''}`}
                                    title="Copy formula"
                                    onClick={() => handleCopyFormula(item.formula, item.id)}
                                  >
                                    <i className={isCopied ? 'fas fa-check' : 'far fa-copy'}></i>
                                    {isCopied && <span className="copy-label">Copied</span>}
                                  </button>
                                  <button
                                    type="button"
                                    className="formula-bookmark-btn active"
                                    title="Remove formula bookmark"
                                    onClick={() => toggleListItem('bookmarkedFormulas', item.id)}
                                  >
                                    <i className="fas fa-bookmark"></i>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTopFab />
      <ToastBanner message={toastMsg} />
    </div>
  );
}
