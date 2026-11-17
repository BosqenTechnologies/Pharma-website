# Codex Implementation Brief

## Visual-First Pharmaceutical Impurity Research Website

**Instruction to Codex:** This document is the complete project brief
for the first visual implementation. Follow the specifications below
directly. Do not browse the web, research competitors, inspect external
design references, or search for additional inspiration. Do not visit
Synthite or any other website. All required business context, visual
direction, page structure, sample copy, interactions and architecture
guidance are contained in this document.

Build the first visual version only. The priority is a distinctive,
premium, responsive website and maintainable code architecture. SEO/AEO
strategy, CMS, backend integrations and advanced technical work will be
addressed in a later phase.

------------------------------------------------------------------------

# 1. Project overview

Build a premium corporate website for a company operating in
pharmaceutical impurity research, analytical investigation and technical
consulting.

The business model supplied by the client during an initial meeting:

-   Identify and analyse impurities present in pharmaceutical drug
    products.
-   Investigate potential sources and causes of impurities.
-   Provide technical recommendations to reduce or eliminate impurities.
-   Help pharmaceutical companies understand impurity-related analytical
    challenges.
-   Use research and technical expertise to support pharmaceutical
    businesses.

The client has not yet supplied its final company name, logo, brand
colours, contact details, complete service list, laboratory
capabilities, certifications, team information, case studies or approved
technical claims.

**Never invent these details.** Use centralised, clearly labelled
placeholders and draft copy. Make it possible to replace unknown details
by editing configuration/content files rather than searching through
page components.

## Positioning

Present the business as a **pharmaceutical impurity research and
scientific solutions partner**, not as: - A medicine manufacturer. - An
online pharmacy. - A hospital or healthcare provider. - A generic
pharmaceutical product catalogue. - A generic laboratory stock-template
website.

The website should communicate: 1. Scientific understanding. 2.
Analytical investigation. 3. Technical problem-solving. 4. Research-led
expertise. 5. Collaboration with pharmaceutical companies.

Use careful language. The company may help investigate impurities and
recommend approaches, but do not claim guaranteed impurity elimination,
regulatory approval, patient outcomes or validated capabilities without
client confirmation.

------------------------------------------------------------------------

# 2. Design reference translated into implementation instructions

The business and experience reference considered for this project is
Synthite's corporate website. This brief contains the design
observations and the adaptation required. **Codex must not open or
research that reference.**

The relevant corporate website patterns to adapt are:

### A. Corporate navigation with clear content groups

The reference uses a prominent top-level navigation with grouped
company, solutions, capabilities, innovation and contact destinations.

Adapt this into a compact navigation: - Home - About - Expertise -
Research & Insights - Contact

Use a clear, contrasting **Discuss a Challenge** button on the right.

On desktop, use a clean horizontal header. If a dropdown is used, keep
it simple and keyboard accessible. On mobile, use a well-designed
slide-down or slide-over menu with a clear close action.

### B. Hero that states the company's value proposition

The reference leads with a large headline, concise explanatory text and
a strong next action.

Adapt the hero to: - State clearly that the company works on
pharmaceutical impurity investigation and technical recommendations. -
Use one strong headline, not a collection of slogans. - Add a short
supporting paragraph. - Provide a primary CTA: **Discuss an Impurity
Challenge**. - Provide a secondary CTA: **Explore Our Expertise**. -
Place an elegant scientific molecular visual alongside or behind the
copy.

### C. A direct "Ask Our Scientist" interaction

The reference gives visitors a way to describe a challenge and begin a
conversation.

Adapt this into a visually prominent **Describe Your Challenge** panel.
It may include: - A short text input or textarea. - Example prompts such
as "Impurity identification", "Unexpected degradation product",
"Nitrosamine-related question". - A button labelled **Start a
Discussion**.

For this first visual version, the interaction can validate the input
and show a demo confirmation or route the visitor to the contact page
with the entered text. Do not claim that a scientist has received the
query. Do not connect to an external service yet.

### D. "What we do" section

The reference explains its solutions before asking visitors to explore
more.

Adapt this into a concise section explaining the company's role in
impurity research: - Understand the analytical challenge. - Investigate
the impurity profile. - Interpret potential causes. - Recommend
technical next steps.

Use a balanced split layout with editorial copy on one side and a
scientific illustration or layered data visual on the other.

### E. Capabilities section

The reference presents capabilities as a coherent offering rather than a
plain list.

