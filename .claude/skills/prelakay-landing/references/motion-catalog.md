# Landing motion ideas

Treat this list as a pool for future sections, not a checklist. Pick motion only when it explains a state, guides attention, or helps the user understand the product. A landing viewport should have one primary motion idea at most.

| Effect | Useful landing use | Mobile guidance |
| --- | --- | --- |
| Zoom through | Move into a product detail or image sequence | Reduce travel; avoid scroll-linked zoom |
| Pop-in | Introduce a small layered card | Short fade/translate; no overshoot |
| Liquid transition | Transition between large visual states | Prefer a CSS crossfade when filters are costly |
| Count-up | Show a sourced, meaningful number | Skip if there is no verified number |
| Particles | Explain a real transformation | Avoid canvas/WebGL on the landing's first viewport |
| Mask transition | Reveal a store/product photograph | Keep the static image visible with reduced motion |
| Kinetic typography | Emphasize one short headline moment | Keep the full text available to assistive tech |
| Shape morph | Communicate a button or menu state | Use a small CSS shape morph |
| Parallax | Add depth to one desktop image scene | Disable on touch devices |
| Glitch | Deliberate error or disruption concept | Usually avoid for a trust-focused marketplace |
| Burst | Confirm a rare, successful action | Avoid decorative bursts on the hero |
| Shape transition | Connect two related image states | Prefer opacity/transform over expensive filters |
| Typewriter | Simulate an actual search query | Show complete text without animation too |
| Motion trail | Show a pointer or object path | Disable on touch devices |
| Flip | Compare two sides of a product/story | Keep both sides reachable without motion |
| Liquid motion | Show a tactile, continuous input response | Omit continuous motion on mobile |
| Line draw | Draw a short process or route | Draw once; keep labels and meaning static |
| Overshoot | Add a small spring to a rare entrance | Use a restrained amount; avoid delaying action |
| Light sweep | Reveal a real surface or CTA affordance | Remove when it adds no information |
| Impact shake | Signal a rejected or invalid action | Prefer text + focus; never shake the whole page |

Before implementing one, inspect the supplied prototype at representative moments. Record the target element, trigger, duration, easing, reduced-motion state, and mobile fallback. Avoid looping motion and avoid adding several effects to make a static composition seem more premium.

