'use client';

import Link from 'next/link';
import { useId, useRef } from 'react';
import type { ExpertiseItem } from '@/types/content';
import { Arrow } from '@/components/ui/primitives';

export function ExpertiseAccordion({ items }: { items: ExpertiseItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  return <div className="expertise-accordion" ref={root}>
    {items.map((item, index) => {
      const triggerId = `${id}-${item.id}-trigger`;
      const panelId = `${id}-${item.id}-panel`;
      return <details className="expertise-tile" name={`expertise-${id}`} key={item.id}
        onToggle={event => {
          const selected = event.currentTarget;
          if (!selected.open) return;
          // The name attribute handles modern browsers; this also covers older ones.
          root.current?.querySelectorAll<HTMLDetailsElement>('details').forEach(tile => {
            if (tile !== selected) tile.open = false;
          });
        }}>
        <summary id={triggerId} className="expertise-trigger" aria-controls={panelId}
          onPointerEnter={event => {
            const bounds = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty('--ripple-x', `${event.clientX - bounds.left}px`);
            event.currentTarget.style.setProperty('--ripple-y', `${event.clientY - bounds.top}px`);
          }}>
          <span className="expertise-hover-ripple" aria-hidden="true"/>
          <span className="expertise-tile-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="expertise-tile-title">{item.title}</span>
          <span className="detail-plus" aria-hidden="true">+</span>
        </summary>
        <div id={panelId} className="expertise-panel" role="region" aria-labelledby={triggerId}>
          <div className="expertise-panel-content"><p>{item.summary}</p><Link className="text-link" href={`/expertise#${item.id}`}>{item.title}<Arrow/></Link></div>
        </div>
      </details>;
    })}
  </div>;
}