Adapt this into an **Areas of Investigation** or **Scientific
Expertise** section. Use a structured card grid with short descriptions.
Treat all items as draft areas until confirmed by the client.

### F. Research and innovation section

The reference uses a dedicated innovation/R&D moment to reinforce
technical depth.

Adapt this into **Research & Insights**: - Feature one large editorial
article card. - Show two or three smaller article cards. - Use topic
tags, short summaries and reading-time placeholders. - Make the section
feel like a credible scientific knowledge hub.

Use draft article titles only. Do not invent experimental findings,
study outcomes, regulatory interpretations or citations.

### G. Collaboration-focused closing CTA

The reference closes with a strong partnership message and direct
contact options.

Adapt this into a dark, visually distinctive **Let's Investigate the
Challenge Together** section: - Short collaboration-focused heading. -
Brief copy for pharmaceutical companies and technical teams. - CTA to
contact the company. - Optional secondary CTA to explore research.

### H. Useful footer hierarchy

Use a structured footer with: - Brand and short description. - Main
navigation. - Expertise links. - Research links. - Contact
placeholders. - Optional newsletter UI only if it can be shown honestly
as a non-connected prototype.

Do not add fake certifications, awards, customer logos, statistics,
locations or social accounts.

------------------------------------------------------------------------

# 3. Art direction and visual system

Create an original design inspired by the corporate/scientific patterns
above, not a copy of another website.

## 3.1 Brand character

The visual personality should be: - Scientific. - Premium. - Precise. -
Calm. - Confident. - Contemporary. - Collaborative. - International in
quality.

The site should feel like a specialist scientific partner that can speak
to pharmaceutical R&D, analytical development, quality and technical
teams.

## 3.2 Colour palette

Use CSS variables as the source of truth. Suggested starting palette:

  Token             Suggested value   Usage
  ----------------- ----------------- ---------------------------------
  Ink / midnight    `#071B2B`         Main dark backgrounds, headings
  Deep navy         `#0B2A40`         Hero, footer, dark cards
  Scientific teal   `#087E8B`         Primary accent
  Electric cyan     `#43D9E6`         Small highlights, visual glow
  Pale aqua         `#EAF7F7`         Soft section backgrounds
  Cool white        `#F7FAFC`         Main page background
  Pure white        `#FFFFFF`         Cards and contrast areas
  Slate             `#536575`         Body text
  Muted slate       `#81909C`         Secondary labels
  Border            `#DCE6EA`         Dividers and card outlines

These are proposed design tokens, not confirmed client brand colours.
Keep all colours centralised so the palette can be changed in one place.

Use cyan and teal sparingly. Avoid making every element glow or using
saturated gradients everywhere.

## 3.3 Typography

Use a refined sans-serif typography system: - Headings: a modern
editorial sans such as Geist or a similar locally available web font. -
Body: a highly readable sans-serif. - Small labels: compact uppercase or
tracked text, used sparingly.

Use a clear type scale: - Large hero heading with controlled line
length. - Strong section headings. - Comfortable body line-height. -
Small eyebrow labels for section context. - Avoid excessively thin
weights or tiny text.

Use `next/font` or another appropriate local/self-hosted font strategy.
Do not depend on external font loading at runtime if avoidable.

## 3.4 Layout and spacing

-   Use a consistent max-width content container.
-   Use generous desktop spacing.
-   Use a consistent spacing scale.
-   Alternate dark and light sections to create rhythm.
-   Use asymmetrical editorial layouts where they improve visual
    interest.
-   Keep content widths readable.
-   Avoid overly rounded, pill-shaped cards everywhere.
-   Use moderate corner radii and fine borders.
-   Ensure the layout feels composed, not like a collection of unrelated
    components.

## 3.5 Imagery and scientific graphics

Prefer original SVG/CSS-based scientific illustrations for: - Molecular
structures. - Connected atoms and bonds. - Molecular grids. - Analytical
signal lines. - Chromatogram-inspired abstract visuals. - Layered
scientific diagrams. - Abstract laboratory/data motifs.

Do not use an actual drug brand logo, medicine pack or real client
identity without supplied assets and approval.

Do not use random external image URLs. If a photographic placeholder is
necessary, create a local placeholder asset or use a clearly replaceable
image component with a local fallback. The site must not break if no
client photography is available.

------------------------------------------------------------------------

# 4. Homepage --- exact visual and content specification

Build the homepage in the following order.

## Section 1: Header

