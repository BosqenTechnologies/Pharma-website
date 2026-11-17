/* eslint-disable @next/next/no-page-custom-font -- The Google Fonts stylesheet is in the shared App Router root layout, so it is present on every route. */
import localFont from 'next/font/local';
import type { Metadata } from 'next';
import { site, shared } from '@/config/site';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import './globals.css';

const fallback = localFont({
  src: '../../public/fonts/geist-latin.woff2',
  variable: '--font-geist',
  weight: '100 900',
  display: 'swap',
});

export const metadata: Metadata = { title: site.name, description: site.description };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={fallback.variable}>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@100..900&display=swap"/>
    </head>
    <body>
      <a className="skip-link" href="#main-content">{shared.skip}</a>
      <SiteHeader/>
      <main id="main-content">{children}</main>
      <SiteFooter/>
    </body>
  </html>;
}
