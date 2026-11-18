'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { site, shared } from '@/config/site';
import { navigation, navigationCTA } from '@/config/navigation';
import { Arrow } from '@/components/ui/primitives';

export function Brand() {
  return <Link href="/" className="brand"><svg width="35" height="34" viewBox="0 0 40 34" fill="none" aria-hidden="true"><path d="M2 30 13 4l11 26M7 20h12M22 4l8 26 8-26" stroke="currentColor" strokeWidth="1.5"/></svg><span>{site.wordmark}<small>{site.tagline}</small></span></Link>;
}

export function SiteHeader() {
  const [openRoute, setOpenRoute] = useState<string | null>(null);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const open = openRoute === pathname;

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      if (header.current) header.current.dataset.scrolled = String(window.scrollY > 24);
    }
    function scroll() { if (!frame) frame = requestAnimationFrame(update); }
    const desktop = window.matchMedia('(min-width: 1151px)');
    function closeOnDesktop() { if (desktop.matches) setOpenRoute(null); }
    update();
    window.addEventListener('scroll', scroll, { passive: true });
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, []);

  return <header ref={header} className="site-header">
    <div className="container header-inner">
      <Brand/>
      <nav aria-label={shared.mainNavigation} className="desktop-nav">{navigation.map(item => <Link aria-current={pathname === item.href ? 'page' : undefined} key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <Link className="header-cta" href={navigationCTA.href}>{navigationCTA.label}<Arrow/></Link>
      <button ref={toggle} className="menu-toggle" aria-label={open ? shared.closeMenu : shared.openMenu} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpenRoute(open ? null : pathname)}><span className="menu-bars" data-open={open} aria-hidden="true"><span/><span/></span></button>
    </div>
    <div className="mobile-menu" data-open={open} aria-hidden={!open} inert={!open} onKeyDown={event => {
      if (event.key === 'Escape') { setOpenRoute(null); toggle.current?.focus(); }
    }}>
      <nav id="mobile-nav" className="mobile-nav" aria-label={shared.mobileNavigation}>
        {navigation.map((item, index) => <Link key={item.href} href={item.href} style={{ '--menu-order': index } as React.CSSProperties} onClick={() => setOpenRoute(null)} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}<Arrow/></Link>)}
        <Link className="button" href={navigationCTA.href} style={{ '--menu-order': navigation.length } as React.CSSProperties} onClick={() => setOpenRoute(null)}>{navigationCTA.label}<Arrow/></Link>
      </nav>
    </div>
  </header>;
}
