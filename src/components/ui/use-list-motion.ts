'use client';

import { useLayoutEffect, useRef, type RefObject } from 'react';
import { siteMotion } from '@/config/motion';

type Position = { left: number; top: number };

/** Capture before a filter update; move retained rows from their previous positions. */
export function useListMotion(root: RefObject<HTMLDivElement | null>, key: string) {
  const previous = useRef<Map<string, Position> | null>(null);
  const running = useRef<Animation[]>([]);

  function capture() {
    const positions = new Map<string, Position>();
    root.current?.querySelectorAll<HTMLElement>('[data-list-key]').forEach(element => {
      const bounds = element.getBoundingClientRect();
      positions.set(element.dataset.listKey!, { left: bounds.left + window.scrollX, top: bounds.top + window.scrollY });
    });
    previous.current = positions;
  }

  useLayoutEffect(() => {
    running.current.forEach(animation => animation.cancel());
    running.current = [];
    const positions = previous.current;
    previous.current = null;
    if (!positions || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.current?.querySelectorAll<HTMLElement>('[data-list-key]').forEach((element, index) => {
      if (typeof element.animate !== 'function') return;
      const from = positions.get(element.dataset.listKey!);
      const bounds = element.getBoundingClientRect();
      const x = from ? from.left - bounds.left - window.scrollX : 0;
      const y = from ? from.top - bounds.top - window.scrollY : 16;
      if (from && Math.abs(x) < 1 && Math.abs(y) < 1) return;
      const animation = element.animate([
        { transform: `translate(${x}px, ${y}px)`, opacity: from ? 1 : .3 },
        { transform: 'translate(0, 0)', opacity: 1 },
      ], { duration: siteMotion.listDuration, delay: from ? 0 : index * 35, easing: siteMotion.ease, fill: 'backwards' });
      running.current.push(animation);
    });
    return () => { running.current.forEach(animation => animation.cancel()); };
  }, [key, root]);

  return capture;
}
