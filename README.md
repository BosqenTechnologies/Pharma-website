# Avenor Research — image-led website

A visual prototype for pharmaceutical impurity research and consulting. Avenor is a temporary identity, the contact address is fictional, and service descriptions require client approval. Enquiries are not delivered or stored.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:3000. Checks: `npm test`, `npm run lint`, `npm run build`.

## Current design

The homepage was rebuilt around original laboratory photographs, Work Sans headlines and body text and a glacier-blue, graphite and apricot palette. The previous 3D model, pinned scroll sequence and their unused files were removed.

The hero keeps the original bottle photograph fixed, with liquid-surface ripples inside the vial. The photograph and SVG share one coordinate system, keeping the effect aligned as the banner crops on mobile and desktop. There are no slideshow or pause controls. This is a decorative CSS/SVG effect, not video or interactive 3D. Additional motion includes subtle image zoom on hover, section entrances and native expandable expertise descriptions. Reduced-motion preferences disable visual animation. Core sections remain visible without animation JavaScript.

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
- `src/components/visuals/bottle-ripple.tsx`: photograph-aligned ripples that respond to scrolling.
- `src/lib/ripple-motion.ts`: bounded scroll acceleration, opening intensity and settling behaviour.
- `src/components/sections/page-motion.tsx`: progressive section entrances.
- `src/components/forms/`: local challenge handoff and enquiry validation.
- `src/config/typography.ts`: the single project-wide font family, matching stylesheet URL and browser fallback. Files under `public/fonts/` are retained assets and are not loaded.
- `public/images/`: locally saved original illustrative imagery. See [asset notes](public/images/ASSETS.md) for prompts and provenance.

## Verification

- Lint and production build passed, including strict TypeScript and prerendering.
- All three catalogue tests passed.
- Generated-page headings, internal routes, linked anchors and local asset references are checked separately.
- Browser visual and live interaction verification remains incomplete: browser access was unavailable, and the native Chrome tool timed out. The image controls and motion must still be reviewed in a live browser. No claim of browser-verified animation is made.

No new dependencies, backend services, CMS, analytics or deployment were added. Company capabilities, apparatus inventory, scientific workflow and editorial content remain subject to client confirmation. The generated imagery does not depict the company's actual facilities or staff.

## Photographic inner pages and automatic hero playback

All five inner pages now use illustrated headers. About adds photographic mindset/collaboration sections, Expertise pairs each entry with imagery, Insights includes photographic article covers, Apparatus adds a technique-led introduction, and Contact includes a visual preparation guide. Image metadata and captions are centralised in `src/content/visuals.ts`; the shared figure is `src/components/ui/editorial-image.tsx`.

The homepage slideshow has been replaced with a fixed bottle banner and repeating liquid-surface ripples inside the photographed vial. Slideshow controls, timers and their obsolete tests were removed. CSS container units keep the image and effect in the same coordinate system. The effect is decorative and remains static under reduced-motion preferences. It starts with a stronger wave, accelerates with scrolling in either direction, and smoothly settles to a gentle baseline. Animation runs only while the hero is visible and the tab is active. Live browser visual verification remains pending under the existing tooling restriction.

Ripple verification: three motion tests cover opening intensity, scroll acceleration in both directions, settling and bounded motion after large scroll jumps. All six tests, lint and production build pass. Live visual verification remains pending under the existing browser tooling restriction.

Ripple visibility fix: the ripple layer now sits above banner shading, idle contrast is stronger, startup observes the actual hero rather than the SVG, and a CSS fallback animates before the scroll controller starts. Reduced-motion users retain a static surface highlight. A new test checks that at least one ring remains clearly visible at every phase; all seven tests, lint and build pass. Live browser visual verification remains pending.

## Work Sans

Work Sans is used site-wide for headings, navigation, forms and body text, with the existing text sizes retained. The variable 100–900 weight range is requested through a Google Fonts stylesheet in `src/app/layout.tsx`, with preconnections and `display=swap`. A local Geist fallback remains available if the stylesheet cannot load. The build environment cannot resolve external font-download hosts, so the Work Sans binary could not be self-hosted here; the browser downloads it directly. To self-host later, add the licensed font file under `public/fonts/` and switch to `next/font/local`. Live Work Sans rendering has not been browser-verified in this environment.

## One project-wide font setting

Change only `family` in `src/config/typography.ts` to select the site's font. That file derives both the Google Fonts stylesheet URL and the shared `--font-family` value. The root layout applies this variable to every route. All headings, body copy, buttons, navigation, form controls, captions, code and SVG text use that same token or inherit it. There are no separate heading/body font families or active Manrope/Geist loaders. Font sizes and weights stay separately controlled by the design tokens.

Work Sans currently loads from Google Fonts, with Arial/system sans-serif only as a network fallback. External font downloads are blocked in the execution environment; actual browser font loading remains unverified. Historical fallback-font notes above are superseded by this configuration.

## Homepage component motion

The homepage now uses left/right slide-ins for split text, zoom entrances for photos and the apparatus count, staggered upward entrances for process steps/article cards, and a staggered hero introduction. Expertise descriptions animate when opened. `src/config/motion.ts` controls the viewport focus area; duration, distance, stagger and easing are central CSS tokens. On small screens, distances and stagger times are shorter.

The focus observer reveals components inside the viewport's reading area. A separate exit observer resets them only after a complete viewport exit, allowing replay when scrolling back without making currently read content disappear. Keyboard focus reveals the relevant content immediately. With JavaScript unavailable, content stays visible; reduced-motion preferences disable movement, including when changed during the session. Live browser visual verification remains pending under the existing tooling restriction.
