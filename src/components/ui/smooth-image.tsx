'use client';

import Image, { type ImageProps } from 'next/image';

/** Shared loading treatment; cached images do not depend on another load event. */
export function SmoothImage({ alt, className = '', onLoad, onError, ...props }: ImageProps) {
  const sourceKey = typeof props.src === 'string'
    ? props.src
    : 'default' in props.src ? props.src.default.src : props.src.src;
  return <Image
    key={sourceKey}
    {...props}
    alt={alt}
    className={`smooth-image ${className}`}
    ref={image => {
      // Only opt pending images into the focus reveal. Server-rendered/cached images stay visible.
      if (image && !image.complete) {
        image.dataset.imageReady = 'false';
        return;
      }
      // Next may attach a cached image before any new load event is dispatched.
      if (image?.complete && image.naturalWidth > 0) {
        const source = image.currentSrc;
        void image.decode().catch(() => undefined).then(() => {
          if (image.isConnected && image.currentSrc === source) image.dataset.imageReady = 'true';
        });
      }
    }}
    onLoad={event => {
      // Next/Image invokes onLoad after decoding, avoiding a partially painted frame.
      event.currentTarget.dataset.imageReady = 'true';
      onLoad?.(event);
    }}
    onError={event => {
      event.currentTarget.dataset.imageReady = 'true';
      onError?.(event);
    }}
  />;
}
