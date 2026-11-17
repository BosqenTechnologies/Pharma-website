'use client';

import { useEffect, useRef } from 'react';

export function PageMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const elements = root.current?.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.entered = 'true';
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: .08 });
    elements?.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) element.dataset.animated = 'true';
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return <div ref={root}>{children}</div>;
}
