'use client';

import { useEffect, useRef } from 'react';
import { homepage } from '@/content/homepage';
import { MolecularPoster } from '@/components/visuals/molecular-poster';

export function SphereBannerScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = homepage.hero.spheres;

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    const element = canvas.current;
    if (!element) return;
    void import('@/lib/sphere-renderer').then(({ mountSphereScene }) => {
      if (cancelled) return;
      try { dispose = mountSphereScene(element); }
      catch (error) { element.dataset.sceneStatus = 'fallback'; console.error('Molecular banner renderer failed:', error); }
    }).catch(error => { if (!cancelled) { element.dataset.sceneStatus = 'fallback'; console.error('Molecular banner could not load:', error); } });
    return () => { cancelled = true; dispose?.(); };
  }, []);

  return <div className="sphere-banner-scene">
    <canvas ref={canvas} tabIndex={0} role="img" aria-label={copy.instructions} data-ready="false"/>
    <MolecularPoster/>
  </div>;
}
