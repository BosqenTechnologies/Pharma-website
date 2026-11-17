import localFont from 'next/font/local';
import type { Metadata } from 'next';
import { site, shared } from '@/config/site';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import './globals.css';
const display = localFont({ src: '../../public/fonts/manrope-variable.ttf', variable: '--font-manrope', weight: '200 800', display: 'swap' });
const body = localFont({ src: '../../public/fonts/geist-latin.woff2', variable: '--font-geist', weight: '100 900', display: 'swap' });
export const metadata: Metadata = { title: site.name, description: site.description };
export default function RootLayout({ children }: {
    children: React.ReactNode;
}) { return <html lang="en" className={`${display.variable} ${body.variable}`}><body><a className="skip-link" href="#main-content">{shared.skip}</a><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></body></html>; }