Desktop: - Left: temporary wordmark, such as `[Company Name]`, with a
small abstract molecular mark. - Centre/right: Home, About, Expertise,
Research & Insights. - Far right: outlined or filled CTA, **Discuss a
Challenge**. - Sticky header may be used, but keep its height compact
and its scroll behaviour subtle.

Mobile: - Wordmark on left. - Menu toggle on right. - Accessible mobile
navigation panel. - Contact CTA visible inside the menu.

The brand name and navigation labels must come from configuration files.

## Section 2: Hero

Use a premium split composition: - Left side: eyebrow, H1, supporting
paragraph, two CTAs. - Right side: large molecular 3D-inspired visual. -
Background: deep midnight/navy with subtle teal/cyan lighting and fine
technical grid details.

Suggested draft copy:

Eyebrow: `PHARMACEUTICAL IMPURITY RESEARCH`

Headline:
`Clarity in every impurity. Confidence in every investigation.`

Supporting copy:
`We help pharmaceutical teams investigate impurity-related challenges, understand analytical findings and evaluate technical paths forward.`

Primary CTA: `Discuss an Impurity Challenge`

Secondary CTA: `Explore Our Expertise`

Small supporting line:
`Research-led thinking for complex pharmaceutical questions.`

All copy must live in the homepage content file, not inline in the
component.

### Hero molecular visual

Build a sophisticated, lightweight visual: - Central molecular cluster
with connected nodes and fine bonds. - A few orbiting or offset
particles. - Subtle depth from layered circles, blur and CSS
transforms. - Slow, restrained movement. - Optional small labels such as
`IDENTIFY`, `INVESTIGATE`, `INTERPRET`, treated as visual annotations
rather than claims. - No large, distracting animation. - Ensure the
visual does not obscure the headline or CTA. - Provide a static fallback
for reduced-motion users.

Use SVG and CSS transforms where possible. Avoid adding Three.js/WebGL
in this phase.

## Section 3: Challenge-led entry panel

Create a visually distinctive light panel or dark-to-light transition
immediately after the hero.

Heading: `Every analytical challenge starts with a question.`

Supporting copy:
`Tell us what you are investigating. We can start with the question, the observed impurity or the technical uncertainty.`

Input placeholder: `Describe your pharmaceutical impurity challenge...`

Example prompt chips: - `Unexpected impurity` - `Degradation product` -
`Nitrosamine-related question` - `Impurity profiling`

Button: `Start a Discussion`

Prototype behaviour: - Visitor can enter text. - Example chips populate
the input. - Submit validates non-empty text. - Submit routes to
`/contact` or shows a local demo state. - If routing to contact, carry
the text through a query parameter or local component state only if
implemented reliably. - Clearly treat this as a prototype. No email or
external submission occurs.

## Section 4: What we do

Eyebrow: `WHAT WE DO`

Heading:
`Turning complex impurity questions into clearer technical direction.`

Body:
`Pharmaceutical impurity challenges can involve multiple possible sources, analytical questions and technical considerations. A structured investigation helps teams understand what is known, identify what needs further evaluation and consider appropriate next steps.`

Create a split layout: - Left: copy and CTA `Explore Our Approach`. -
Right: a layered scientific diagram with four connected stages: 1.
Understand the challenge. 2. Investigate the impurity. 3. Interpret the
findings. 4. Recommend next steps.

Label the diagram as an illustrative approach, not the client's
confirmed SOP or validated workflow.

## Section 5: Areas of investigation

Eyebrow: `SCIENTIFIC EXPERTISE`

Heading:
`A closer look at the questions behind pharmaceutical impurities.`

Intro:
`Explore key impurity-related topics and analytical challenges. Final service descriptions will be confirmed with the scientific team.`

Use a refined 3-column desktop card grid, 2-column tablet and 1-column
mobile.

Draft cards: 1. **Impurity Identification** --- Understanding the
identity and characteristics of an observed impurity. 2. **Impurity
Profiling** --- Organising and interpreting impurity-related analytical
information. 3. **Root-Cause Investigation** --- Exploring potential
sources and contributing factors. 4. **Degradation Products** ---
Investigating changes that may lead to degradation-related impurities.
5. **Nitrosamine Questions** --- A focused area for nitrosamine-related
research and technical discussion. 6. **Technical Recommendations** ---
Evaluating potential technical paths to address an identified challenge.

These are draft content categories only. Keep the cards data-driven and
easy to remove, rename or edit. Do not claim every item is a confirmed
service.

