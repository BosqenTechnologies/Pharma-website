import Image from 'next/image';
import Link from 'next/link';
import { homepage as copy } from '@/content/homepage';
import { expertise } from '@/content/expertise';
import { insights } from '@/content/insights';
import { home } from '@/content/home';
import { ChallengeForm } from '@/components/forms/challenge-form';
import { Button, Arrow } from '@/components/ui/primitives';
import { ImageLedHero } from './image-led-hero';
import { PageMotion } from './page-motion';

export function RebuiltHomepage() {
  return <PageMotion>
    <ImageLedHero />
    <section className="section introduction" id="our-perspective">
      <div className="container introduction-grid">
        <div data-reveal="left"><p className="eyebrow">{copy.introduction.eyebrow}</p><h2>{copy.introduction.title}</h2></div>
        <div data-reveal="right" data-reveal-order="1"><p className="large-copy">{copy.introduction.description}</p><Button link={copy.introduction.link} secondary/></div>
      </div>
    </section>
    <section className="expertise-editorial">
      <div className="container editorial-grid">
        <div className="editorial-photo" data-reveal="zoom">
          <Image src={copy.expertise.image} alt={copy.expertise.alt} fill sizes="(max-width: 760px) 100vw, 45vw"/>
          <div className="photo-caption"><span>{copy.expertise.photoLabel}</span><p>{copy.expertise.caption}</p></div>
        </div>
        <div className="expertise-editorial-copy" data-reveal="right">
          <p className="eyebrow">{copy.expertise.eyebrow}</p><h2>{copy.expertise.title}</h2><p>{copy.expertise.description}</p>
          <div className="expertise-accordion">{expertise.map((item, index) => <details key={item.id}><summary><span>0{index + 1}</span>{item.title}<span className="detail-plus" aria-hidden="true">+</span></summary><div><p>{item.summary}</p><Link className="text-link" href={`/expertise#${item.id}`}>{item.title}<Arrow/></Link></div></details>)}</div>
          <p className="fine-print">{copy.expertise.note}</p>
        </div>
      </div>
    </section>
    <section className="section instrument-feature">
      <div className="container instrument-feature-grid">
        <div data-reveal="left"><p className="eyebrow">{copy.apparatus.eyebrow}</p><h2>{copy.apparatus.title}</h2><p>{copy.apparatus.description}</p><Button link={copy.apparatus.link}/></div>
        <div className="instrument-count" data-reveal="zoom" data-reveal-order="1"><strong>{copy.apparatus.number}</strong><span>{copy.apparatus.numberLabel}</span><div className="instrument-techniques">{copy.apparatus.items.map((item, index) => <Link href={`/apparatus?q=${encodeURIComponent(item)}`} key={item}><span>0{index + 1}</span>{item}<Arrow/></Link>)}</div></div>
      </div>
      <div className="container"><p className="fine-print">{copy.apparatus.note}</p></div>
    </section>
    <section className="section process-feature">
      <div className="container"><div className="process-feature-heading" data-reveal="left"><p className="eyebrow">{copy.process.eyebrow}</p><h2>{copy.process.title}</h2></div>
        <div className="process-feature-grid">{home.process.stages.map((stage, index) => <article key={stage.title} data-reveal="up" data-reveal-order={index}><span>0{index + 1}</span><h3>{stage.title}</h3><p>{stage.description}</p></article>)}</div>
        <p className="fine-print">{home.process.note}</p>
      </div>
    </section>
    <section className="section editorial-insights">
      <div className="container"><div className="section-top" data-reveal="left"><div><p className="eyebrow">{copy.research.eyebrow}</p><h2>{copy.research.title}</h2></div><Button link={copy.research.link} secondary/></div>
        <div className="research-stories">{insights.map((item, index) => <Link key={item.id} href={`/insights#${item.id}`} className="research-story" data-reveal="up" data-reveal-order={index}><div className={`research-cover cover-${index}`}><Image src={index === 1 ? copy.expertise.image : copy.hero.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw"/><span>{item.topic}</span></div><p className="article-meta">{item.readingTime}</p><h3>{item.title}</h3><span className="research-arrow" aria-hidden="true">↗</span></Link>)}</div>
        <p className="fine-print">{copy.research.note}</p>
      </div>
    </section>
    <section className="section enquiry-feature"><div className="container enquiry-grid"><div data-reveal="left"><p className="eyebrow">{copy.challenge.eyebrow}</p><h2>{copy.challenge.title}</h2><p>{copy.challenge.description}</p></div><div data-reveal="right" data-reveal-order="1"><ChallengeForm/></div></div></section>
    <ClosingSection />
  </PageMotion>;
}

export function ClosingSection() {
  return <section className="closing-section"><div className="container" data-reveal="up"><p className="eyebrow">{copy.closing.eyebrow}</p><h2>{copy.closing.title}</h2><div className="closing-bottom"><p>{copy.closing.description}</p><div className="actions"><Button link={copy.closing.primary}/><Button link={copy.closing.secondary} secondary/></div></div></div></section>;
}
