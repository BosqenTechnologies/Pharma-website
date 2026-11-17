import { SmoothImage as Image } from '@/components/ui/smooth-image';
import type { EditorialImage as ImageData } from '@/content/visuals';

export function EditorialImage({ image, className = '' }: { image: ImageData; className?: string }) {
  return <figure className={`editorial-figure ${className}`}>
    <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 45vw" style={{ objectPosition: image.position }}/>
    <figcaption>{image.caption}</figcaption>
  </figure>;
}
