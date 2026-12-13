import React from 'react';
import { Link } from 'react-router-dom';
import QuestionItem from './QuestionItem';

export default function TopicItem({
  topic,
  formulaHeading = 'Formulas',
  isOpen = false,
  onToggle,
  topicRef,
  doneIds = [],
  bookmarkedQuestions = [],
  bookmarkedFormulas = [],
  mistakeIds = [],
  copiedFormulaId = null,
  onToggleDone,
  onToggleQuestionBookmark,
  onToggleFormulaBookmark,
  onCopyFormula,
  onAttempt
}) {
  const totalQuestions = topic.questions.length;
  const doneCount = topic.questions.filter((q) => doneIds.includes(q.id)).length;
  const pct = totalQuestions > 0 ? Math.round((doneCount / totalQuestions) * 100) : 0;

  return (
    <details
      ref={topicRef}
      className="topic-item"
      open={isOpen}
      onToggle={(e) => {
        if (onToggle && e.currentTarget.open !== isOpen) {
          onToggle(topic.id, e.currentTarget.open);
        }
      }}
    >
      <summary>
        <span className="topic-number">{topic.number}</span>
        <span className="topic-title-text">{topic.title}</span>
        <span className="topic-progress-wrap" aria-label={`${doneCount} of ${totalQuestions} done`}>
          <span className="topic-progress-label">
            {doneCount}/{totalQuestions}
          </span>
          <span className="topic-progress-bar">
            <span className="topic-progress-fill" style={{ width: `${pct}%` }}></span>
          </span>
        </span>
        <span className="topic-toggle">+</span>
      </summary>
      <div className="topic-body">
        <p className="topic-subhead">Notes</p>
        <ul className="topic-notes">
          {topic.notes.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>

        <p className="topic-subhead">{formulaHeading}</p>
        <div className="formula-box">
          {topic.formulas.map((formula, idx) => {
            const formulaId = `${topic.id}::${idx}`;
            const isSaved = bookmarkedFormulas.includes(formulaId);
            const isCopied = copiedFormulaId === formulaId;
            return (
              <div key={idx} className="formula-row">
                <code>{formula}</code>
                <div className="formula-actions">
                  <button
                    type="button"
                    className={`formula-bookmark-btn${isCopied ? ' active-copy' : ''}`}
                    title="Copy formula"
                    aria-label="Copy formula"
                    onClick={() => onCopyFormula?.(formula, formulaId)}
                  >
                    <i className={isCopied ? 'fas fa-check' : 'far fa-copy'}></i>
                    {isCopied && <span className="copy-label">Copied</span>}
                  </button>
                  <button
                    type="button"
                    className={`formula-bookmark-btn${isSaved ? ' active' : ''}`}
                    title={isSaved ? 'Remove formula bookmark' : 'Bookmark formula'}
                    aria-label={isSaved ? 'Remove formula bookmark' : 'Bookmark formula'}
                    onClick={() => onToggleFormulaBookmark?.(formulaId)}
                  >
                    <i className={isSaved ? 'fas fa-bookmark' : 'far fa-bookmark'}></i>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="topic-questions-head">
          <p className="topic-subhead">Practice Questions</p>
          <Link to="/quiz" className="practice-topic-link">
            <span>Practice this topic</span>
            <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
        <ol className="question-list">
          {topic.questions.map((q) => (
            <QuestionItem
              key={q.id}
              question={q}
              isDone={doneIds.includes(q.id)}
              isBookmarked={bookmarkedQuestions.includes(q.id)}
              isMistake={mistakeIds.includes(q.id)}
              onToggleDone={onToggleDone}
              onToggleBookmark={onToggleQuestionBookmark}
              onAttempt={onAttempt}
            />
          ))}
        </ol>
      </div>
    </details>
  );
}
