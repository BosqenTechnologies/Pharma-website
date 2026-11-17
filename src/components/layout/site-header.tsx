'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { site, shared } from '@/config/site';
import { navigation, navigationCTA } from '@/config/navigation';
import { Arrow } from '@/components/ui/primitives';
export function Brand() { return <Link href="/" className="brand"><svg width="35" height="34" viewBox="0 0 40 34" fill="none" aria-hidden="true"><path d="M2 30 13 4l11 26M7 20h12M22 4l8 26 8-26" stroke="currentColor" strokeWidth="1.5" /></svg><span>{site.wordmark}<small>{site.tagline}</small></span></Link>; }
export function SiteHeader() { const [open, setOpen] = useState(false); const pathname = usePathname(); return <header className="site-header"><div className="container header-inner"><Brand /><nav aria-label={shared.mainNavigation} className="desktop-nav">{navigation.map(item => <Link aria-current={pathname === item.href ? 'page' : undefined} key={item.href} href={item.href}>{item.label}</Link>)}</nav><Link className="header-cta" href={navigationCTA.href}>{navigationCTA.label}<Arrow /></Link><button className="menu-toggle" aria-label={open ? shared.closeMenu : shared.openMenu} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button></div>{open && <nav id="mobile-nav" className="mobile-nav" aria-label={shared.mobileNavigation} onKeyDown={e => { if (e.key === 'Escape') {
    setOpen(false);
    document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
} }}>{navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}<Arrow /></Link>)}<Link className="button" href={navigationCTA.href} onClick={() => setOpen(false)}>{navigationCTA.label}<Arrow /></Link></nav>}</header>; }
