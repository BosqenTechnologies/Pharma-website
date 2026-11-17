'use client';

import { useEffect, useRef } from 'react';
import { homepageMotion } from '@/config/motion';

export function PageMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = Array.from(root.current?.querySelectorAll<HTMLElement>('[data-reveal]') ?? []);
    let focusObserver: IntersectionObserver | undefined;
    let exitObserver: IntersectionObserver | undefined;

    function disconnect() {
      focusObserver?.disconnect();
      exitObserver?.disconnect();
    }
    function prepare() {
      disconnect();
      elements.forEach(element => {
        delete element.dataset.animated;
        delete element.dataset.entered;
      });
      if (preference.matches) return;

      focusObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) (entry.target as HTMLElement).dataset.entered = 'true';
        });
      }, { rootMargin: homepageMotion.focusMargin, threshold: homepageMotion.focusThreshold });

      // Reset only after a complete viewport exit, never while someone is reading.
      exitObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting && !entry.target.contains(document.activeElement)) {
            delete (entry.target as HTMLElement).dataset.entered;
          }
        });
      }, { threshold: 0 });

      elements.forEach(element => {
        element.dataset.animated = 'true';
        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight && bounds.bottom > 0) element.dataset.entered = 'true';
        focusObserver?.observe(element);
        exitObserver?.observe(element);
      });
    }
    function revealFocused(event: FocusEvent) {
      let element = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-reveal]') : null;
      while (element && root.current?.contains(element)) {
        element.dataset.entered = 'true';
        element = element.parentElement?.closest<HTMLElement>('[data-reveal]') ?? null;
      }
    }
    prepare();
    preference.addEventListener('change', prepare);
    const container = root.current;
    container?.addEventListener('focusin', revealFocused);
    return () => {
      disconnect();
      preference.removeEventListener('change', prepare);
      container?.removeEventListener('focusin', revealFocused);
      elements.forEach(element => { delete element.dataset.animated; delete element.dataset.entered; });
    };
  }, []);

  return <div ref={root} className="homepage-motion">{children}</div>;
}
