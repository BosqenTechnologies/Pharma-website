# Avenor Research — image-led website

A visual prototype for pharmaceutical impurity research and consulting. Avenor is a temporary identity, the contact address is fictional, and service descriptions require client approval. Enquiries are not delivered or stored.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:3000. Checks: `npm test`, `npm run lint`, `npm run build`.

## Current design

The homepage was rebuilt around original laboratory photographs, large Manrope headlines, readable Geist body text and a glacier-blue, graphite and apricot palette. The previous 3D model, pinned scroll sequence and their unused files were removed.

The hero keeps the original bottle photograph fixed, with a droplet falling inside the vial and a small liquid-surface ripple. The photograph and SVG share one coordinate system, keeping the effect aligned as the banner crops on mobile and desktop. There are no slideshow or pause controls. This is a decorative CSS/SVG effect, not video or interactive 3D. Additional motion includes subtle image zoom on hover, section entrances and native expandable expertise descriptions. Reduced-motion preferences disable visual animation. Core sections remain visible without animation JavaScript.

All six routes remain available: Home, About, Expertise, Apparatus, Insights and Contact. The apparatus catalogue supports search, technique filters, pagination, expandable entries and enquiry prefill. It contains 12 illustrative records; the client's planned collection figure is 600+. Tests cover a separate 607-record fixture.

## Editing

- `src/config/site.ts`: working identity, tagline, contacts and shared labels.
- `src/config/navigation.ts`: reusable navigation and contact CTA.
- `src/content/homepage.ts`: new homepage copy, image references, scene labels and CTAs.
- `src/content/home.ts`: shared challenge form, approach diagram and process copy.
- `src/content/about.ts`, `expertise.ts`, `insights.ts`, `contact.ts`, `apparatus.ts`: page copy and typed repeated content.
- `src/app/globals.css`: the replacement design system, central palette/type tokens and responsive layouts.
- `src/components/sections/rebuilt-homepage.tsx`: modular homepage composition.
- `src/components/sections/image-led-hero.tsx`: fixed bottle banner.
- `src/components/visuals/bottle-droplet.tsx`: photograph-aligned droplet and ripple artwork.
- `src/components/sections/page-motion.tsx`: progressive section entrances.
- `src/components/forms/`: local challenge handoff and enquiry validation.
- `public/fonts/`: self-hosted Manrope and Geist; Manrope's OFL licence is included.
- `public/images/`: locally saved original illustrative imagery. See [asset notes](public/images/ASSETS.md) for prompts and provenance.

## Verification

- Lint and production build passed, including strict TypeScript and prerendering.
- All three catalogue tests passed.
- Generated-page headings, internal routes, linked anchors and local asset references are checked separately.
- Browser visual and live interaction verification remains incomplete: browser access was unavailable, and the native Chrome tool timed out. The image controls and motion must still be reviewed in a live browser. No claim of browser-verified animation is made.

No new dependencies, backend services, CMS, analytics or deployment were added. Company capabilities, apparatus inventory, scientific workflow and editorial content remain subject to client confirmation. The generated imagery does not depict the company's actual facilities or staff.

## Photographic inner pages and automatic hero playback

All five inner pages now use illustrated headers. About adds photographic mindset/collaboration sections, Expertise pairs each entry with imagery, Insights includes photographic article covers, Apparatus adds a technique-led introduction, and Contact includes a visual preparation guide. Image metadata and captions are centralised in `src/content/visuals.ts`; the shared figure is `src/components/ui/editorial-image.tsx`.

The homepage slideshow has been replaced with a fixed bottle banner and a repeating droplet/ripple effect inside the photographed vial. Slideshow controls, timers and their obsolete tests were removed. CSS container units keep the image and effect in the same coordinate system. The effect is decorative, needs no JavaScript and is hidden under reduced-motion preferences. Live browser visual verification remains pending under the existing tooling restriction.
