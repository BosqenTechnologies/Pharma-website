import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { site, shared } from '@/config/site';
import { typography } from '@/config/typography';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteMotion } from '@/components/layout/site-motion';
import { SiteFooter } from '@/components/layout/site-footer';
import './globals.css';

export const metadata: Metadata = { title: site.name, description: site.description };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontStyle = { '--font-family': typography.fontFamily } as CSSProperties;
  return <html lang="en" style={fontStyle}>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link rel="stylesheet" href={typography.stylesheet}/>
    </head>
    <body>
      <a className="skip-link" href="#main-content">{shared.skip}</a>
      <SiteHeader/>
      <main id="main-content"><SiteMotion>{children}</SiteMotion></main>
      <SiteFooter/>
    </body>
  </html>;
}
