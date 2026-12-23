---
name: prelakay-landing
description: Design, implement, and polish the Prelakay public landing page, especially its hero, navigation, calls to action, and responsive motion. Use with the Prelakay brand and product skills; do not use for PWA or dashboard screens.
---

# Prelakay landing

Use this skill for the public marketing site. Load `prelakay-overview`, `prelakay-ui`, and `prelakay-elite` for product facts, brand rules, and shared interface patterns. `docs/DESIGN-PRELAKAY.md` and `docs/DESIGN.md` define the brand. User-provided prototypes and briefs define the requested visual reference.

## Scope and direction

- Preserve the requested step-by-step scope. A request focused on the header and hero must not redesign lower landing sections.
- Adapt references to Prelakay; do not copy another site's wording, logo, palette, or product claims.
- Use Fraunces for headings, Onest for UI text, the warm white/black/Lagon palette, and real product or store imagery. Never invent usage statistics, testimonials, or partner logos.
- Keep the CTA concrete and linked to a verified destination. Use sentence case and French vouvoiement.
- Before choosing among multiple viable component patterns, ask which one the user prefers and offer a compact comparison: `[component] · [how it will be built] · [adaptation to Prelakay]`. Skip the question when the user already named the pattern or supplied a clear reference.

## Header and navigation

- Prefer the user's explicit navigation pattern. For a morphing navigation, the trigger, panel, links, and preview image should read as one spatial transition; hovering/focusing a link changes the preview, and selecting it gives that selected preview time to appear before navigation.
- Current approved pattern: a top-centered morphing control that stays in the header and expands into a centered card with a small bounce. Keep the menu centered on desktop and mobile; do not push the page down.
- Keep the transition interruptible, anchored to its trigger, and under 300 ms. Use opacity and transform; avoid animating layout dimensions. Honor Escape, focus visibility, keyboard access, 44 px touch targets, and `prefers-reduced-motion`.
- On mobile, make the panel one column, avoid page-pushing effects, and reduce or remove decorative movement. Never rely on hover as the only way to change the preview.

## Hero and motion

- The hero should state one benefit, use one primary action, and show the real product interface or a clearly labeled product mockup. Adapt video references through composition, image layering, typography, and timing rather than reproducing their brand.
- For the approved film-study hero, place the Prelakay wordmark behind a centered collage made from the five local mockups in `public/images/image-from-mockup/`; put the product statement at lower left and Haiti/scroll guidance at lower right. Stage the wordmark and mockups first, reveal the header around 1.25 s, then the lower copy around 1.625 s; hold a still composition after about 1.9 s. Shorten the sequence on phones.
- Choose at most one signature motion moment per viewport. Motion should clarify hierarchy, show a state change, or reveal the product. Keep routine interactions fast and interruptible.
- For the requested motion wishlist and selection guidance, read [references/motion-catalog.md](references/motion-catalog.md); those effects are candidates, not a mandate to animate every section.
- For navigation styles, non-generic CTA buttons, premium hero components, the VengeanceUI list and inspiration galleries, read [references/components-catalog.md](references/components-catalog.md) and offer Marc 2-4 candidates before building.
- Match motion to the asset and task: a restrained pop-in for layered hero cards, a mask for an image reveal, or a short zoom for a deliberate transition. Do not stack effects just because they appear in a motion wishlist.
- On phones, reduce stagger, travel distance, blur, parallax, and particle count; avoid continuous motion and heavy canvas/WebGL. Respect reduced motion with a useful static composition.
- Use `transform` and `opacity` where possible, no `transition: all`, no animation from `scale(0)`, and no keyframe loop for decoration.

## Type and responsive layout

- Reserve enough width for bold or emphasized words so they do not shift nearby copy. Use `clamp()` for fluid headlines and suitable line-height/text-box trimming where supported.
- Offset underlines so descenders such as `g` and `y` remain clear. Keep superscript line-height from changing adjacent rows. Use curly quotes in editorial copy.
- Keep long copy left-aligned. Use hyphenation only for narrow prose columns. Use `line-clamp` only where truncation is acceptable; never truncate filenames before their extensions.
- Check narrow mobile widths, keyboard focus, image crops, overflow, and text wrapping at the actual breakpoints.
- Apply the ten typography settings of `prelakay-ui` § 8 (bold width reserved, `text-box` trim, underline offset, `sup` line-height 0, `clamp()` headlines, small caps for acronyms, curly quotes, middle truncation of filenames, hyphens in narrow columns, `line-clamp` on card titles).

## Grid and spacing (Marc, 20 Dec 2026)

- Desktop artboard 1440 × 820 px, 32 px outer margin, **12 columns of 82 px with 24 px gutters**, 40 px rows; every block snaps to the columns.
- One spacing scale: 8 · 16 · 24 px (and 32, 48, 64 between sections); 8 px inside a group, 24 px between groups; one left edge; equal card padding; buttons 48 px high with 8 px between, larger CTAs on the landing.
- The twenty practical tips of `prelakay-ui` § 9 apply (labels not placeholders, button says the action and the figure, empty states carry a CTA, numbers right-aligned).
- Fully responsive: every section works from 360 to 1920 px; motion is lighter on phones (shorter travel, no parallax, no particles, no continuous loop).

## Icons

- **Tabler Icons is the decided set** (19 Dec 2026), drawn in the app's duotone: outline in text colour, the filled variant behind it in translucent Lagon (`prelakay-ui` § 10). Iconly is no longer the main set.
- For a duotone treatment, use a real Two-tone asset when available or layer two aligned Tabler SVG paths with palette colors and restrained opacity. Do not introduce a large icon package for a single CSS-drawn menu glyph.
- Give decorative icons `aria-hidden`; icon-only controls need an accessible name and a visible focus state.

## Libraries for the landing (Marc, 20 Dec 2026)

- **Lenis** for smooth scrolling on the landing only (never in the PWA or dashboards); off under reduced motion and on low-end phones.
- **React Bits** as a source of animated components (text, backgrounds, cards): take the CSS variant, translate into our tokens, no Tailwind.
- Both are added to the separate `Prelakay-landing` repository when used (rule 5: announced and recorded), not to this PWA.

## Motion/component references

Treat these as implementation references, not required dependencies. Read their current instructions before adopting a component:

- Scrolltide: [components](https://github.com/scrolltide/components-skill), [AI Studio](https://github.com/scrolltide/ai-studio-skill), [sections](https://github.com/scrolltide/sections-skill), [UI](https://github.com/scrolltide/ui-skill).
- For component choices, summarize the candidate, implementation approach, and adaptation level before asking the user to choose. The selected pattern must still meet Prelakay's accessibility, performance, brand, and responsive rules.

