import Link from 'next/link';
import { EditorialImage } from '@/components/ui/editorial-image';
import { pageVisuals, visualCopy } from '@/content/visuals';
import { Suspense } from 'react';
import { apparatusPage, apparatusContent } from '@/content/apparatus';
import { ApparatusCatalogue } from '@/components/sections/apparatus-catalogue';
import { CollaborationCTA } from '@/components/sections/home-sections';
import { PageHero } from '@/components/ui/primitives';

type CatalogueSearch = Promise<{ q?: string | string[] }>;

async function SearchableCatalogue({ searchParams }: { searchParams: CatalogueSearch }) {
  const { q } = await searchParams;
  const query = typeof q === 'string' ? q.slice(0, 200) : '';
  return <ApparatusCatalogue key={query} initialQuery={query} />;
}

export default function ApparatusPage({ searchParams }: { searchParams: CatalogueSearch }) {
  return <>
    <PageHero data={apparatusPage} image={pageVisuals.apparatus} />
    <section className="apparatus-intro-band"><div className="container apparatus-intro-grid"><EditorialImage image={pageVisuals.about}/><div><p className="eyebrow">{visualCopy.apparatus.eyebrow}</p><h2>{visualCopy.apparatus.title}</h2><p>{visualCopy.apparatus.description}</p><div className="apparatus-category-links">{visualCopy.apparatus.categories.map(category => <Link href={`/apparatus?q=${encodeURIComponent(category)}#apparatus-catalogue`} key={category}>{category}<span aria-hidden="true">↗</span></Link>)}</div></div></div></section>
    <section className="section">
      <div className="container">
        <div className="catalogue-introduction">
          <p className="catalogue-scale"><strong>{apparatusContent.plannedCount}</strong> {apparatusContent.plannedLabel}</p>

        </div>
        <div id="apparatus-catalogue" tabIndex={-1}>
          <Suspense fallback={<p role="status">{apparatusContent.loading}</p>}>
            <SearchableCatalogue searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </section>
    <CollaborationCTA />
  </>;
}
