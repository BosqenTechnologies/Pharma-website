'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { siteMotion as motion } from '@/config/motion';

const imageSelector = '.editorial-figure, .editorial-photo, .article-cover, .research-cover';
const textSelector = 'h1, h2, h3, p, .actions, .instrument-techniques > a, .process-feature-grid > article, .expertise-tile, .research-story, .article-copy';

/** Progressive enhancement: nothing is hidden until a real animation starts. */
export function SiteMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const container = root.current;
    if (!container || typeof IntersectionObserver === 'undefined' || typeof Element.prototype.animate !== 'function') return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 760px)');
    const known = new WeakSet<Element>();
    const entered = new WeakSet<Element>();
    const playedImages = new WeakSet<Element>();
    const animations = new Map<Animation, Element>();
    const imageLayers = new Set<HTMLElement>();
    let scrollFrame = 0, scanFrame = 0;
    let disposed = false;

    function animate(element: Element, frames: Keyframe[], duration: number, delay = 0) {
      if (preference.matches || !element.isConnected || element.contains(document.activeElement)) return;
      animations.forEach((target, active) => { if (target === element) active.cancel(); });
      const animation = element.animate(frames, { duration, delay, easing: motion.ease, fill: 'backwards' });
      animations.set(animation, element);
      const release = () => { animations.delete(animation); };
      animation.onfinish = release;
      animation.oncancel = release;
    }

    function reveal(element: HTMLElement, delay = 0) {
      if (preference.matches || element.closest('details:not([open]) .expertise-panel, .instrument-details')) return;
      if (element.matches(imageSelector)) {
        if (playedImages.has(element)) return;
        playedImages.add(element);
        animate(element, [
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)' },
        ], motion.imageDuration, delay);
        const image = element.querySelector('img');
        if (image) animate(image, [{ scale: '1.09' }, { scale: '1' }], motion.imageDuration + 150, delay);
        return;
      }
      if (element.matches('.article-copy')) {
        element.querySelectorAll<HTMLElement>(':scope > p, :scope > h2, :scope > details').forEach((child, index) => reveal(child, delay + index * 65));
        return;
      }
      if (element.matches('.research-story')) {
        const cover = element.querySelector<HTMLElement>('.research-cover');
        if (cover) reveal(cover, delay);
        element.querySelectorAll<HTMLElement>(':scope > p, :scope > h3').forEach((child, index) => reveal(child, delay + 140 + index * 80));
        return;
      }
      const words = element.querySelectorAll('.motion-word');
      if (words.length) {
        words.forEach((word, index) => animate(word, [
          { transform: 'translateY(110%)' }, { transform: 'translateY(0)' },
        ], motion.headingDuration, delay + Math.min(index * (compact.matches ? 24 : 35), 280)));
      } else if (element.matches('h1, h2, h3')) {
        animate(element, [
          { clipPath: 'inset(100% 0 0 0)', transform: 'translateY(18px)' },
          { clipPath: 'inset(0% 0 0 0)', transform: 'translateY(0)' },
        ], motion.headingDuration, delay);
      } else {
        const isStep = element.matches('article, .expertise-tile');
        const isEyebrow = element.classList.contains('eyebrow');
        const from = isStep ? 'translateY(24px)' : isEyebrow ? 'translateX(-18px)' : 'translateY(16px)';
        animate(element, [{ opacity: .25, transform: from }, { opacity: 1, transform: 'none' }], motion.copyDuration, delay);
      }
    }

    const observer = new IntersectionObserver(entries => {
      const incoming = entries.filter(entry => entry.isIntersecting && !entered.has(entry.target));
      incoming.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      incoming.forEach((entry, index) => {
        entered.add(entry.target);
        reveal(entry.target as HTMLElement, Math.min(index, 4) * (compact.matches ? motion.mobileStagger : motion.stagger));
      });
      entries.forEach(entry => {
        // Text replays on a fresh visit; images keep their settled composition.
        if (!entry.isIntersecting) entered.delete(entry.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -7% 0px' });

    function scan() {
      scanFrame = 0;
      if (disposed) return;
      container!.querySelectorAll<HTMLElement>(`${textSelector}, ${imageSelector}`).forEach(element => {
        if (known.has(element)) return;
        known.add(element);
        // Hero has its own timeline. Nested content follows its parent card/step.
        const sequence = element.closest('.film-hero, .page-hero, .process-feature-grid article, .expertise-tile, .research-story');
        if (sequence && sequence !== element) return;
        if (element.matches('.article-copy p, .article-copy h2, .instrument-details *, .expertise-panel *')) return;
        observer.observe(element);
        if (element.matches('.editorial-figure, .editorial-photo')) {
          const image = element.querySelector<HTMLElement>('img');
          if (image) imageLayers.add(image);
        }
      });
    }

    function hero() {
      const film = container!.querySelector('.film-hero');
      if (film) {
        const lines = film.querySelectorAll('.hero-line-content');
        const eyebrow = film.querySelector<HTMLElement>('.eyebrow');
        const description = film.querySelector<HTMLElement>('.film-description');
        if (eyebrow) reveal(eyebrow, 80);
        lines.forEach((line, index) => animate(line, [
          { transform: 'translateY(110%)' }, { transform: 'translateY(0)' },
        ], 1050, 160 + index * 150));
        if (description) reveal(description, 460);
        film.querySelectorAll('.actions .button').forEach((button, index) => animate(button, [
          { opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' },
        ], 750, 560 + index * 100));
        const backdrop = film.querySelector('.film-images');
        if (backdrop) animate(backdrop, [{ clipPath: 'inset(0 0 0 10%)' }, { clipPath: 'inset(0 0 0 0%)' }], 1500);
        const image = film.querySelector('img');
        if (image) animate(image, [{ scale: '1.055' }, { scale: '1' }], 1800);
        const scene = film.querySelector('.sphere-banner-scene');
        if (scene) animate(scene, [{ opacity: 0, transform: 'translateX(22px)' }, { opacity: 1, transform: 'none' }], 1300, 300);
      }
      const pageHero = container!.querySelector('.page-hero');
      pageHero?.querySelectorAll<HTMLElement>('.page-hero-copy > *, .page-hero-image').forEach((element, index) => {
        reveal(element, index * 110);
      });
    }

    function depth() {
      scrollFrame = 0;
      if (preference.matches || compact.matches) return;
      const viewport = window.innerHeight;
      imageLayers.forEach(image => {
        const bounds = image.parentElement?.getBoundingClientRect();
        if (!bounds || bounds.bottom < 0 || bounds.top > viewport) return;
        const progress = Math.max(-1, Math.min(1, (viewport / 2 - bounds.top - bounds.height / 2) / viewport));
        image.style.translate = `0 ${progress * motion.parallax}px`;
      });
    }
    function onScroll() { if (!scrollFrame) scrollFrame = requestAnimationFrame(depth); }
    function stop() {
      animations.forEach((_, animation) => animation.cancel());
      animations.clear();
      imageLayers.forEach(image => { image.style.removeProperty('translate'); });
    }
    function focus(event: FocusEvent) {
      if (!(event.target instanceof Node)) return;
      animations.forEach((element, animation) => {
        if (element.contains(event.target as Node) || (event.target as Element).contains(element)) animation.cancel();
      });
    }
    const mutations = new MutationObserver(records => {
      if (records.some(record => Array.from(record.addedNodes).some(node => node.nodeType === Node.ELEMENT_NODE)) && !scanFrame) scanFrame = requestAnimationFrame(scan);
    });
    scan(); hero(); depth();
    mutations.observe(container, { childList: true, subtree: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    preference.addEventListener('change', stop);
    compact.addEventListener('change', stop);
    container.addEventListener('focusin', focus);
    return () => {
      disposed = true;
      observer.disconnect(); mutations.disconnect();
      cancelAnimationFrame(scrollFrame); cancelAnimationFrame(scanFrame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      preference.removeEventListener('change', stop);
      compact.removeEventListener('change', stop);
      container.removeEventListener('focusin', focus);
      stop();
    };
  }, [pathname]);

  return <div ref={root} className="site-motion">{children}</div>;
}
