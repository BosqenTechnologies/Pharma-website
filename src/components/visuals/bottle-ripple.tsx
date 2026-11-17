'use client';

import { useEffect, useRef } from 'react';
import { advanceRipple, exciteRipple, initialRippleMotion, rippleRings } from '@/lib/ripple-motion';

/** Photo and artwork share the original 1672 × 941 coordinate system. */
export function BottleRipple() {
  const root = useRef<SVGSVGElement>(null);
  const rings = useRef<(SVGEllipseElement | null)[]>([]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let motion = initialRippleMotion();
    let frame = 0;
    let previous = 0;
    const hero = root.current?.closest('.bottle-banner');
    const bounds = hero?.getBoundingClientRect();
    let visible = bounds ? bounds.bottom > 0 && bounds.top < window.innerHeight : true;
    let scrollY = window.scrollY;
    let scrollTime = performance.now();

    function paint() {
      rippleRings(motion).forEach((shape, index) => {
        const ring = rings.current[index];
        if (!ring) return;
        ring.setAttribute('rx', shape.rx.toFixed(2));
        ring.setAttribute('ry', shape.ry.toFixed(2));
        ring.setAttribute('opacity', shape.opacity.toFixed(3));
      });
    }
    function tick(time: number) {
      frame = 0;
      if (!visible || preference.matches || document.hidden) { previous = 0; return; }
      root.current?.setAttribute('data-motion', 'running');
      motion = advanceRipple(motion, previous ? time - previous : 16);
      previous = time;
      paint();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      if (visible && !preference.matches && !document.hidden) {
        if (!frame) frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
      }
    }
    function onScroll() {
      const now = performance.now();
      const nextY = window.scrollY;
      if (visible && !preference.matches && !document.hidden) {
        motion = exciteRipple(motion, nextY - scrollY, now - scrollTime);
      }
      scrollY = nextY;
      scrollTime = now;
    }
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      sync();
    }) : null;
    if (hero) observer?.observe(hero);
    if (!observer) visible = true;
    paint();
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    preference.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      preference.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return <svg ref={root} className="bottle-ripple" viewBox="0 0 1672 941" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="vial-water-reflection" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop offset="0" stopColor="var(--water-highlight)" stopOpacity=".95"/>
        <stop offset=".35" stopColor="var(--water-reflection)" stopOpacity=".45"/>
        <stop offset=".6" stopColor="var(--water-highlight)" stopOpacity=".3"/>
        <stop offset="1" stopColor="var(--water-highlight)" stopOpacity=".85"/>
      </linearGradient>
      <clipPath id="vial-ripple-interior"><path d="M1147 455Q1225 429 1304 455L1311 741Q1225 767 1144 741Z"/></clipPath></defs>
    <g clipPath="url(#vial-ripple-interior)"><g transform="translate(1225 580)">
      {[0, 1, 2].map(index => <ellipse key={index} ref={node => { rings.current[index] = node; }} className={`bottle-wave wave-${index}`} rx={20 + index * 22} ry={3 + index * 3} opacity=".65" stroke="url(#vial-water-reflection)" strokeWidth="1.8"/>) }
    </g></g>
  </svg>;
}