Card design: - Small numbered or abstract scientific icon. - Strong
title. - Two-line description. - Subtle hover elevation/border/arrow
movement. - Avoid generic icon overload.

## Section 6: Investigation approach

Use a full-width deep navy section with an elegant connected-line
process visual.

Eyebrow: `A STRUCTURED WAY FORWARD`

Heading: `From an observed impurity to an informed next step.`

Four stages: - **01 --- Frame the question:** Understand the product
context and the analytical concern. - **02 --- Examine the evidence:**
Review the available impurity information and relevant analytical
observations. - **03 --- Interpret the possibilities:** Consider
potential explanations and what may need further investigation. - **04
--- Recommend next steps:** Outline technical considerations and
possible paths for follow-up.

Add a small note:
`Illustrative process — final methodology and service scope to be confirmed by the client.`

## Section 7: Research & Insights preview

Eyebrow: `RESEARCH & INSIGHTS`

Heading: `Useful perspectives on complex impurity topics.`

Intro:
`A growing knowledge space for pharmaceutical impurity research, analytical questions and technical understanding.`

Layout: - One large featured editorial card. - Two smaller article
cards. - Topic labels. - Draft reading-time values. - CTA
`Explore All Insights`.

Draft article titles: -
`Understanding Pharmaceutical Impurities: A Practical Introduction` -
`What Are Degradation Products in Pharmaceutical Formulations?` -
`An Introduction to Nitrosamine-Related Impurity Questions`

Important: - Mark sample articles as draft content in the data. - Do not
invent research findings, test results, regulatory positions or
scientific references. - The article cards should look realistic but
remain easy to replace. - Do not imply that draft articles have been
scientifically reviewed or published.

## Section 8: Collaboration CTA

Use a bold visual section with a dark background and a large abstract
molecular or analytical graphic.

Eyebrow: `LET'S COLLABORATE`

Heading: `Have an impurity challenge that needs a closer look?`

Supporting copy:
`Start a conversation about the analytical question, the information available and the technical direction you need to explore.`

Primary CTA: `Talk to Our Team`

Secondary CTA: `Explore Research`

Use strong spacing and clear hierarchy. This should be one of the most
memorable sections on the page.

## Section 9: Footer

Create a premium multi-column footer: - Brand mark and short company
description. - Main navigation. - Expertise links. - Research links. -
Contact details. - Optional social links only if configured. - Copyright
line.

Use `[Company Name]`, `[Business Email]`, `[Phone Number]` and
`[Address]` as placeholders. Hide empty optional rows rather than
showing broken links or invented data.

------------------------------------------------------------------------

# 5. Inner pages

Build visual first-pass pages using the same design system.

## 5.1 About --- `/about`

Page hero: - Eyebrow: `ABOUT THE COMPANY` - Heading:
`Scientific thinking for complex pharmaceutical questions.` - Supporting
paragraph explaining the company's research-oriented role, written as
draft copy.

Sections: 1. Company introduction. 2. Scientific mindset and approach.
3. Mission and vision placeholders. 4. Team/leadership placeholder area.
5. Collaboration CTA.

Do not invent founding date, company history, leadership names, years of
experience, facilities, customer list or achievements.

## 5.2 Expertise --- `/expertise`

Hero: - Eyebrow: `AREAS OF EXPERTISE` - Heading:
`Explore the questions behind pharmaceutical impurities.` - Supporting
copy.

Display the same data-driven expertise categories from the homepage in a
more detailed layout.

Each item can have: - Title. - Short summary. - Longer draft
description. - Related topics. - Contact CTA.

Keep all service descriptions in a central data file. Do not duplicate
content between homepage and expertise page.

## 5.3 Research & Insights --- `/insights`

Hero: - Eyebrow: `KNOWLEDGE & RESEARCH` - Heading:
`Explore impurity science, one question at a time.` - Supporting copy.

Page layout: - Featured article. - Category/topic filter UI. - Article
grid. - Search field if it can work locally against the draft article
data. - Clear empty state. - Contact CTA.

Use editorial typography and comfortable line lengths.

## 5.4 Contact --- `/contact`

Hero: - Eyebrow: `START A CONVERSATION` - Heading:
`Tell us what you are investigating.` - Supporting copy.

Layout: - Left: contact introduction and configurable contact details. -
Right: enquiry form.

Form fields: - Name. - Company. - Work email. - Phone (optional). - Area
of interest. - Message.

