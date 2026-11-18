import { SmoothImage as Image } from '@/components/ui/smooth-image';
import Link from 'next/link';
import { homepage as copy } from '@/content/homepage';
import { expertise } from '@/content/expertise';
import { insights } from '@/content/insights';
import { home } from '@/content/home';
import { MaskedText } from '@/components/ui/masked-text';
import { CountUp } from '@/components/ui/count-up';
import { ChallengeForm } from '@/components/forms/challenge-form';
import { Button, Arrow } from '@/components/ui/primitives';
import { ImageLedHero } from './image-led-hero';
import { PageMotion } from './page-motion';
import { ExpertiseAccordion } from './expertise-accordion';

export function RebuiltHomepage() {
  return <PageMotion>
    <ImageLedHero />
    <section className="section introduction" id="our-perspective">
      <div className="container introduction-grid">
        <div><p className="eyebrow">{copy.introduction.eyebrow}</p><h2><MaskedText text={copy.introduction.title}/></h2></div>
        <div data-reveal-order="1"><p className="large-copy">{copy.introduction.description}</p><Button link={copy.introduction.link} secondary/></div>
      </div>
    </section>
    <section className="expertise-editorial">
      <div className="container editorial-grid">
        <div className="editorial-photo" data-reveal="zoom">
          <Image src={copy.expertise.image} alt={copy.expertise.alt} fill sizes="(max-width: 760px) 100vw, 45vw"/>
          <div className="photo-caption"><span>{copy.expertise.photoLabel}</span><p>{copy.expertise.caption}</p></div>
        </div>
        <div className="expertise-editorial-copy">
          <p className="eyebrow">{copy.expertise.eyebrow}</p><h2><MaskedText text={copy.expertise.title}/></h2><p>{copy.expertise.description}</p>
          <ExpertiseAccordion items={expertise}/>

        </div>
      </div>
    </section>
    <section className="section instrument-feature">
      <div className="container instrument-feature-grid">
        <div><p className="eyebrow">{copy.apparatus.eyebrow}</p><h2><MaskedText text={copy.apparatus.title}/></h2><p>{copy.apparatus.description}</p><Button link={copy.apparatus.link}/></div>
        <div className="instrument-count" data-reveal-order="1"><CountUp value={copy.apparatus.number}/><span>{copy.apparatus.numberLabel}</span><div className="instrument-techniques">{copy.apparatus.items.map((item, index) => <Link href={`/apparatus?q=${encodeURIComponent(item)}#apparatus-catalogue`} key={item}><span>0{index + 1}</span>{item}<Arrow/></Link>)}</div></div>
      </div>

    </section>
    <section className="section process-feature">
      <div className="container"><div className="process-feature-heading"><p className="eyebrow">{copy.process.eyebrow}</p><h2><MaskedText text={copy.process.title}/></h2></div>
        <div className="process-feature-grid">{home.process.stages.map((stage, index) => <article key={stage.title} data-reveal-order={index}><span>0{index + 1}</span><h3>{stage.title}</h3><p>{stage.description}</p></article>)}</div>

      </div>
    </section>
    <section className="section editorial-insights">
      <div className="container"><div className="section-top"><div><p className="eyebrow">{copy.research.eyebrow}</p><h2><MaskedText text={copy.research.title}/></h2></div><Button link={copy.research.link} secondary/></div>
        <div className="research-stories">{insights.map((item, index) => <Link key={item.id} href={`/insights#${item.id}`} className="research-story" data-reveal="up" data-reveal-order={index}><div className={`research-cover cover-${index}`}><Image src={index === 1 ? copy.expertise.image : copy.hero.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw"/><span>{item.topic}</span></div><p className="article-meta">{item.readingTime}</p><h3>{item.title}</h3><span className="research-arrow" aria-hidden="true">↗</span></Link>)}</div>

      </div>
    </section>
    <section className="section enquiry-feature"><div className="container enquiry-grid"><div><p className="eyebrow">{copy.challenge.eyebrow}</p><h2><MaskedText text={copy.challenge.title}/></h2><p>{copy.challenge.description}</p></div><div data-reveal-order="1"><ChallengeForm/></div></div></section>
    <ClosingSection />
  </PageMotion>;
}

export function ClosingSection() {
  return <section className="closing-section"><div className="container"><p className="eyebrow">{copy.closing.eyebrow}</p><h2><MaskedText text={copy.closing.title}/></h2><div className="closing-bottom"><p>{copy.closing.description}</p><div className="actions"><Button link={copy.closing.primary}/><Button link={copy.closing.secondary} secondary/></div></div></div></section>;
}
