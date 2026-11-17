'use client';

import Link from 'next/link';
import { useState } from 'react';
import { apparatus, apparatusContent as copy } from '@/content/apparatus';
import { getCataloguePage, searchApparatus } from '@/lib/apparatus';

const PAGE_SIZE = 6;
const categories = [copy.all, ...new Set(apparatus.map(item => item.category))];

export function ApparatusCatalogue({ initialQuery = '' }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(copy.all);
  const [page, setPage] = useState(1);
  const filtered = searchApparatus(apparatus, query, category === copy.all ? undefined : category);
  const { pageCount, items: visible } = getCataloguePage(filtered, page, PAGE_SIZE);

  function reset() {
    setQuery('');
    setCategory(copy.all);
    setPage(1);
  }

  return (
    <div className="apparatus-catalogue">
      <div className="catalogue-toolbar">
        <label>
          <span>{copy.searchLabel}</span>
          <input type="search" value={query} placeholder={copy.searchPlaceholder}
            onChange={event => { setQuery(event.target.value); setPage(1); }} />
        </label>
        <label>
          <span>{copy.categoryLabel}</span>
          <select value={category} onChange={event => { setCategory(event.target.value); setPage(1); }}>
            {categories.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <div className="catalogue-results" role="status" aria-live="polite">
        <span>{filtered.length} {copy.resultLabel}</span>
        <span>{copy.page} {page} {copy.of} {pageCount}</span>
      </div>
      <div className="catalogue-columns" aria-hidden="true">
        <span>{copy.columns.instrument}</span><span>{copy.columns.technique}</span><span>{copy.columns.overview}</span>
      </div>
      <div className="instrument-list">
        {visible.map(item => (
          <details className="instrument-entry" key={item.id}>
            <summary>
              <span className="instrument-name"><small>{item.id}</small>{item.name}</span>
              <span className="instrument-category">{item.category}</span>
              <span className="instrument-summary">{item.summary}<span className="expand-mark" aria-hidden="true">+</span></span>
            </summary>
            <div className="instrument-details">
              <div><p className="eyebrow">{copy.detail}</p><p>{item.description}</p></div>
              <div><div className="topic-tags">{item.topics.map(topic => <span key={topic}>{topic}</span>)}</div>
                <Link className="text-link" href={`/contact?challenge=${encodeURIComponent(`${copy.enquiry}: ${item.name} (${item.id})`)}`}>{copy.enquiry} ↗</Link>
              </div>
            </div>
          </details>
        ))}
      </div>
      {filtered.length === 0 && <div className="empty-state"><h2>{copy.empty}</h2><button className="button" onClick={reset}>{copy.reset}</button></div>}
      {pageCount > 1 && <nav className="catalogue-pagination" aria-label={copy.page}>
        <button disabled={page === 1} onClick={() => setPage(value => value - 1)}>← {copy.previous}</button>
        <span>{copy.page} {page} {copy.of} {pageCount}</span>
        <button disabled={page === pageCount} onClick={() => setPage(value => value + 1)}>{copy.next} →</button>
      </nav>}
      <p className="fine-print">{copy.note}</p>
    </div>
  );
}
