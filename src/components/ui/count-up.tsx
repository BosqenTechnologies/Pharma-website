'use client';

import { useEffect, useRef } from 'react';

export function CountUp({ value }: { value: string }) {
  const element = useRef<HTMLElement>(null);
  const number = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = element.current;
    const display = number.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!target || !display || !match) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;
    const total = Number(match[1]);
    const suffix = match[2];
    let frame = 0;
    let played = false;
    const observer = new IntersectionObserver(entries => {
      const entry = entries[0];
      if (!entry.isIntersecting) {
        played = false;
        cancelAnimationFrame(frame);
        display.textContent = value;
        return;
      }
      if (played || entry.intersectionRatio < .35 || preference.matches) return;
      played = true;
      const start = performance.now();
      display.textContent = `0${suffix}`;
      function update(now: number) {
        const progress = Math.min(1, (now - start) / 2200);
        const eased = 1 - Math.pow(1 - progress, 3);
        display!.textContent = `${Math.round(total * eased)}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(update);
      }
      frame = requestAnimationFrame(update);
    }, { threshold: [0, .35], rootMargin: '0px 0px -10% 0px' });
    function finish() {
      if (!preference.matches) return;
      cancelAnimationFrame(frame);
      display!.textContent = value;
    }
    observer.observe(target);
    preference.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener('change', finish);
    };
  }, [value]);

  return <strong ref={element} style={{ fontVariantNumeric: 'tabular-nums' }}>
    <span className="sr-only">{value}</span>
    <span ref={number} aria-hidden="true">{value}</span>
  </strong>;
}
