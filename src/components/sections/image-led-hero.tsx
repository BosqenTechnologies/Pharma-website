import Image from 'next/image';
import { homepage } from '@/content/homepage';
import { Button } from '@/components/ui/primitives';
import { BottleDroplet } from '@/components/visuals/bottle-droplet';

export function ImageLedHero() {
  const copy = homepage.hero;
  return (
    <section className="film-hero bottle-banner" aria-label={copy.eyebrow}>
      <div className="film-images" aria-hidden="true">
        <div className="bottle-photo-canvas">
          <Image src={copy.image} alt="" fill sizes="100vw" preload className="film-image"/>
          <BottleDroplet/>
        </div>
      </div>
      <div className="film-shade"/>
      <div className="container film-content">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}<br/><span>{copy.accent}</span></h1>
        <p className="film-description">{copy.description}</p>
        <div className="actions"><Button link={copy.primary}/><Button link={copy.secondary} secondary/></div>
      </div>
    </section>
  );
}
