<!-- slop-guard: ignore-file (this file lists the patterns themselves) -->

[Back to the index](RULES.md).

## image: Imagery and illustration (generated or chosen)

| Rule | Don't | Instead | How to check | Severity |
|---|---|---|---|---|
| gradient-hero | Every hero uses an indigo/violet gradient on a white page. Do not fall back to purple gradients on white backgrounds. | Pick a palette from a real reference style and commit to it; use gradients only where they mean something. | machine, screenshot | medium |
| ai-palette | Purple or violet gradients, cyan on dark, or flat neon on dark (the AI colour palette). | Use a deliberate, content-led palette; preserve intentional brand styling. | machine, screenshot | medium |
| floating-3d-shapes | Floating abstract 3D shapes with no relation to the product; a big illustration built from basic shapes. | Show the actual product, real photography, or purpose-made illustration. | judgement, screenshot | medium |
| stock-faces | Flawless smiling faces that could belong to any company. | Real photos of real people, or no people at all. | judgement | medium |
| felt-tip-colours | Every card, icon and badge gets its own bright color, so no color means anything. | Pick one main color, one supporting color and one accent, and use them roughly 60/30/10. Give the accent a job, like the main button. | screenshot, judgement | medium |
| fake-texture | Fake hand-drawn doodles or fake grain as generic decoration; decorative repeating stripes; blob or torn-edge image shapes; photos in arbitrary shape cut-outs. | Use genuine source imagery or purpose-made artwork and clean crops. | machine, judgement | low |
| grid-texture | Dot or graph-paper backgrounds used to look "technical", and glowing orbs standing in for a mascot. | Use a background that belongs to the brand, or a plain one. Draw a real mark or drop the orb. | machine, screenshot | low |
| subject-not-shown | A page that never shows the actual product, place or work: mood stock, a generic dashboard or a chat mock stands in for it. | Show the real thing at a readable size: the product's own screens, real photographs, or stand-ins listed for replacement. | judgement, screenshot | medium |

**Before you say it's done:**
- [ ] Colour: nothing relies on colour alone to make sense, so it still works in grayscale. Text is readable against its background (at least 4.5:1), including text on photos and coloured buttons.
- [ ] Then say what you checked and what you couldn't check.

