import { about } from '@/content/about';
import { pageVisuals, visualCopy } from '@/content/visuals';
import { EditorialImage } from '@/components/ui/editorial-image';
import { Heading, PageHero } from '@/components/ui/primitives';
import { InvestigationDiagram } from '@/components/visuals/investigation-diagram';
import { CollaborationCTA, ProcessSection } from '@/components/sections/home-sections';

export default function About() {
  return <>
    <PageHero data={about.hero} image={pageVisuals.about}/>
    <section className="section"><div className="container split"><Heading data={about.introduction}/><InvestigationDiagram/></div></section>
    <section className="section pale"><div className="container about-mindset-grid"><EditorialImage image={pageVisuals.aboutStory}/><div><Heading data={about.mindset}/><div className="placeholder-grid">{about.placeholders.map(item => <div className="placeholder-card" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>)}</div></div></div></section>
    <ProcessSection/>
    <section className="section"><div className="container split"><div><Heading data={about.team}/><p className="fine-print">{visualCopy.note}</p></div><EditorialImage image={pageVisuals.aboutCollaboration}/></div></section>
    <CollaborationCTA/>
  </>;
}
