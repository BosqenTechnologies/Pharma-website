'use client';

import { useEffect, useRef } from 'react';
import { homepageMotion as motion } from '@/config/motion';

export function PageMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const container = root.current;
    if (!container) return;
    const text = Array.from(container.querySelectorAll<HTMLElement>(motion.textSelector))
      .filter(element => !element.closest('.film-content'));
    const nativeScrollMotion = CSS.supports('animation-timeline', 'view()')
      && CSS.supports('animation-range', 'entry 0% cover 35%');
    const active = new Set<HTMLElement>();
    const animations = new Map<HTMLElement, Animation>();
    let frame = 0;

    function updateFromScroll() {
      frame = 0;
      if (preference.matches || nativeScrollMotion) return;
      const height = window.innerHeight;
      const width = window.innerWidth;
      const top = height * motion.readingTop;
      const bottom = height * motion.readingBottom;
      // Read all positions first, then start animations, avoiding read/write layout loops.
      const positions = text.map(element => ({ element, bounds: element.getBoundingClientRect() }));
      for (const { element, bounds } of positions) {
        if (!bounds.height || bounds.bottom <= 0 || bounds.top >= height) {
          active.delete(element);
          continue;
        }
        const visible = Math.max(0, Math.min(bounds.bottom, bottom) - Math.max(bounds.top, top));
        const inFocus = visible >= Math.min(bounds.height, bottom - top) * motion.visibleFraction;
        if (!inFocus || active.has(element)) continue;
        active.add(element);
        // Focused controls must stay steady, rather than move under a keyboard user.
        if (element.contains(document.activeElement) || typeof element.animate !== 'function') continue;
        const distance = width <= 760 ? motion.mobileDistance : motion.distance;
        const offset = bounds.left + bounds.width / 2 <= width / 2 ? -distance : distance;
        animations.get(element)?.cancel();
        const animation = element.animate([
          { opacity: .2, transform: `translate3d(${offset}px, 0, 0)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ], { duration: motion.duration, easing: motion.easing });
        animations.set(element, animation);
        animation.onfinish = () => { if (animations.get(element) === animation) animations.delete(element); };
      }
    }
    function onScroll() {
      if (!frame && !preference.matches && !nativeScrollMotion) frame = requestAnimationFrame(updateFromScroll);
    }
    function onPreferenceChange() {
      cancelAnimationFrame(frame);
      frame = 0;
      animations.forEach(animation => animation.cancel());
      animations.clear();
      active.clear();
    }
    function onFocus(event: FocusEvent) {
      if (!(event.target instanceof Node)) return;
      animations.forEach((animation, element) => {
        if (element.contains(event.target as Node)) { animation.cancel(); animations.delete(element); }
      });
    }

    // Image blocks keep their existing one-time entrance; text is scroll-only.
    const images = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]')).filter(element => element.querySelector('img'));
    const imageObserver = 'IntersectionObserver' in window && !preference.matches ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= .12) {
          (entry.target as HTMLElement).dataset.entered = 'true';
          imageObserver?.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -8% 0px' }) : null;
    images.forEach(image => {
      if (!imageObserver) return;
      image.dataset.animated = 'true';
      const bounds = image.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) image.dataset.entered = 'true';
      imageObserver.observe(image);
    });

    // Deliberately do not run updateFromScroll on mount: no text animates on load.
    window.addEventListener('scroll', onScroll, { passive: true });
    preference.addEventListener('change', onPreferenceChange);
    container.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('scroll', onScroll);
      preference.removeEventListener('change', onPreferenceChange);
      container.removeEventListener('focusin', onFocus);
      cancelAnimationFrame(frame);
      animations.forEach(animation => animation.cancel());
      imageObserver?.disconnect();
      images.forEach(image => { delete image.dataset.animated; delete image.dataset.entered; });
    };
  }, []);

  return <div ref={root} className="homepage-motion">{children}</div>;
}
