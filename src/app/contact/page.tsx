import { EditorialImage } from '@/components/ui/editorial-image';
import { pageVisuals, visualCopy } from '@/content/visuals';
import { Suspense } from 'react';
import { contact } from '@/content/contact';
import { site } from '@/config/site';
import { PageHero } from '@/components/ui/primitives';
import { ContactForm } from '@/components/forms/contact-form';
type ContactSearch = Promise<{
    challenge?: string | string[];
    area?: string | string[];
}>;
async function PrefilledForm({ searchParams }: {
    searchParams: ContactSearch;
}) {
    const { challenge, area } = await searchParams;
    return <ContactForm initialMessage={typeof challenge === 'string' ? challenge.slice(0, 3000) : ''} initialArea={typeof area === 'string' ? area : ''}/>;
}
export default function Contact({ searchParams }: {
    searchParams: ContactSearch;
}) {
    return <><PageHero data={contact.hero} image={pageVisuals.contact}/><section className="section"><div className="container contact-layout"><div className="contact-intro"><h2>{contact.title}</h2><p>{contact.description}</p><div className="contact-details"><p className="eyebrow">{contact.detailsLabel}</p>{[site.email, site.phone, site.address].filter(Boolean).map(v => <p key={v}>{v}</p>)}</div><div className="contact-help"><h3>{visualCopy.contact.title}</h3><ul>{visualCopy.contact.items.map(item => <li key={item}>{item}</li>)}</ul></div><EditorialImage image={pageVisuals.about}/></div><Suspense fallback={<p role="status">{contact.form.loading}</p>}><PrefilledForm searchParams={searchParams}/></Suspense></div></section></>;
}
