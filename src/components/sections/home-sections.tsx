import { home } from '@/content/home';
import { ClosingSection } from './rebuilt-homepage';
import { Heading } from '@/components/ui/primitives';

export function CollaborationCTA() {
  return <ClosingSection />;
}

export function ProcessSection() {
  return <section className="section process-feature" id="approach"><div className="container"><Heading data={home.process}/><div className="process-feature-grid">{home.process.stages.map((stage, index) => <article key={stage.title}><span>0{index + 1}</span><h3>{stage.title}</h3><p>{stage.description}</p></article>)}</div><p className="fine-print">{home.process.note}</p></div></section>;
}
