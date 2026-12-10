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


Below-banner reveal refinement: the introduction heading and supporting copy now slide upward with staggered timing as they enter the reading area; the expertise block slides in from the right. The initial visibility check no longer treats a sliver at the bottom of the screen as already revealed.

`src/components/sections/expertise-accordion.tsx` implements the Follow the evidence tiles as native named details/summary controls with one open item. Selecting another closes the previous item. Opening uses a gentle content entrance; hover and keyboard focus create a soft radial highlight, and the open tile has a persistent accent. Native summary controls provide keyboard and expanded-state semantics; the browser handles closed-panel visibility. Reduced-motion preferences suppress movement. Live visual verification remains pending under the existing browser tooling restriction.

Accordion opening fix: native `details`/`summary` now handles click and keyboard toggling without React state. A shared `name` closes the previous tile, with an `onToggle` compatibility fallback. Removed the custom hidden/inert panel and zero-height grid rules. Hover ripple and open-tile highlighting remain. Lint/build and generated-markup checks pass; live browser verification remains pending.


Accordion layout refinement: the expertise photograph now has an independent responsive height and aligns to the top of the grid, so opening a tile cannot stretch or recrop it. Supported browsers animate the native details content height and opacity over 420ms, including closing; other browsers retain native toggling with the existing content entrance. Reduced-motion preferences disable the transition. The native exclusive accordion and hover ripple remain unchanged. Browser visual verification remains pending.


Image-loading refinement: all photographs use `src/components/ui/smooth-image.tsx` for an 800ms blur-to-focus reveal after decoding. Cached images are handled explicitly, and image-frame dimensions remain reserved to prevent layout shifts. Image-bearing scroll blocks reveal once rather than being hidden and replayed on viewport exit. Text-only scroll reveals retain their existing behaviour. Reduced-motion and no-JavaScript fallbacks remain available. Browser visual verification remains pending.


Blur-to-focus refinement: photographs now resolve from a restrained 7px blur to full sharpness over 800ms instead of fading from transparent. Cached images remain immediately sharp to avoid replay flicker. Change `--image-focus-blur` and `--image-focus-duration` in the root CSS tokens to tune the shared effect. Reduced-motion users receive a sharp image without transition. Live browser visual verification remains pending.

The below-banner introduction now uses opposing horizontal entrances: the eyebrow/heading slide in from the left and the supporting paragraph/CTA from the right, with a short stagger. Both are triggered by the existing reading-area observer and remain visible while in view. The effect is shorter on mobile and disabled for reduced motion.

Introduction trigger fix: intersection callbacks now check the actual intersection ratio, rather than accepting `isIntersecting` alone. The introduction requires 35% visibility in the reading area and uses explicit opposing keyframe entrances, including when initially in view. This avoids skipping transitions when hidden/visible styles are set in the same rendering frame. Reduced-motion handling is preserved.


## Current homepage text motion (supersedes earlier introduction experiments)

The introduction-specific thresholds, keyframes and hero text load animations have been reverted. `PageMotion` now discovers all homepage headings, paragraphs, captions, technique labels and accordion titles automatically. Only real scroll events trigger position checks, batched once per animation frame. Text entering the reading zone receives a left/right slide through the Web Animations API. It is not hidden beforehand, does not animate on mount, and stays steady until it has completely left the viewport. Scrolling back can replay it. Image blocks keep their one-time entrances, and decoded-image loading/ripple/accordion behaviours are unchanged.

All text-motion timing, distances and the reading zone are configured in `src/config/motion.ts`. Reduced-motion settings cancel active animations, and keyboard-focused controls stay steady. Browser visual verification remains pending under the existing tooling restriction.


## Native CSS motion update

The banner's staggered slide entrance is restored. Other homepage text now uses native CSS view timelines (`animation-timeline: view(block)` with an entry-to-focus range) in supporting browsers, so scrolling directly controls its slide and opacity without waiting for React callbacks. The previous JavaScript scroll implementation remains only as a fallback where view timelines are unsupported. Both implementations exclude banner text to avoid double animation, and reduced-motion settings disable motion. This supersedes the earlier removal of the banner entrance. Live browser verification is still pending; a browser name and preview URL have been requested to diagnose the reported difference between source changes and the user's screen.


## Local reflective sphere banner (prompt/3.js)

The supplied source is now represented by a local native WebGL scene in the homepage banner; there is no iframe or runtime CDN. The scene preserves its central idea: eighteen reflective gray/white/accent spheres attracted toward the centre, simple collisions, pointer repulsion and click/Enter/Space accent cycling. The site copy and navigation remain above the visual. The photographic banner stays as a fallback if WebGL fails.

- `src/components/visuals/sphere-banner-scene.tsx`: client canvas and lazy renderer loading.
- `src/lib/sphere-renderer.ts`: local mesh generation, studio-style reflective shaders, camera, resize/render lifecycle and input.
- `src/lib/sphere-physics.ts`: bounded attraction, contacts and pointer interaction.
- `src/config/sphere-scene.ts`: sphere count/radius, colours, camera and pixel-ratio budget.
- `src/content/homepage.ts`: scene instructions and fallback copy.

This is an adaptation of the supplied visual, not a verbatim execution of the WebGPU/React Three Fiber source. That reference imports an absent `./effects/SSGINode`, assigns an undeclared `finalColor`, and depends on Three.js, Fiber, Drei, Rapier and maath, which are not installed. npm package retrieval failed with DNS/network restrictions. The local version therefore uses native WebGL with procedural studio reflections and a small sphere simulation; it does not reproduce the source's SSR/SSGI/bloom/temporal-AA post-processing. No dependencies were added, and `prompt/3.js` remains unmodified. Reference files under `prompt/` are excluded from application linting.

