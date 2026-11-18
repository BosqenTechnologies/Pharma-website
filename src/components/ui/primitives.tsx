import { MaskedText } from '@/components/ui/masked-text';
import { EditorialImage } from '@/components/ui/editorial-image';
import type { EditorialImage as ImageData } from '@/content/visuals';
import Link from 'next/link';
import type { CTALink, SectionHeading } from '@/types/content';
export function Arrow() {
    return <span aria-hidden="true" className="arrow">↗</span>;
}
export function Button({ link, secondary = false }: {
    link: CTALink;
    secondary?: boolean;
}) { return <Link className={`button ${secondary ? 'button-secondary' : ''}`} href={link.href}>{link.label}<Arrow /></Link>; }
export function Heading({ data, children }: {
    data: SectionHeading;
    children?: React.ReactNode;
}) { return <div className="section-heading"><p className="eyebrow">{data.eyebrow}</p><h2><MaskedText text={data.title}/></h2>{data.description && <p className="body-copy">{data.description}</p>}{children}</div>; }
export function PageHero({ data, image }: { data: SectionHeading; image?: ImageData }) {
    return <section className={`page-hero ${image ? 'page-hero-illustrated' : ''}`}>
        <div className="container page-hero-layout">
            <div className="page-hero-copy"><p className="eyebrow">{data.eyebrow}</p><h1><MaskedText text={data.title}/></h1>{data.description && <p>{data.description}</p>}</div>
            {image && <EditorialImage image={image} className="page-hero-image"/>}
        </div>
    </section>;
}