Use validation and clear field labels. Add loading/success/error visual
states if appropriate.

This is a front-end prototype. Do not claim messages are delivered or
stored. Make the submit handler easy to connect to a real backend later.

------------------------------------------------------------------------

# 6. Shared interactions and animation

Implement only interactions that improve the experience: - Header
dropdown or mobile menu. - Smooth but accessible anchor scrolling. -
Subtle card hover states. - Hero molecular animation. - Small entrance
transitions for sections. - Challenge prompt chips. - Local article
search/filter. - Contact form validation and demo success state.

Rules: - Respect `prefers-reduced-motion`. - Keep animations subtle and
purposeful. - Avoid scroll-jacking. - Avoid cursor-following effects
that interfere with usability. - Avoid constant high-frequency
movement. - Ensure core content remains visible and understandable if
JavaScript animation fails. - Avoid large client-side bundles.

------------------------------------------------------------------------

# 7. Maintainable project architecture --- mandatory

The company identity and approved content are not yet known. The website
must be structured so future client details can be updated centrally.

**Do not hardcode brand strings, page copy, labels, contact information,
service names or article titles inside visual components.**

Use a clean architecture similar to:

``` text
src/
  app/
    layout.tsx
    page.tsx
    about/
      page.tsx
    expertise/
      page.tsx
    insights/
      page.tsx
    contact/
      page.tsx

  components/
    layout/
      site-header.tsx
      site-footer.tsx
      mobile-navigation.tsx
      page-container.tsx
    sections/
      hero-section.tsx
      challenge-panel.tsx
      what-we-do-section.tsx
      expertise-grid.tsx
      process-section.tsx
      insights-preview.tsx
      collaboration-cta.tsx
    visuals/
      molecular-hero.tsx
      molecular-illustration.tsx
      investigation-diagram.tsx
    forms/
      challenge-form.tsx
      contact-form.tsx
    ui/
      button.tsx
      section-heading.tsx
      card.tsx
      input.tsx

  config/
    site.ts
    navigation.ts
    theme.ts

  content/
    home.ts
    about.ts
    expertise.ts
    insights.ts
    contact.ts

  types/
    site.ts
    navigation.ts
    content.ts
    forms.ts

  lib/
    utils.ts
    constants.ts

  styles/
    ...
```

You may refine this structure, but preserve the separation of concerns.

## 7.1 Central site configuration

Create `src/config/site.ts` as the single source of truth for: - Company
name. - Short brand name. - Tagline. - Short description. - Temporary
logo/wordmark text. - Email. - Phone. - Address. - Website URL. - Social
links. - Copyright name.

Use values such as: - `[Company Name]` - `[Business Email]` -
`[Phone Number]` - `[Office Address]`

Do not scatter these placeholders across components.

## 7.2 Navigation configuration

Create `src/config/navigation.ts` for: - Navigation labels. - Route
paths. - CTA label and destination. - Optional dropdown items.

The header and footer should consume this data rather than defining
their own separate navigation strings.

## 7.3 Content files

Keep all page content in separate typed files: - `src/content/home.ts` -
`src/content/about.ts` - `src/content/expertise.ts` -
`src/content/insights.ts` - `src/content/contact.ts`

Store repeated cards as arrays of objects. Reuse the same expertise data
across homepage and expertise page. Reuse the same article data across
homepage and insights page.

## 7.4 Theme tokens

Create central design tokens in CSS variables and the existing
Tailwind-compatible styling setup.

Keep colour, typography, spacing, radius, border and shadow values
centralised. Avoid repeated raw colour literals in individual
components.

## 7.5 Types

Define types for: - Site configuration. - Navigation items. - CTA
links. - Expertise items. - Article/insight cards. - Page section
headings. - Contact form fields. - Social links.

Use TypeScript strictly. Avoid `any`.

## 7.6 Optional content

If a company detail, social link, image, statistic, team member or
section is not supplied: - Do not invent it. - Hide the optional element
cleanly, or show an explicit development placeholder where
appropriate. - Keep the page layout balanced when optional content is
absent.

The future goal is that the client can provide its company name, logo,
approved copy, contact details and brand colours, and the developer can
update a small set of configuration/content files without rewriting
components.

------------------------------------------------------------------------

# 8. Technical implementation constraints for this phase

Use the existing project if it has already been initialised. If the
folder is empty, initialise Next.js in the current folder. Never create
a nested project.

