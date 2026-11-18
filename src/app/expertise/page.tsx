import { expertise, expertisePage } from '@/content/expertise';
import { pageVisuals, expertiseVisuals } from '@/content/visuals';
import { shared } from '@/config/site';
import { PageHero, Button } from '@/components/ui/primitives';
import { EditorialImage } from '@/components/ui/editorial-image';
import { CollaborationCTA } from '@/components/sections/home-sections';

export default function Expertise() {
  return <>
    <PageHero data={expertisePage} image={pageVisuals.expertise}/>
    <section className="section"><div className="container expertise-details">{expertise.map((item, index) => <article className={`expertise-detail expertise-detail-illustrated ${index % 2 ? 'is-reversed' : ''}`} id={item.id} key={item.id}>
      <EditorialImage image={expertiseVisuals[item.id]}/>
      <div className="expertise-detail-copy"><p className="eyebrow">{String(index + 1).padStart(2, '0')} / {shared.researchArea}</p><h2>{item.title}</h2><p className="lead">{item.summary}</p><p>{item.description}</p><div className="topic-tags">{item.topics.map(topic => <span key={topic}>{topic}</span>)}</div><Button secondary link={{ label: shared.contact, href: `/contact?area=${encodeURIComponent(item.title)}` }}/></div>
    </article>)}</div></section>
    <CollaborationCTA/>
  </>;
}
