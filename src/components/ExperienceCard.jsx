import React from 'react';
import { Link } from 'react-router-dom';

const SUMMARY_LIMIT = 165;

const DSA_KEYWORDS = [
  'array',
  'string',
  'linked list',
  'stack',
  'queue',
  'tree',
  'graph',
  'dynamic programming',
  'dp',
  'recursion',
  'backtracking',
  'binary search',
  'sorting',
  'searching',
  'hashing',
  'hash',
  'heap',
  'trie',
  'greedy',
  'sliding window',
  'two pointer',
  'dsa'
];

function isDsaTopic(topic) {
  const lower = String(topic || '').toLowerCase();
  return DSA_KEYWORDS.some((kw) => lower.includes(kw));
}

export default function ExperienceCard({
  experience,
  companyName,
  isUserSubmitted = false,
  isSaved = false,
  isHelpful = false,
  helpfulCount = 0,
  onToggleSave,
  onToggleHelpful,
  onEdit,
  onRemove,
  onReadMore
}) {
  const metaLine =
    experience.meta ||
    [experience.branch, experience.batch && `Batch ${experience.batch}`, experience.role]
      .filter(Boolean)
      .join(' · ');

  const summary = experience.summary || '';
  const isLongSummary = summary.length > SUMMARY_LIMIT;
  const shortSummary = isLongSummary
    ? `${summary.slice(0, SUMMARY_LIMIT).trimEnd()}…`
    : summary;

  return (
    <div
      className={isUserSubmitted ? 'experience-card user-submitted' : 'experience-card'}
      data-id={isUserSubmitted ? experience.id : undefined}
    >
      <div className="experience-card-head">
        <span className="student-avatar">{experience.initials}</span>
        <div className="student-info">
          <h4>{experience.name}</h4>
          <p className="student-meta">{metaLine}</p>
        </div>

        <div className="exp-card-actions">
          {experience.difficulty && (
            <span className="exp-meta-badge exp-diff-badge">{experience.difficulty}</span>
          )}
          {experience.result && (
            <span className="exp-meta-badge exp-result-badge">{experience.result}</span>
          )}
          {isUserSubmitted && <span className="submission-flag">Your submission</span>}
          {isUserSubmitted && (
            <button
              type="button"
              className="exp-icon-btn"
              title="Edit this submission"
              aria-label="Edit this submission"
              onClick={() => onEdit?.(experience)}
            >
              <i className="fas fa-pen"></i>
            </button>
          )}
          {isUserSubmitted && (
            <button
              type="button"
              className="remove-submission"
              title="Remove this submission"
              onClick={() => onRemove?.(experience.id)}
            >
              <i className="fas fa-trash-can"></i>
            </button>
          )}
          <button
            type="button"
            className={`exp-icon-btn${isSaved ? ' active-save' : ''}`}
            title={isSaved ? 'Remove from Saved' : 'Save experience'}
            aria-label={isSaved ? 'Remove from Saved' : 'Save experience'}
            onClick={() => onToggleSave?.(experience.id)}
          >
            <i className={isSaved ? 'fas fa-bookmark' : 'far fa-bookmark'}></i>
          </button>
        </div>
      </div>

      <p className="experience-summary">
        {shortSummary}{' '}
        {isLongSummary && (
          <button
            type="button"
            className="read-more-btn"
            onClick={() => onReadMore?.(experience, companyName)}
          >
            Read more
          </button>
        )}
      </p>

      {experience.topics?.length > 0 && (
        <ul className="tag-list">
          {experience.topics.map((topic, idx) =>
            isDsaTopic(topic) ? (
              <li key={idx} className="tag tag-dsa">
                <Link to="/dsa" title="Practice related problems on DSA Sheet">
                  {topic} <i className="fas fa-arrow-up-right-from-square"></i>
                </Link>
              </li>
            ) : (
              <li key={idx} className="tag">
                {topic}
              </li>
            )
          )}
        </ul>
      )}

      {experience.rounds?.length > 0 && (
        <div className="round-timeline-strip" aria-label="Interview rounds timeline">
          {experience.rounds.map((round, idx) => (
            <span key={idx} className="round-timeline-step">
              <span className="round-step-dot">{idx + 1}</span>
              <span className="round-step-title">{round.title}</span>
              {idx < experience.rounds.length - 1 && (
                <span className="round-step-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
      )}

      {experience.rounds?.length > 0 && (
        <details className="round-details">
          <summary>View round-by-round breakdown</summary>
          <ol className="round-list">
            {experience.rounds.map((round, idx) => (
              <li key={idx}>
                <strong>{round.title}</strong>
                <span>{round.detail}</span>
              </li>
            ))}
          </ol>
        </details>
      )}

      {experience.tip && (
        <p className="experience-tip">
          <i className="fas fa-lightbulb"></i>
          <span>{experience.tip}</span>
        </p>
      )}

      {experience.videoUrl && (
        <a className="video-card" href={experience.videoUrl} target="_blank" rel="noopener">
          <span className="video-thumb">
            <img src="/images/youtube.svg" alt="YouTube" />
          </span>
          <span className="video-info">
            <span className="video-title">{experience.videoTitle}</span>
            <span className="video-channel">
              <i className="fas fa-circle-play"></i> Watch on YouTube
            </span>
          </span>
        </a>
      )}

      <div className="exp-card-footer">
        <button
          type="button"
          className={`helpful-btn${isHelpful ? ' active' : ''}`}
          onClick={() => onToggleHelpful?.(experience.id)}
        >
          <i className={isHelpful ? 'fas fa-thumbs-up' : 'far fa-thumbs-up'}></i>
          <span>Helpful</span>
          <span className="helpful-count">({helpfulCount})</span>
        </button>
      </div>
    </div>
  );
}