Preferred stack: - Next.js App Router. - TypeScript. - Tailwind CSS. -
shadcn/ui where useful. - Lucide React. - Motion for React for selected
animations.

Implementation: - Server Components by default. - Client Components only
for interactions and animations. - Semantic HTML. - Accessible labels
and focus states. - Responsive mobile-first layouts. - Reusable
components. - Consistent naming. - No giant page component. - No
unnecessary dependencies. - No fake external API calls. - No broken or
invented external asset URLs. - No fake testimonials, customer logos,
case studies, statistics, awards or certifications.

Do not implement advanced SEO/AEO, JSON-LD, sitemap, CMS, database,
authentication, CRM, analytics or real email delivery in this phase.
Keep the architecture ready for them.

------------------------------------------------------------------------

# 9. Responsive design requirements

Check the website at: - Mobile: 375--390px. - Tablet: around 768px. -
Desktop: around 1440px.

Mobile requirements: - Header must not overflow. - Hero copy must appear
before or alongside a compact visual. - Molecular artwork must scale
down and not dominate the viewport. - Cards become a single column or
intentional horizontal scrollers only when useful. - Form controls must
be comfortable to tap. - Buttons should have sufficient touch targets. -
No horizontal page scrolling. - Footer columns should stack cleanly.

Desktop requirements: - Use a clear max-width container. - Hero should
feel spacious and balanced. - Use split layouts and asymmetry
intentionally. - Maintain readable paragraph widths. - Keep visual and
text hierarchy strong.

------------------------------------------------------------------------

# 10. Definition of done for the visual phase

Before stopping, verify:

-   [ ] Homepage visual structure is complete.
-   [ ] About page exists.
-   [ ] Expertise page exists.
-   [ ] Insights page exists.
-   [ ] Contact page exists.
-   [ ] Header and footer are reusable.
-   [ ] Navigation works on desktop and mobile.
-   [ ] Challenge panel works as a local prototype.
-   [ ] Contact form validates locally.
-   [ ] All company-specific strings are centralised.
-   [ ] Page copy and repeated content are stored in separate files.
-   [ ] Design tokens are centralised.
-   [ ] No invented client facts are presented as true.
-   [ ] Layout works at mobile, tablet and desktop sizes.
-   [ ] Reduced-motion preference is respected.
-   [ ] No broken assets or obvious console errors.
-   [ ] Lint and production build checks pass, or any existing unrelated
    failures are clearly reported.

------------------------------------------------------------------------

# 11. Execution order

Work in small, reviewable steps.

### Step 1 --- Inspect and establish foundation

-   Inspect the current project.
-   Confirm whether Next.js is initialised.
-   Check existing dependencies and styling.
-   Preserve useful existing work.
-   Establish the folder structure, types, central config and content
    files.

### Step 2 --- Build the design system

-   Define CSS variables and theme tokens.
-   Set typography.
-   Create buttons, cards, section headings and containers.
-   Build the shared header and footer.

### Step 3 --- Build the homepage

-   Implement the hero and molecular visual.
-   Implement challenge panel.
-   Implement what-we-do, expertise, process, insights and collaboration
    sections.
-   Ensure the complete page has strong visual rhythm.

### Step 4 --- Build the inner pages

-   About.
-   Expertise.
-   Insights.
-   Contact.

### Step 5 --- Polish and verify

-   Responsive checks.
-   Accessibility checks.
-   Interaction checks.
-   Reduced-motion checks.
-   Lint and production build.

At the end, report: 1. What was implemented. 2. The resulting folder
structure. 3. Which files control company name, tagline, brand colours,
navigation, contact details and page content. 4. Which content is
placeholder/draft and needs client confirmation. 5. Dependencies
installed. 6. Lint/build results and remaining issues.

**Stop after this visual-first implementation and wait for review. Do
not proceed to advanced SEO/AEO or backend work without further
instruction.**

------------------------------------------------------------------------

# Final instruction

Build a distinctive, polished, premium scientific corporate website for
a pharmaceutical impurity research and technical consulting business.

The design should combine: - Clear corporate positioning. - A strong
scientific hero. - A direct challenge-led entry point. - Capabilities
presented as structured expertise. - An editorial research/insights
area. - A collaboration-focused conversion path. - A refined, useful
footer.

The codebase must be modular and maintainable, with company identity,
navigation, copy, service labels, article data and design tokens
separated from presentation components.

**Do not browse, research, or ask Codex to inspect any reference
website. This brief is the complete source of instructions for this
phase.**
