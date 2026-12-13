import React, { useEffect, useState } from 'react';

const DEFAULT_SECONDS = 75; // 60-90 second range
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuestionItem({
  question,
  isDone = false,
  isBookmarked = false,
  isMistake = false,
  onToggleDone,
  onToggleBookmark,
  onAttempt,
  prefixLabel
}) {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [showSolution, setShowSolution] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return undefined;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return undefined;
    }
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const handleSelectOption = (idx) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    setShowSolution(true);
    setTimerRunning(false);
    const isCorrect = idx === question.correctIndex;
    onAttempt?.(question.id, isCorrect);
  };

  const handleResetAttempt = () => {
    setSelectedIdx(null);
    setShowSolution(false);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(DEFAULT_SECONDS);
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const hasAnswered = selectedIdx !== null;
  const isCorrectAnswer = hasAnswered && selectedIdx === question.correctIndex;

  return (
    <li>
      <details className={`question-item${isDone ? ' is-done' : ''}`}>
        <summary>
          <span className="question-summary-text">
            {prefixLabel && <strong className="question-prefix">{prefixLabel} </strong>}
            {question.question}
          </span>
          <span className="question-summary-actions">
            {isMistake && <span className="question-mistake-pill">Mistake</span>}
            <button
              type="button"
              className={`q-action-btn${isDone ? ' active-done' : ''}`}
              title={isDone ? 'Mark as not done' : 'Mark as done'}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleDone?.(question.id);
              }}
            >
              <i className={isDone ? 'fas fa-circle-check' : 'far fa-circle-check'}></i>
              <span>{isDone ? 'Done' : 'Mark done'}</span>
            </button>
            <button
              type="button"
              className={`q-action-btn q-bookmark-btn${isBookmarked ? ' active-bookmark' : ''}`}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleBookmark?.(question.id);
              }}
            >
              <i className={isBookmarked ? 'fas fa-bookmark' : 'far fa-bookmark'}></i>
            </button>
          </span>
        </summary>

        <div className="question-body">
          <div className="question-timer-bar">
            <span className={`timer-display${secondsLeft === 0 ? ' timer-expired' : ''}`}>
              <i className="far fa-clock"></i>{' '}
              {secondsLeft === 0 ? "Time's up!" : formatTime(secondsLeft)}
            </span>
            <div className="timer-controls">
              <button
                type="button"
                className="timer-btn"
                onClick={() => setTimerRunning((r) => !r)}
                disabled={secondsLeft === 0}
              >
                {timerRunning ? 'Pause' : 'Start 75s'}
              </button>
              <button type="button" className="timer-btn" onClick={handleResetTimer}>
                Reset
              </button>
            </div>
          </div>

          <div className="options-grid">
            {question.options?.map((opt, idx) => {
              let stateClass = '';
              if (hasAnswered) {
                if (idx === question.correctIndex) stateClass = ' option-correct';
                else if (idx === selectedIdx) stateClass = ' option-wrong';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  className={`option-btn${stateClass}`}
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasAnswered}
                >
                  <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                  <span className="option-text">{opt}</span>
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div className={`attempt-feedback ${isCorrectAnswer ? 'feedback-correct' : 'feedback-wrong'}`}>
              <span>
                <i className={isCorrectAnswer ? 'fas fa-circle-check' : 'fas fa-circle-xmark'}></i>{' '}
                {isCorrectAnswer
                  ? 'Correct! Great job.'
                  : `Incorrect. Correct option is ${OPTION_LETTERS[question.correctIndex]}.`}
              </span>
              <button type="button" className="retry-inline-btn" onClick={handleResetAttempt}>
                Try again
              </button>
            </div>
          )}

          {!hasAnswered && (
            <div className="solution-toggle-row">
              <button
                type="button"
                className="solution-toggle-btn"
                onClick={() => setShowSolution((s) => !s)}
              >
                {showSolution ? 'Hide solution' : 'Show solution'}
              </button>
            </div>
          )}

          {showSolution && (
            <p className="answer">
              <strong>Answer:</strong> {question.answer}
            </p>
          )}
        </div>
      </details>
    </li>
  );
}
