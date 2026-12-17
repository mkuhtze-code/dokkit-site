'use client';

import { useMemo, useState } from 'react';
import { questions, tags, type FaqQuestion } from './faq-questions';

type Tag = (typeof tags)[number];

const normalise = (value: string) => value.toLowerCase().replace(/\s+/g, ' ').trim();

export default function FaqExplorer() {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<Tag>('All');

  const filtered = useMemo(() => {
    const needle = normalise(query);
    return questions.filter((item: FaqQuestion) => {
      const inTag = tag === 'All' || item.tag === tag;
      if (!inTag) return false;
      if (!needle) return true;
      return normalise(`${item.question} ${item.answer} ${item.tag}`).includes(needle);
    });
  }, [query, tag]);

  const total = questions.length;
  const shown = filtered.length;

  return (
    <div className="fq">
      <div className="fq-controls">
        <div className="fq-search">
          <span className="fq-search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions and answers"
            aria-label="Search the FAQ"
          />
          {query ? (
            <button type="button" className="fq-clear" onClick={() => setQuery('')} aria-label="Clear search">
              ×
            </button>
          ) : null}
        </div>
        <div className="fq-filters" role="group" aria-label="Filter questions by topic">
          {tags.map((item) => (
            <button
              key={item}
              type="button"
              className={`fq-chip${tag === item ? ' is-active' : ''}`}
              aria-pressed={tag === item}
              onClick={() => setTag(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="fq-count" aria-live="polite">
        {shown} of {total} questions
        {tag === 'All' ? '' : ` · ${tag}`}
        {query ? ` · “${query}”` : ''}
      </p>

      {shown === 0 ? (
        <div className="fq-empty">
          <p>No question matches that yet.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTag('All');
            }}
          >
            Show every question
          </button>
        </div>
      ) : (
        <div className="fq-list">
          {filtered.map((item) => (
            <details className="fq-item" key={item.question} open={Boolean(query)}>
              <summary>
                {item.question}
                <span className="fq-tag">{item.tag}</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
