'use client';

import { SmoothImage as Image } from '@/components/ui/smooth-image';
import { useState } from 'react';
import { insights, insightsUI } from '@/content/insights';
import { insightVisuals } from '@/content/visuals';
import { shared } from '@/config/site';

export function InsightsExplorer() {
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState(insightsUI.all);
  const filtered = insights.filter(item => (topic === insightsUI.all || item.topic === topic) && `${item.title} ${item.topic} ${item.summary}`.toLowerCase().includes(search.toLowerCase()));
  return <div>
    <div className="filter-bar"><div className="filter-chips" role="group" aria-label={insightsUI.all}>{[insightsUI.all, ...insights.map(item => item.topic)].map(value => <button key={value} aria-pressed={topic === value} onClick={() => setTopic(value)}>{value}</button>)}</div><label className="search-label"><span className="sr-only">{insightsUI.search}</span><input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder={insightsUI.placeholder}/></label></div>
    <div className="article-grid">{filtered.map((item, index) => <article id={item.id} key={item.id} className={`article-detail article-illustrated ${index === 0 ? 'article-featured' : ''}`}>
      <div className="article-cover"><Image src={insightVisuals[item.id].src} alt={insightVisuals[item.id].alt} fill sizes={index === 0 ? '(max-width: 760px) 100vw, 50vw' : '(max-width: 760px) 100vw, 45vw'} style={{ objectPosition: insightVisuals[item.id].position }}/></div>
      <div className="article-copy"><p className="eyebrow">{index === 0 ? insightsUI.featured : item.topic}</p><span className="draft-badge">{shared.draft}</span><h2>{item.title}</h2><p>{item.summary}</p><details><summary>{insightsUI.open}<span aria-hidden="true">+</span></summary><p>{item.summary}</p><p className="fine-print">{insightsUI.notice}</p></details><p className="fine-print">{item.readingTime}</p></div>
    </article>)}</div>
    {filtered.length === 0 && <div className="empty-state" role="status"><h2>{insightsUI.empty}</h2><button className="button" onClick={() => { setTopic(insightsUI.all); setSearch(''); }}>{insightsUI.reset}</button></div>}
    <p className="fine-print">{insightsUI.notice} {insightsUI.timeNote}</p>
  </div>;
}