The renderer caps pixel ratio, suspends offscreen/in hidden tabs, renders a static view for reduced-motion users and disposes graphics resources/listeners when unmounted. Tests cover the reference's sphere distribution, bounded/non-overlapping simulation and coincident-pointer handling. All ten tests and the production build pass. Live shader/rendering verification remains incomplete: the browser access host again reported unavailable. The build verifies TypeScript and bundling, not visual fidelity or browser GPU support.


## Pharmaceutical molecular art direction

The banner's loose sphere pile is now an abstract ball-and-stick scaffold with two connected rings, smaller atom-sized spheres, nineteen rounded bonds and a single highlighted inspection site. Pointer movement tilts the connected structure instead of scattering atoms; clicking/Enter/Space moves the highlight between configured sites. The palette uses slate, ice-white and the site's amber accent rather than cycling neon colours. A caption explicitly identifies the model as illustrative, not a specific compound.

Structure and bond data live in `src/lib/molecular-model.ts`; `src/config/sphere-scene.ts` controls colours, bond thickness and inspection sites. The renderer reuses its sphere geometry to draw rounded bonds with correct transformed normals. The simulation keeps the scaffold together while gently rotating. Tests verify graph connectivity, a single highlighted site, bounded positions, stable bond lengths and pointer response. Browser GPU visual verification remains pending; the previous native WebGL fallback and lifecycle handling are preserved.

## Integrated photographic/molecular banner

The 3D canvas now requests alpha transparency and clears to transparent pixels, allowing the existing laboratory photograph to remain visible behind and between the atoms/bonds. The white scene background, rectangular fade mask, visible interaction instructions, molecular caption and fallback badge were removed. Accessible canvas instructions remain available to assistive technology. If WebGL fails, the photograph remains without a technical message overlay.

The molecular viewport is smaller and positioned over the right side of the original photograph, with softened blue/ice materials, the existing amber highlight and a slight overall translucency. No new image or remote asset is needed. Pointer rotation and atom selection are retained. All ten tests, lint and production build pass. Final live compositing/visual verification remains pending under the existing browser tooling restriction.


Molecule visibility refinement: the model now sits above the banner tint, and a server-rendered molecular first frame remains visible until a non-empty WebGL frame has been verified. If loading, shader initialization or graphics support fails, this molecular illustration remains instead of reverting to the photograph alone. No instruction badges were reintroduced. Initial WebGL draw errors are logged, and renderer resources are cleaned up on initialization failure. The model's slow rotation now oscillates through a presentation-friendly angle so it does not disappear edge-on. Live browser verification remains pending.


## Microscope banner and brighter molecular materials

The homepage now uses `public/images/research-microscope-banner.png`, an original microscope/glass-slide image composed with clear space behind the molecular model. The bottle photo is preserved for other uses. No site palette or page background colours were changed. Model colours are brighter cyan-blue, pearl-white and amber; the static molecular first frame uses the same palette. The WebGL material exposure is slightly increased to keep it readable over the photograph.

Hero asset/copy: `src/content/homepage.ts`. Model colours: `src/config/sphere-scene.ts`. Image provenance and full generation prompt: `public/images/ASSETS.md`. The photo is illustrative, not the company's actual laboratory. Browser compositing verification remains pending.


## Consistent molecular brightness and optical-glass background

The live shader no longer applies the old Reinhard tone map and additional gamma adjustment to the already display-referred palette. A bright neutral fill preserves the configured atom colours, with restrained highlights/reflections rather than dark studio shading. Fill and reflection strength are centralised in `src/config/sphere-scene.ts`. This addresses the brightness drop when the static molecular poster hands off to the live renderer; final visual colour matching still requires browser review.

The hero now uses `public/images/research-optical-banner.png`: an original optical-glass prism/workbench composition with a quieter central/right area for the model. The microscope image is retained as an alternative. The site's palette and layout are unchanged. Full prompt and provenance are in `public/images/ASSETS.md`. Browser GPU/compositing verification remains pending.


### Shared motion pass

`src/components/layout/site-motion.tsx` coordinates route hero sequences, masked heading words, once-only viewport entrances and clipped image reveals and bounded desktop image parallax. Timing is centralized in `src/config/motion.ts`. The previous homepage CSS/JavaScript text animation systems were removed so the same properties are not animated twice. Hero lines use server-rendered masks; text and images remain visible without JavaScript. Reduced-motion settings cancel active animations and disable parallax. No scroll interception or pinned sections are used.

Navigation retains its original layout, with underline motion, a scroll-responsive shadow, and an always-mounted mobile menu that animates both opening and closing. The closed menu is inert. Filtered insight cards and apparatus rows use captured positions to animate retained results and stagger incoming results. Native details controls retain their behavior while supported browsers interpolate their content height.

GSAP/ScrollTrigger were requested, but no local package was available and registry access failed with DNS resolution errors. This pass uses the browser Web Animations API and IntersectionObserver without adding dependencies. Lint, production build and the existing motion/catalogue tests pass. Live desktop/mobile visual QA is pending: the environment rejected the preview server with `listen EPERM`, and the browser access host was unavailable.

Text and image entrance triggers are now retired after their first reveal. Nested reveal targets are also guarded against duplicate entrances, and the 600+ counter counts up once per mount before remaining at its final value. Scrolling away and back no longer resets visible content.
#   P h a r m a - w e b s i t e  
 