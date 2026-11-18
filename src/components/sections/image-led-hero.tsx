import { SmoothImage as Image } from '@/components/ui/smooth-image';
import { homepage } from '@/content/homepage';
import { Button } from '@/components/ui/primitives';
import { SphereBannerScene } from '@/components/visuals/sphere-banner-scene';

export function ImageLedHero() {
  const copy = homepage.hero;
  return (
    <section className="film-hero lab-photo-banner sphere-banner" aria-label={copy.eyebrow}>
      <div className="film-images" aria-hidden="true">
        <div className="lab-photo-canvas">
          <Image src={copy.image} alt="" fill sizes="100vw" preload className="film-image"/>
        </div>
      </div>
      <div className="film-shade"/>
      <SphereBannerScene/>
      <div className="container film-content">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1><span className="hero-line"><span className="hero-line-content">{copy.title}</span></span><span className="hero-line hero-line-accent"><span className="hero-line-content">{copy.accent}</span></span></h1>
        <p className="film-description">{copy.description}</p>
        <div className="actions"><Button link={copy.primary}/><Button link={copy.secondary} secondary/></div>
      </div>
    </section>
  );
}
