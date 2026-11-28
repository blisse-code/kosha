# Digital and interface styles

34 styles, oldest first. Generated from `data/styles/ (index.json, then <family>/<id>.json)`; edit the data, not this page. [Back to the index](index.md).

Part 1 of 3. Next: [part 2](digital-ui-2.md).

<a id="generative-art"></a>
### Generative Art

`generative-art` · technique · 1965 – now (first public computer-art exhibitions 1965 (Nees, Stuttgart; Noll and Julesz, New York; Nake); creative coding boom with Processing (2001); NFT and AI waves 2020s) · also algorithmic art, computer art, creative coding

Art made by designing a system, usually code, that produces the work with some autonomy, often through rules and randomness. Pioneered by mathematicians and artists in 1965, it shifts authorship from the single image to the process.

**Places:** Stuttgart, Germany; New York, USA; Paris, France  
**People:** Georg Nees; Frieder Nake; A. Michael Noll; Vera Molnár; Manfred Mohr  
**Institutions:** Technische Hochschule Stuttgart; Howard Wise Gallery; Bell Labs  
**Works to study:** Nees, Computergrafik exhibition (Feb 1965); Nake, Hommage à Paul Klee (1965); Molnár, (Des)Ordres (1974)

**Principles:** Author the rules, not each mark; Randomness controlled by constraints; Series and variation over one-offs; Process is visible in the result.

**Signature moves:** form produced by a written rule set or algorithm, with randomness inside set limits; many variations of one system shown together, or one output from a seed; plotter-like line work, noise fields, subdivided grids or particle flows; a palette and parameter set chosen by the artist, composition chosen by the code.

**How to make it**

1. Write the rule first in plain words: what is drawn, how it repeats, what varies.
2. Choose a medium and tool: p5.js, Processing, Canvas or SVG for screen; an AxiDraw or similar plotter for paper.
3. Fix the canvas size and margins, and seed the random generator so outputs are reproducible.
4. Implement the base structure (grid, flow field, recursion), then add noise or randomness to chosen parameters only.
5. Restrict the palette to a few colours, or derive it from the system.
6. Generate many outputs, curate the strongest, and record the seeds.
7. Finish for the medium: export SVG for plotting, high-res PNG for print, or a live canvas with reduced-motion handling.

**It never:** hand-placed composition of every element; unseeded randomness that cannot be reproduced; stock imagery; decoration with no underlying rule.

**Starting colours:** `#f5f2ea` ground (plotter paper) · `#111111` ink (pen black) · `#e4572e` accent (vermilion pen) · `#1f6feb` secondary (blue pen) · `#8a8a8a` secondary (graphite grey)  
**Typefaces:** IBM Plex Mono for body (free: IBM Plex Mono), labels for seeds and parameters; Univers for display (free: Hanken Grotesk), neutral grotesque that leaves the work to the drawing  
**Proportions and system:** fixed canvas with 5-10% margins; base grid or field resolution chosen per piece (for example 20x20 cells); random variation bounded to a fraction of the cell size; line weights matched to pen widths (0.3-0.8mm)

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| plotter black on white, system-derived palettes, noise-field gradients | monospace or neutral sans for labels, type itself can be generated | grids with perturbation, flow fields, recursive subdivision, particle systems | plotter ink lines, pixels, noise | perturbed squares, flow lines, voronoi cells, L-systems | real-time evolving systems, seeded variations, reactive to input |

**Axes:** ornament 5 · geometry 8 · temperature 4 · time 8 · hand 2 · volume 5 · density 7  
**Mood:** systematic, curious, hypnotic, precise  
**Best for:** dynamic brand identities; data and science communication; music visuals; installations and backgrounds  
**Avoid for:** fixed regulatory artwork; contexts where outputs must be approved one by one  
**Prompt terms:** generative art, algorithmic plotter drawing, flow field lines, perlin noise, creative coding p5.js, Vera Molnár grid, particle system  
**Clichés to avoid:** default Perlin flow field; rainbow noise blob background; NFT-style randomised avatars  
**Accessibility:** Animated generative backgrounds can distract and trigger motion sensitivity; honour reduced motion and keep text contrast stable.  

**Influenced by:** [Constructivism](modern-movements-2.md#constructivism), [Op Art](postwar-postmodern-1.md#op-art), [Minimalism](postwar-postmodern-2.md#minimalism), [Swiss Style / International Typographic Style](modern-movements-3.md#swiss-international), [Chinese window lattice](world-traditions-2.md#chinese-paper-architecture-lattice)  
**Influenced:** [Aurora Gradient](digital-ui-2.md#aurora-gradient), [Glitch Art](digital-ui-1.md#glitch-art), [Low Poly](digital-ui-1.md#low-poly)  
**Related:** [Op Art](postwar-postmodern-1.md#op-art), [ASCII Art](digital-ui-1.md#ascii-art), [Glitch Art](digital-ui-1.md#glitch-art)  
**Contrasts with:** [Arts and Crafts](modern-movements-1.md#arts-and-crafts), [Art Brut](modern-movements-3.md#art-brut), [Watercolour](techniques-type-1.md#watercolor)  
**Blends well with:** [Swiss Web Design](digital-ui-2.md#swiss-web), [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal), [Op Art](postwar-postmodern-1.md#op-art)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Swiss Web Design](digital-ui-2.md#swiss-web) | rule-driven imagery | strict grid, neo-grotesque type and red accent | lay out the page on a Swiss grid and drop generated graphics into grid fields; type stays still while the art varies | 40/60 with Swiss as anchor |
| [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal) | live generated visuals | code-first dark UI | render generative canvases on a terminal-dark page with the code or seed beside them | 60/40 with generative as anchor |
| [Op Art](postwar-postmodern-1.md#op-art) | algorithmic repetition | perceptual effects from line and contrast | drive op-art stripe and moiré patterns with code parameters; keep black and white | 50/50 |

Sources: [The earliest public exhibitions of computer art (HistoryofInformation.com)](https://historyofinformation.com/detail.php?id=3466) · [Frieder Nake (Wikipedia)](https://en.wikipedia.org/wiki/Frieder_Nake) · [Georg Nees (Wikipedia)](https://en.wikipedia.org/wiki/Georg_Nees)

<a id="glitch-art"></a>
### Glitch Art

`glitch-art` · technique · 1965 – now (precursors in Len Lye (1935) and Nam June Paik's TV Magnet (1965); named scene from early 2000s (Oslo symposium 2002); GLI.TC/H Chicago 2010; Menkman's Glitch Studies Manifesto 2011) · also databending, datamoshing, glitch aesthetic

An art technique that provokes or captures errors in digital and analog media, such as corrupted files, compression blocks and broken signals, and treats them as material. It exposes how machines work and fail, challenging the seamless polish of technology.

**Places:** Chicago, USA; Amsterdam, Netherlands; Oslo, Norway  
**People:** Nam June Paik; Rosa Menkman; JODI; Cory Arcangel; Thomas Ruff  
**Institutions:** GLI.TC/H; Pinakothek der Moderne  
**Works to study:** Nam June Paik, TV Magnet (1965); Rosa Menkman, Glitch Studies Manifesto (2011); Thomas Ruff, jpegs series; JODI, jodi.org

**Principles:** Error as material and meaning; Expose the medium's hidden structure; Controlled accident; Resist seamless, frictionless tech.

**Signature moves:** RGB channel splits and chromatic offsets; horizontal slice displacement and tearing; pixel sorting and datamosh smears; compression blocks and scanline noise.

**How to make it**

1. Start from a clean source image, video or type.
2. Choose a corruption method: databending (edit raw bytes), datamoshing (remove keyframes), pixel sorting, or shader effects.
3. Offset RGB channels by a few pixels in opposite directions.
4. Displace horizontal slices of varying height.
5. Keep one area intact so the subject reads.
6. For motion, glitch in short bursts and honour reduced-motion settings.
7. Never apply flashing above three times per second.

**It never:** pristine polished surfaces; soft organic textures; uniform full-frame corruption with no readable anchor; flashing that breaks seizure guidance.

**Starting colours:** `#000000` ground (black) · `#ffffff` ink (white) · `#ff0040` accent (red channel) · `#00ff9c` secondary (green channel) · `#0040ff` secondary (blue channel)  
**Typefaces:** VT323 for body (free: VT323), terminal bitmap type takes slicing well; IBM Plex Mono for body (free: IBM Plex Mono), monospace base for displaced text  
**Proportions and system:** channel offsets 2-10px; slice heights 2-40px; glitched area 20-50% of frame; bursts under 500ms

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| RGB channel splits (red, green, blue), black, saturated neon | sliced, displaced or pixel-sorted lettering, monospace | horizontal slicing, displaced blocks, repeated smear trails | JPEG macroblocks, scanlines, pixel sorting, VHS noise | chromatic aberration, datamosh smears, corrupted thumbnails | stutters, datamosh bleeds, RGB splits, frame drops |

**Axes:** ornament 5 · geometry 7 · temperature 3 · time 8 · hand 4 · volume 9 · density 8  
**Mood:** disruptive, edgy, unsettling, critical  
**Best for:** music videos and album art; tech-critical editorial; games and horror; security brands (sparingly)  
**Avoid for:** error states users must trust (looks like a real fault); healthcare and finance UI; photosensitive audiences  
**Prompt terms:** glitch art, datamosh, pixel sorting, RGB split chromatic aberration, JPEG compression artifacts, corrupted file aesthetic, VHS tracking error  
**Clichés to avoid:** RGB-split logo on hover; fake glitch filter on every frame; pixel-sorted portrait  
**Accessibility:** Rapid flicker can trigger seizures (avoid more than 3 flashes per second); glitched text is unreadable to many, so keep real text clean.  

**Influenced by:** [Dada](modern-movements-2.md#dada), [Punk DIY](postwar-postmodern-2.md#punk-diy), [Generative Art](digital-ui-1.md#generative-art), [Vaporwave](digital-ui-2.md#vaporwave)  
**Influenced:** [Cybercore](digital-ui-1.md#cybercore)  
**Related:** [Vaporwave](digital-ui-2.md#vaporwave), [Cyberpunk](digital-ui-1.md#cyberpunk), [ASCII Art](digital-ui-1.md#ascii-art), [Web 1.0](digital-ui-1.md#web-1-0)  
**Contrasts with:** [Swiss Web Design](digital-ui-2.md#swiss-web), [Material Design](digital-ui-2.md#material-design), [Ethereal](digital-ui-1.md#ethereal)  
**Blends well with:** [Cyberpunk](digital-ui-1.md#cyberpunk), [Vaporwave](digital-ui-2.md#vaporwave), [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal), [Synthwave](digital-ui-2.md#synthwave)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Cyberpunk](digital-ui-1.md#cyberpunk) | corruption | neon dystopian scene | glitch only screens and HUDs | 25/75 with cyberpunk as anchor |
| [Vaporwave](digital-ui-2.md#vaporwave) | data corruption | nostalgic collage | corrupt the collage while keeping the hero readable | 35/65 with vaporwave as anchor |
| [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal) | glitch effects | terminal interface | glitch transitions and error states only | 20/80 with terminal as anchor |
| [Synthwave](digital-ui-2.md#synthwave) | VHS tracking errors | neon sunset | glitch the edges, keep the sun clean | 25/75 with synthwave as anchor |

Sources: [Glitch art (Wikipedia)](https://en.wikipedia.org/wiki/Glitch_art) · [Vaporwave is dead, long live vaporwave (AIGA Eye on Design)](https://eyeondesign.aiga.org/vaporwave-is-dead-long-live-vaporwave/)

<a id="ascii-art"></a>
### ASCII Art

`ascii-art` · technique · 1966 – now (typewriter art from the 1890s is a precursor; Knowlton and Harmon's 'Studies in Perception I' (Bell Labs, 1966); flourished on BBSs and Usenet 1980s-90s; ANSI art in demoscene) · also text art, ANSI art, typewriter art (precursor)

A technique of building pictures from text characters on a fixed-width grid. It grew from typewriter art and early computer experiments when screens could only show text, then became a hacker, BBS and demoscene folk art; today it signals terminal culture and lo-fi craft.

**Places:** Murray Hill, USA (Bell Labs)  
**People:** Kenneth Knowlton; Leon Harmon; Flora Stacey (typewriter art, 1898)  
**Institutions:** Bell Labs  
**Works to study:** Studies in Perception I (1966); BBS ANSI art packs (ACiD, iCE); Usenet signature art

**Principles:** Image built from a fixed character grid; Density of glyphs simulates tone; Constraint as creative engine; Monospace alignment is everything.

**Signature moves:** images built entirely from printable text characters on a monospace grid; tone made by character density (@ # % * . space); box-drawing characters for frames and diagrams; green, amber or white on black, or black on white.

**How to make it**

1. Fix a monospace grid: columns and rows (for example 80x24 for terminal feel).
2. Choose a character ramp from dark to light, or a set of box-drawing characters for line work.
3. Convert a source image by sampling brightness per cell, or draw by hand for lettering and logos.
4. Correct for cell aspect ratio (characters are about twice as tall as wide).
5. Add frames and labels in box-drawing characters.
6. Display in a pre block with a monospace font and fixed line height.
7. Provide alt text, since screen readers read every character.

**It never:** proportional fonts; raster images or gradients; anti-aliased vector shapes; variable line heights.

**Starting colours:** `#000000` ground (terminal black) · `#33ff33` ink (phosphor green) · `#ffb000` secondary (amber phosphor) · `#c0c0c0` secondary (ANSI light grey) · `#00aaaa` accent (ANSI cyan)  
**Typefaces:** IBM VGA 8x16 for body (free: VT323), PC text-mode bitmap feel; Courier for body (free: Courier Prime), typewriter and print ASCII; IBM Plex Mono for body (free: IBM Plex Mono), clean modern monospace for web pre blocks  
**Proportions and system:** 80x24 or 80x25 character grids; cell aspect ratio about 1:2; line height equal to cell height, no extra leading; character ramp of 10-70 steps

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| green or amber on black, 16-colour ANSI palette, black on white | monospace only (Courier, IBM VGA, Fixedsys) | grid-locked, banner logos (FIGlet), box-drawing frames | characters as pixels, CRT glow | FIGlet banners, box-drawing borders, emoticons, cows (cowsay) | typed-out reveal, character-by-character rendering, scrolling terminals |

**Axes:** ornament 4 · geometry 9 · temperature 3 · time 6 · hand 6 · volume 4 · density 7  
**Mood:** nerdy, nostalgic, crafty, lo-fi  
**Best for:** developer tools and CLIs; hacker and indie game branding; README banners; zine and lo-fi web  
**Avoid for:** content screen-reader users must understand; mobile layouts that break fixed widths  
**Prompt terms:** ASCII art, ANSI art BBS, monospace character image, FIGlet banner, green terminal text art, text-mode graphics, box drawing characters  
**Clichés to avoid:** giant FIGlet logo in every CLI; Matrix-style falling characters; ASCII cat in README  
**Accessibility:** Screen readers read ASCII art as gibberish; wrap in role=img with aria-label or hide it, and avoid relying on it for meaning.  

**Influenced by:** [Letterpress](techniques-type-1.md#letterpress), [Web 1.0](digital-ui-1.md#web-1-0)  
**Influenced:** [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal), [Pixel Art](digital-ui-1.md#pixel-art)  
**Related:** [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal), [Pixel Art](digital-ui-1.md#pixel-art), [Glitch Art](digital-ui-1.md#glitch-art)  
**Contrasts with:** [Glassmorphism](digital-ui-2.md#glassmorphism), [Claymorphism](digital-ui-3.md#claymorphism), [Ethereal](digital-ui-1.md#ethereal)  
**Blends well with:** [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal), [Brutalist Web Design](digital-ui-2.md#brutalist-web), [Glitch Art](digital-ui-1.md#glitch-art)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal) | text-made images | terminal UI and palette | use ASCII art for logos and illustrations inside a terminal-styled interface | 40/60 with terminal as anchor |
| [Brutalist Web Design](digital-ui-2.md#brutalist-web) | character-built imagery | raw HTML structure | replace images with ASCII on a raw page | 40/60 with brutalist as anchor |
| [Glitch Art](digital-ui-1.md#glitch-art) | character grid | corruption and displacement | shift rows, swap characters and split colours to corrupt ASCII images | 60/40 with ASCII as anchor |

Sources: [ASCII art (Wikipedia)](https://en.wikipedia.org/wiki/ASCII_art) · [A short history of typewriter art (Fast Company)](https://www.fastcompany.com/3032456/a-short-history-of-typewriter-art) · [Retrotechtacular: the history of ANSI and ASCII art (Hackaday)](https://hackaday.com/2013/08/20/retrotechtacular-the-history-of-ansi-and-ascii-art)

<a id="dark-terminal"></a>
### Dark-Mode Terminal Aesthetic

`dark-terminal` · aesthetic · 1970 – now (rooted in text terminals and monochrome CRTs of the 1970s-80s; OS-level dark modes arrived 2016-2019 (Windows 10, macOS Mojave 2018, iOS 13 and Android 10 2019); today a developer-tool branding convention) · also hacker aesthetic, terminal UI, CRT phosphor look, dev-tool dark mode

An aesthetic borrowed from command-line terminals: light monospace text on near-black, prompts, cursors and phosphor greens or ambers. It signals technical credibility and focus; dark modes later made light-on-dark a mainstream UI option.

**Places:** USA (computing labs and industry)  
**Institutions:** DEC (VT terminals); IBM; Bell Labs (Unix)  
**Works to study:** green and amber phosphor terminals; Unix shell sessions; macOS Mojave Dark Mode (2018); modern developer-tool landing pages

**Principles:** Monospace text as the primary visual; Near-black grounds with one accent hue; Show the command, not the chrome; Information density with strict alignment.

**Signature moves:** near-black ground with monospace type throughout; syntax-highlight colours as the only accents; command prompts, blinking cursors and log output as UI; thin borders and panels instead of shadows.

**How to make it**

1. Set a near-black ground and one or two slightly lighter panel tones.
2. Use a monospace face for everything, or monospace for data with a sans for headings.
3. Define a syntax palette (strings, keywords, comments) and reuse it as UI accents.
4. Lay out on a character grid; align columns.
5. Show commands, outputs and logs as primary content.
6. Add a blinking cursor or typing effect sparingly.
7. Check that comment-grey text still passes contrast.

**It never:** light pastel themes; decorative illustration; soft drop shadows; proportional serif body text.

**Starting colours:** `#0d1117` ground (terminal near-black) · `#e6edf3` ink (foreground grey-white) · `#3fb950` accent (phosphor green) · `#d29922` secondary (amber) · `#79c0ff` secondary (keyword blue) · `#f85149` signal (error red)  
**Typefaces:** JetBrains Mono for body (free: JetBrains Mono), code-first monospace; IBM Plex Mono for body (free: IBM Plex Mono), neutral monospace; Berkeley Mono for display (free: JetBrains Mono), refined commercial monospace; Commit Mono is open source (OFL) but not on Google Fonts; VT323 for display (free: VT323), bitmap terminal accent  
**Proportions and system:** character grid, 1ch spacing; line height 1.4-1.6; 80-120 character line length; 1px borders at 10-20% white

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| near-black #0d1117-style, phosphor green, amber, syntax-highlight accents | JetBrains Mono, IBM Plex Mono, Berkeley Mono-style monospace, VT323-style bitmap | terminal windows with prompts, code blocks as hero, dense tables and logs | CRT scanlines (retro variant), phosphor glow, flat dark panels | blinking cursor, $ prompt, ASCII boxes, status bars | typed-out text, blinking cursor, streaming logs |

**Axes:** ornament 1 · geometry 8 · temperature 2 · time 7 · hand 1 · volume 3 · density 7  
**Mood:** technical, focused, nocturnal, credible  
**Best for:** developer tools and APIs; security and infrastructure brands; docs and CLIs; data-heavy monitoring  
**Avoid for:** general consumer audiences intimidated by code; long-form reading for people who prefer light themes; children's products  
**Prompt terms:** terminal UI dark, green phosphor CRT text, monospace on black, hacker aesthetic, command line interface, developer tool landing page, syntax highlighted code  
**Clichés to avoid:** Matrix green rain; fake 'hacking' scrolling code; terminal mock with meaningless commands  
**Accessibility:** Dark themes can cause halation for some readers; offer a light theme, avoid pure #000 with pure #fff, and keep contrast at AA or better.  

**Influenced by:** [ASCII Art](digital-ui-1.md#ascii-art), [Web 1.0](digital-ui-1.md#web-1-0), [Cyberpunk](digital-ui-1.md#cyberpunk)  
**Related:** [ASCII Art](digital-ui-1.md#ascii-art), [Brutalist Web Design](digital-ui-2.md#brutalist-web), [Cyberpunk](digital-ui-1.md#cyberpunk)  
**Contrasts with:** [Claymorphism](digital-ui-3.md#claymorphism), [Corporate Memphis](digital-ui-2.md#corporate-memphis), [Ethereal](digital-ui-1.md#ethereal), [Frutiger Aero](digital-ui-2.md#frutiger-aero)  
**Blends well with:** [ASCII Art](digital-ui-1.md#ascii-art), [Bento Grid](digital-ui-2.md#bento-grid), [Swiss Web Design](digital-ui-2.md#swiss-web), [Glitch Art](digital-ui-1.md#glitch-art)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [ASCII Art](digital-ui-1.md#ascii-art) | terminal UI | text-made imagery | ASCII logos and diagrams inside terminal UI | 60/40 with terminal as anchor |
| [Bento Grid](digital-ui-2.md#bento-grid) | dark monospace surface | modular tiles | terminal panels arranged as bento tiles | 40/60 with bento as anchor |
| [Swiss Web Design](digital-ui-2.md#swiss-web) | monospace and dark palette | strict grid and typographic hierarchy | Swiss grid inverted to dark with a grotesque for headings and mono for data | 50/50 |
| [Glitch Art](digital-ui-1.md#glitch-art) | terminal base | corruption effects | glitch on errors and transitions | 80/20 with terminal as anchor |

Sources: [Light-on-dark color scheme (Wikipedia)](https://en.wikipedia.org/wiki/Light-on-dark_color_scheme) · [ASCII art (Wikipedia)](https://en.wikipedia.org/wiki/ASCII_art)

<a id="retro-futurism"></a>
### Retro-Futurism

`retro-futurism` · aesthetic · 1970 – now (a later aesthetic that recycles past visions of the future (esp. 1930s-1960s); the term took hold in the 1970s-80s; Smithsonian 'Yesterday's Tomorrows' exhibition 1984) · also retrofuturism, yesterday's tomorrows, raygun gothic

An aesthetic that looks back at how earlier eras imagined the future: rocket cars, atomic kitchens, chrome robots, domed cities. It mixes affection with irony, using past optimism to comment on the present or simply to charm.

**Places:** USA; Europe  
**People:** Syd Mead; Joseph J. Corn and Brian Horrigan (curators)  
**Institutions:** Smithsonian Institution  
**Works to study:** Yesterday's Tomorrows exhibition and book (1984); The Jetsons (1962) as source; Fallout game series; Disney Tomorrowland

**Principles:** Depict the future as past generations pictured it; Optimism with a knowing wink; Streamlined forms and chrome; Period typography and print textures.

**Signature moves:** the future as imagined in the 1950s-70s: flying cars, rocket ships, domed cities; streamlined forms, boomerangs, starbursts and atomic orbits; atomic turquoise, cherry red and cream with chrome; Googie script and streamlined display lettering.

**How to make it**

1. Study period sources: Syd Mead paintings, World's Fair posters, Googie architecture, space-age product ads.
2. Pick a period palette (turquoise, cherry red, cream, chrome, space navy).
3. Compose with dynamic diagonals and an optimistic upward viewpoint.
4. Draw streamlined vehicles and buildings with fins, domes and rounded edges.
5. Add starbursts, orbits and boomerang shapes as ornament.
6. Set headlines in Googie script or streamlined display type; body in a mid-century sans.
7. Finish with a print texture or slight halftone for poster pieces.

**It never:** contemporary minimal sci-fi; dystopian grime; flat modern UI icons; neon-only palettes.

**Starting colours:** `#f6efe0` ground (cream) · `#14213d` ink (space navy) · `#2ec4b6` accent (atomic turquoise) · `#d62828` secondary (cherry red) · `#c9ccd1` metal (chrome) · `#f4a261` secondary (tangerine)  
**Typefaces:** Googie script lettering for lettering (free: Pacifico), upbeat connected script from roadside signs; Microgramma for display (free: Michroma), space-age squared extended forms; Futura for body (free: Jost), geometric sans of the period  
**Proportions and system:** strong diagonals at 20-35 degrees; low viewpoint looking up at structures; starburst ornaments with 4-8 points; poster formats near 2:3

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| atomic turquoise, cherry red, cream, chrome, space navy | Googie script, streamlined sans, mid-century display faces | poster-style vistas, hero vehicles and robots, starbursts and orbits | chrome, Bakelite, aged print, halftone | rockets, flying cars, atoms, ray guns, domes, robots | smooth arcs and orbits; vintage sci-fi transitions |

**Axes:** ornament 6 · geometry 6 · temperature 6 · time 7 · hand 4 · volume 7 · density 5  
**Mood:** optimistic, playful, nostalgic, wry  
**Best for:** entertainment and games; space and science outreach; beverage and diner brands; posters and events  
**Avoid for:** brands wanting to look genuinely cutting-edge; sober technical documentation  
**Prompt terms:** retro-futurism, 1950s vision of the future, atompunk, Googie architecture, chrome rocket car, raygun gothic poster, space-age kitchen  
**Clichés to avoid:** Fallout-style smiling mascot; jetpack man in fedora; flying car over domed city  
**Accessibility:** Mostly a print/illustration style; aged textures behind text and script faces can reduce legibility.  
**Cultural note:** Mid-century futures often excluded or stereotyped people; avoid reviving those depictions uncritically.  

**Influenced by:** [Space Age](postwar-postmodern-1.md#space-age), [Atomic Age](postwar-postmodern-1.md#atomic-age), [Streamline Moderne](modern-movements-2.md#streamline-moderne), [Art Deco](modern-movements-1.md#art-deco), [Futurism](modern-movements-1.md#futurism)  
**Influenced:** [Synthwave](digital-ui-2.md#synthwave), [Dieselpunk](lifestyle-aesthetics-2.md#dieselpunk), [Steampunk](lifestyle-aesthetics-1.md#steampunk)  
**Related:** [Space Age](postwar-postmodern-1.md#space-age), [Atomic Age](postwar-postmodern-1.md#atomic-age), [Dieselpunk](lifestyle-aesthetics-2.md#dieselpunk), [Outrun](digital-ui-1.md#outrun)  
**Contrasts with:** [Solarpunk](digital-ui-2.md#solarpunk), [Brutalist Web Design](digital-ui-2.md#brutalist-web), [Flat Design](digital-ui-2.md#flat-design)  
**Blends well with:** [Halftone](techniques-type-2.md#halftone), [Mid-Century Modern](postwar-postmodern-1.md#mid-century-modern), [Synthwave](digital-ui-2.md#synthwave)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Halftone](techniques-type-2.md#halftone) | subjects and optimistic palette | printed dot texture | render shading with halftone dots for a period print look | 70/30 with retro-futurism as anchor |
| [Mid-Century Modern](postwar-postmodern-1.md#mid-century-modern) | space-age imagery | mid-century furniture, organic forms and domestic setting | set futurist gadgets inside mid-century interiors | 50/50 |
| [Synthwave](digital-ui-2.md#synthwave) | 1950s-70s futures | 1980s neon and grids | put Googie vehicles on a synthwave grid under a neon sun | 50/50 |

Sources: [I Have Seen the Retrofuture (Smithsonian Magazine)](https://www.smithsonianmag.com/history/i-have-seen-the-retrofuture-97296479/) · [Retrofuturism (Wikipedia)](https://en.wikipedia.org/wiki/Retrofuturism) · [What is retro-futurism? (Gizmodo)](https://gizmodo.com/what-is-retro-futurism-5908064)

<a id="pixel-art"></a>
### Pixel Art

`pixel-art` · technique · 1972 – now (practice from early 1970s systems (SuperPaint, 1972); term published 1982 by Goldberg and Flegal (Xerox PARC); indie revival 2010s) · also 8-bit art, 16-bit art, sprite art

A technique of drawing images pixel by pixel on a low-resolution grid with limited palettes. Born from hardware limits in early computers and games, it is now a deliberate art form valued for clarity, charm and nostalgia.

**Places:** Palo Alto, USA (Xerox PARC); Japan (arcades)  
**People:** Richard Shoup; Adele Goldberg; Robert Flegal; Susan Kare  
**Institutions:** Xerox PARC; Namco; Nintendo  
**Works to study:** Space Invaders (1978); Pac-Man (1980); The Legend of Zelda: A Link to the Past (1991); Celeste (2018)

**Principles:** Every pixel is placed by intent; Limited palettes and resolution; Clean outlines; avoid stray pixels; Dithering simulates extra colours; Readable silhouettes at tiny sizes.

**Signature moves:** images built pixel by pixel on a visible low-resolution grid; strict limited palette, often a named hardware palette; hand-placed anti-aliasing and dithering instead of blur; integer scaling with nearest-neighbour sampling.

**How to make it**

1. Choose a canvas resolution (16x16, 32x32 sprites; 320x180 or 256x240 scenes).
2. Pick a palette (for example PICO-8 16 colours, Game Boy 4 greens) and stay inside it.
3. Block silhouettes first in one colour, then add 2-4 shading tones.
4. Clean outlines: remove jaggies and doubles, add selective outlines.
5. Use dithering patterns for gradients.
6. Animate with few frames (2-8) and timing holds.
7. Export at integer scale with nearest-neighbour; set image-rendering: pixelated in CSS.

**It never:** smooth gradients and blur; sub-pixel rotation and non-integer scaling; unlimited palettes; vector smoothing.

**Starting colours:** `#1d2b53` ground (PICO-8 dark blue) · `#fff1e8` ink (PICO-8 white) · `#ff004d` accent (PICO-8 red) · `#00e436` secondary (PICO-8 green) · `#ffec27` secondary (PICO-8 yellow) · `#29adff` secondary (PICO-8 blue)  
**Typefaces:** Chicago for display (free: Pixelify Sans), Susan Kare's bitmap system face for the original Macintosh; Press Start 2P for display (free: Press Start 2P), arcade bitmap type; Silkscreen for body (free: Silkscreen), compact pixel labels  
**Proportions and system:** sprites on 8, 16 or 32 pixel grids; integer scaling only (2x, 3x, 4x); 2-4 shade ramps per material; palette of 4-16 colours

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| restricted palettes (1-bit, Game Boy 4-colour, NES, PICO-8) | bitmap fonts, pixel display faces | tile-based scenes, sprites on grids, isometric pixel rooms | visible square pixels, dithering patterns | sprites, hearts and coins, tiles, 8-bit characters | frame-by-frame sprite animation at low frame counts, stepped movement |

**Axes:** ornament 4 · geometry 9 · temperature 6 · time 6 · hand 6 · volume 6 · density 6  
**Mood:** nostalgic, charming, playful, crafted  
**Best for:** indie games; icons and favicons; retro tech branding; merch and stickers  
**Avoid for:** photographic product detail; premium luxury brands; large blurry upscales  
**Prompt terms:** pixel art, 16-bit sprite, 8-bit game style, limited palette dithering, isometric pixel art room, Game Boy palette, PICO-8 style  
**Clichés to avoid:** generic 8-bit heart and coin; blurry upscaled sprites; pixel sunset with no palette discipline  
**Accessibility:** Scale with nearest-neighbour to stay crisp; bitmap fonts at small sizes can be hard to read, so keep body text in real fonts.  

**Influenced by:** [ASCII Art](digital-ui-1.md#ascii-art), [Swiss Style / International Typographic Style](modern-movements-3.md#swiss-international)  
**Influenced:** [Low Poly](digital-ui-1.md#low-poly), [Vaporwave](digital-ui-2.md#vaporwave)  
**Related:** [ASCII Art](digital-ui-1.md#ascii-art), [Low Poly](digital-ui-1.md#low-poly), [Isometric Illustration](techniques-type-2.md#isometric)  
**Contrasts with:** [Watercolour](techniques-type-1.md#watercolor), [Glassmorphism](digital-ui-2.md#glassmorphism), [Ethereal](digital-ui-1.md#ethereal), [Shodo (Japanese calligraphy)](techniques-type-1.md#shodo), [Ebru (Turkish marbling)](world-traditions-3.md#ebru)  
**Blends well with:** [Synthwave](digital-ui-2.md#synthwave), [Neo-Brutalism](digital-ui-3.md#neo-brutalism), [Isometric Illustration](techniques-type-2.md#isometric), [Cybercore](digital-ui-1.md#cybercore)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Synthwave](digital-ui-2.md#synthwave) | pixel rendering | neon sunset and grid | render synthwave scenes in pixels with a limited neon palette | 50/50 |
| [Neo-Brutalism](digital-ui-3.md#neo-brutalism) | sprites and bitmap type | thick outlines and loud UI | use pixel accents in neo-brutalist cards | 30/70 with neo-brutalism as anchor |
| [Isometric Illustration](techniques-type-2.md#isometric) | pixel technique | isometric projection | draw on a 2:1 pixel isometric grid (two across, one up) | 50/50 |
| [Cybercore](digital-ui-1.md#cybercore) | sprite rendering | acid palette and data collage | pixel icons in acid green over data layers | 40/60 with cybercore as anchor |

Sources: [Pixel art (Wikipedia)](https://en.wikipedia.org/wiki/Pixel_art) · [Retrotechtacular: the history of ANSI and ASCII art (Hackaday)](https://hackaday.com/2013/08/20/retrotechtacular-the-history-of-ansi-and-ascii-art)

<a id="cyberpunk"></a>
### Cyberpunk

`cyberpunk` · movement · 1980 – now (science-fiction literary movement of the 1980s; Blade Runner (1982) and Neuromancer (1984) fixed its visual language) · also high tech, low life

A science-fiction movement of the 1980s imagining near futures of corporate power, networks and bodily augmentation amid urban decay. Its visual legacy, rain-slick neon cities, dense signage, and holograms, became a stock design language for dystopian tech.

**Places:** USA; Japan  
**People:** William Gibson; Bruce Sterling; Ridley Scott; Katsuhiro Otomo; Syd Mead  
**Works to study:** Blade Runner (1982); Neuromancer (1984); Akira (1988); Ghost in the Shell (1995)

**Principles:** High technology amid social decay; Dense, layered urban information; Neon in darkness and rain; Corporate control and hacker resistance; Body and machine merge.

**Signature moves:** rain-soaked night streets lit by neon signage in multiple scripts; dense layered urban verticality with cables, screens and holograms; magenta and cyan against deep black with sodium orange accents; HUD overlays, glitched monospace readouts and corporate logos.

**How to make it**

1. Set a vertical frame (or tall UI layout) and establish a dark wet ground plane with reflections.
2. Stack buildings and signage in depth layers, densest in the midground.
3. Light only from practical sources: neon signs, screens, headlights.
4. Use magenta and cyan as the main light colours with one warm sodium accent.
5. Add HUD frames, corner brackets, condensed tech type and data labels as UI.
6. Introduce one human figure or vehicle for scale.
7. Finish with haze, rain streaks and light bloom.

**It never:** daylight pastoral scenes; clean utopian architecture; soft pastel palettes; empty minimal space.

**Starting colours:** `#07070c` ground (wet asphalt black) · `#e6f7ff` ink (screen white) · `#ff2e88` accent (neon magenta) · `#00f0ff` secondary (cyan) · `#fcee0a` signal (acid yellow) · `#ff8c1a` secondary (sodium orange)  
**Typefaces:** Eurostile for display (free: Orbitron), squared tech forms for corporate logos and HUDs; Rajdhani for body (free: Rajdhani), condensed squared sans for UI labels; Share Tech Mono for body (free: Share Tech Mono), monospace data readouts; Noto Sans JP for lettering (free: Noto Sans JP), Japanese signage text  
**Proportions and system:** vertical 9:16 or 2:3 framing for streets, 21:9 for cinematic; three depth layers with highest density in the midground; HUD corner brackets at 4-8% of frame width; one warm accent per 3-4 cool light sources

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| neon magenta, cyan, acid yellow, deep black, sodium orange | condensed tech sans, Japanese and Chinese signage, glitched monospace | vertical dense cityscapes, layered HUD overlays, cluttered information | wet asphalt, chrome implants, holograms, grime | neon signs, rain, cables, cyborgs, megacorp logos, HUDs | flickering signs, glitch transitions, HUD scan sweeps |

**Axes:** ornament 6 · geometry 7 · temperature 3 · time 9 · hand 2 · volume 9 · density 9  
**Mood:** dystopian, gritty, electric, rebellious, noir  
**Best for:** games and film; security and hacker tools branding; music and nightlife; tech-critical editorial  
**Avoid for:** healthcare and wellbeing; family and children's products; brands signalling trust and calm  
**Prompt terms:** cyberpunk city, neon rain night street, Blade Runner atmosphere, holographic signage, cybernetic augmentation, magenta cyan neon noir, HUD overlay  
**Clichés to avoid:** rainy neon alley with random kanji; cyborg with glowing eye; Cyberpunk 2077 yellow glitch UI clone  
**Accessibility:** Dense overlays and flicker overwhelm; neon-on-black small text and glitch motion need restraint and reduced-motion options.  
**Cultural note:** Often uses East Asian cities and scripts as exotic backdrop (techno-orientalism); use real, correct text and avoid stereotyping.  

**Influenced by:** [Expressionism](modern-movements-1.md#expressionism), [Futurism](modern-movements-1.md#futurism), [Punk DIY](postwar-postmodern-2.md#punk-diy), [Anime and Manga Style](techniques-type-3.md#anime-manga)  
**Influenced:** [Cybercore](digital-ui-1.md#cybercore), [Synthwave](digital-ui-2.md#synthwave), [Glitch Art](digital-ui-1.md#glitch-art), [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal)  
**Related:** [Dieselpunk](lifestyle-aesthetics-2.md#dieselpunk), [Steampunk](lifestyle-aesthetics-1.md#steampunk), [Retro-Futurism](digital-ui-1.md#retro-futurism), [Synthwave](digital-ui-2.md#synthwave)  
**Contrasts with:** [Solarpunk](digital-ui-2.md#solarpunk), [Cottagecore](lifestyle-aesthetics-2.md#cottagecore), [Frutiger Aero](digital-ui-2.md#frutiger-aero)  
**Blends well with:** [Glitch Art](digital-ui-1.md#glitch-art), [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal), [Anime and Manga Style](techniques-type-3.md#anime-manga), [Synthwave](digital-ui-2.md#synthwave)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glitch Art](digital-ui-1.md#glitch-art) | dystopian setting and neon palette | signal corruption | glitch screens and HUDs only, so corruption reads as diegetic | 75/25 with cyberpunk as anchor |
| [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal) | neon accents and setting | monospace terminal interfaces | use terminal UI for in-world screens and the product interface; neon only for highlights | 50/50 |
| [Anime and Manga Style](techniques-type-3.md#anime-manga) | urban dystopia | cel-shaded figures, speed lines, screentone | draw characters in anime style against painted neon backgrounds, as in Akira and Ghost in the Shell | 50/50 |
| [Synthwave](digital-ui-2.md#synthwave) | grit, density and rain | sunset gradients and grids | let synthwave's sunset glow appear behind the skyline; keep the streets cyberpunk | 60/40 with cyberpunk as anchor |

Sources: [Cyberpunk (Encyclopaedia Britannica)](https://www.britannica.com/art/cyberpunk) · [Neuromancer (Encyclopaedia Britannica)](https://britannica.com/topic/Neuromancer) · [Cyberpunk (SF Encyclopedia)](https://sf-encyclopedia.com/entry/cyberpunk)

<a id="ethereal"></a>
### Ethereal

`ethereal` · aesthetic · 1982 – now (visual anchor in 1980s 4AD sleeve design (23 Envelope, Vaughan Oliver) for ethereal wave music; today mostly a loose internet mood tag rather than a defined style) · also dreamy aesthetic, ethereal wave visuals

A mood more than a movement: soft-focus, luminous, weightless imagery with pale colour, veils, mist and slow motion. Its clearest design ancestor is the blurred, surreal 1980s 4AD sleeves; online it now tags anything dreamy and otherworldly.

**Places:** London, UK  
**People:** Vaughan Oliver; Nigel Grierson  
**Institutions:** 4AD; 23 Envelope; v23  
**Works to study:** Cocteau Twins sleeves for 4AD (1980s); This Mortal Coil, It'll End in Tears (1984); v23 designs for 4AD (1988-)

**Principles:** Softness over sharpness; Light, haze and translucency; Weightless, floating compositions; Restraint in colour and contrast; Ambiguity and mystery.

**Signature moves:** pale luminous palette of pearl, lavender, mist blue and pale gold; soft focus, haze and double exposure; delicate high-contrast serif or light wide-tracked sans; sparse composition with floating elements and generous empty space.

**How to make it**

1. Start with a pale ground and a soft-focus image or gradient.
2. Choose three or four whispering tints and one deeper ink.
3. Layer images with low-opacity double exposure, haze or light leaks.
4. Set headings in a fine serif or wide-tracked light sans; keep text short.
5. Leave large empty areas; place few elements.
6. Animate gently with fades and slow drift.
7. Check text contrast; pale ink on pale ground often fails, so keep ink deep.

**It never:** saturated loud colour; hard outlines and heavy type; dense information; harsh contrast and grit.

**Starting colours:** `#f8f6fb` ground (pearl white) · `#3a3550` ink (dusk violet ink) · `#c9b8e8` accent (lavender) · `#bcd3e6` secondary (mist blue) · `#e8d6a8` metal (pale gold) · `#f2d4dc` secondary (blush)  
**Typefaces:** Cormorant Garamond for display (free: Cormorant Garamond), delicate high-contrast serif; Bodoni for display (free: Bodoni Moda), high-contrast modern serif used in 4AD-era sleeves; Futura Light for body (free: Jost), light wide-tracked sans  
**Proportions and system:** 60-80% empty space; letter-spacing +5 to +20% on light sans; image overlays at 20-50% opacity; one focal element per view

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| pearl white, lavender, pale gold, mist blue, blush | delicate high-contrast serifs, light wide-tracked sans | lots of negative space, centred floating subjects, layered veils | soft focus, gauze and silk, fog, film grain, double exposure | clouds, feathers, fabric drapes, light rays, flowers | slow fades, drifting particles, gentle parallax |

**Axes:** ornament 4 · geometry 2 · temperature 5 · time 5 · hand 5 · volume 1 · density 2  
**Mood:** dreamy, serene, mystical, delicate  
**Best for:** beauty and fragrance; wellness and meditation; music artwork; wedding and fashion editorial  
**Avoid for:** data-dense UI; urgent or safety information; products needing crisp clarity  
**Prompt terms:** ethereal aesthetic, soft focus dreamy light, pastel haze, double exposure surreal, 4AD album cover style, floating silk fabric, luminous mist  
**Clichés to avoid:** woman in white dress in fog; lens-flare angel wings; pastel cloud backdrop  
**Accessibility:** Low contrast pale-on-pale text and thin serifs are hard to read; keep interface text solid and high contrast.  
**Cultural note:** Avoid borrowing religious or angelic iconography casually where it carries sacred meaning.  

**Influenced by:** [Surrealism](modern-movements-2.md#surrealism), [Impressionism](modern-movements-1.md#impressionism), [Art Nouveau](modern-movements-1.md#art-nouveau)  
**Related:** [Aurora Gradient](digital-ui-2.md#aurora-gradient), [Glassmorphism](digital-ui-2.md#glassmorphism), [Neo-Frutiger Aero](digital-ui-3.md#neo-frutiger-aero)  
**Contrasts with:** [Neo-Brutalism](digital-ui-3.md#neo-brutalism), [Cyberpunk](digital-ui-1.md#cyberpunk), [Brutalist Web Design](digital-ui-2.md#brutalist-web), [Chinese seal carving](world-traditions-1.md#chinese-seal-carving)  
**Blends well with:** [Aurora Gradient](digital-ui-2.md#aurora-gradient), [Glassmorphism](digital-ui-2.md#glassmorphism), [Watercolour](techniques-type-1.md#watercolor), [Editorial Minimal](postwar-postmodern-3.md#editorial-minimal)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Aurora Gradient](digital-ui-2.md#aurora-gradient) | pale palette and quiet | luminous colour field | desaturate aurora to pearl tones | 50/50 |
| [Glassmorphism](digital-ui-2.md#glassmorphism) | pale dreamy tone | translucent panels | low-contrast glass over pearl gradients | 40/60 with glass as anchor |
| [Watercolour](techniques-type-1.md#watercolor) | palette and atmosphere | transparent washes | soft watercolour washes in pearl and lavender | 50/50 |
| [Editorial Minimal](postwar-postmodern-3.md#editorial-minimal) | dreamlike imagery | strict grid and serif-sans pairing | editorial grid with ethereal photographs | 40/60 with editorial as anchor |

Sources: [Ethereal wave (Wikipedia)](https://en.wikipedia.org/wiki/Ethereal_wave) · [Vaughan Oliver (Wikipedia)](https://en.wikipedia.org/wiki/Vaughan_Oliver)

<a id="skeuomorphism"></a>
### Skeuomorphism

`skeuomorphism` · ui-style · 1984 – 2013 (term predates computing; peak in GUIs c. 2007-2013 (iPhone OS to iOS 6); echoes survive in icons and neumorphism) · also skeuomorphic UI, realism UI, rich design

A UI convention that dresses digital controls as their physical ancestors: leather, paper, felt, brushed metal, stitched edges. It helped newcomers read touchscreens and early GUIs by analogy, then fell from favour once users no longer needed the metaphor.

**Places:** Cupertino, USA  
**People:** Scott Forstall; Steve Jobs  
**Institutions:** Apple  
**Works to study:** iOS 6 Notes (legal pad) and iBooks (wooden shelf); Game Center green felt; Podcasts app reel-to-reel tape

**Principles:** Borrow the look of a familiar physical object to teach function; Show depth with lighting, bevels and drop shadows; Make controls look pressable and textures touchable; Let material and craft signal quality.

**Signature moves:** each screen dressed as one physical object (legal pad, bookshelf, card table) rather than a neutral panel; top-lit lighting model: inner highlight on the upper edge, soft drop shadow below every raised control; letterpress text: a 1px light shadow under dark type so labels look stamped into the surface; tactile seams such as stitching, torn perforations and bevelled metal rims at panel edges.

**How to make it**

1. Pick the real object whose use the screen inherits (notepad, mixing desk, calendar) and photograph or study its materials, wear and light.
2. Block the layout as that object: a toolbar becomes a leather strip or metal bar, the content area becomes the paper or felt.
3. Set one global light source from the top and keep it consistent: highlights on upper bevels, shadows falling down and slightly out.
4. Build materials as layered raster textures (wood, linen, leather) with noise and subtle vignettes; keep a plain colour fallback underneath.
5. Draw controls as objects with real affordances: rocker toggles, rotary knobs with a pointer notch, glossy capsule buttons with pressed states.
6. Set labels in the system sans with a letterpress shadow; use a handwriting face only where the object would carry handwriting.
7. Animate with physical metaphors only (page curl, knob rotation, spring bounce) and keep durations short.
8. Finish by checking text contrast over every texture and flattening any texture that sits directly behind body copy.

**It never:** flat solid fills with no light source; materials that contradict the metaphor (felt on a calculator); abstract geometric layouts with no physical referent; hairline icons without depth.

**Starting colours:** `#f4ecd2` ground (legal-pad cream) · `#3b2a1a` ink (dark tan leather ink) · `#8a5a32` secondary (saddle leather brown) · `#2f6b3a` accent (card-table felt green) · `#b9bcc0` metal (brushed aluminium) · `#c8372d` signal (notification badge red)  
**Typefaces:** Helvetica Neue for body (free: Arimo), iOS system face of the period; carries the letterpress shadow cleanly; Lucida Grande for body (free: Noto Sans), Mac OS X system face in the same era of rich interfaces; Marker Felt for lettering (free: Permanent Marker), Apple's felt-pen face used in the iOS Notes legal pad  
**Proportions and system:** controls sized to fingertip targets of at least 44pt on touch; bevels 1-2px highlight over 2-4px shadow, light from 90 degrees above; object frame occupies the full screen with a 10-20pt material border; texture contrast kept under about 10% luminance variation behind text

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| leather browns, paper cream, brushed aluminium greys, felt green | Helvetica or Lucida Grande with embossed letterpress shadow, handwriting faces for notes | object-as-screen layouts, toolbars styled as physical bars, centred device-like panels | stitched leather, torn paper, wood grain, linen, glass gloss | page curls, toggle switches, rotary knobs, torn edges | physical metaphors: page turns, flips, knobs that rotate, springs |

**Axes:** ornament 7 · geometry 5 · temperature 7 · time 6 · hand 4 · volume 6 · density 7  
**Mood:** tactile, familiar, crafted, nostalgic  
**Best for:** onboarding novice users; audio plug-ins and instrument UIs; games and toys; app icons; kiosk interfaces for unfamiliar audiences  
**Avoid for:** dense productivity software; responsive multi-device systems; brands wanting a contemporary feel; metaphors whose source object users no longer know  
**Prompt terms:** skeuomorphic UI, iOS 6 era interface, stitched leather texture app, embossed letterpress text, realistic brushed metal knobs, glossy 3D app icon, wood grain bookshelf UI  
**Clichés to avoid:** stitched leather calendar header; green felt card table; page-curl transition on everything  
**Accessibility:** Textures behind text cut contrast and add visual noise; heavy decoration raises cognitive load, though strong affordances help clickability.  

**Influenced by:** [Arts and Crafts](modern-movements-1.md#arts-and-crafts), [Victorian](historic-2.md#victorian)  
**Influenced:** [Neumorphism](digital-ui-2.md#neumorphism), [Claymorphism](digital-ui-3.md#claymorphism), [Frutiger Aero](digital-ui-2.md#frutiger-aero)  
**Related:** [Aqua](digital-ui-1.md#aqua), [Frutiger Aero](digital-ui-2.md#frutiger-aero)  
**Contrasts with:** [Flat Design](digital-ui-2.md#flat-design), [Minimalism](postwar-postmodern-2.md#minimalism), [Swiss Style / International Typographic Style](modern-movements-3.md#swiss-international)  
**Blends well with:** [Frutiger Aero](digital-ui-2.md#frutiger-aero), [Y2K Aesthetic](digital-ui-1.md#y2k)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Frutiger Aero](digital-ui-2.md#frutiger-aero) | convincing object metaphors, letterpress labels and hand-crafted material textures | glossy aqua glass, sky and water imagery, optimistic eco-tech palette | take the object structure and control affordances from skeuomorphism; replace leather and wood with Aero's glass, water droplets and sky gradients so the metaphor feels light rather than heavy | 60/40 with skeuomorphism as anchor |
| [Y2K Aesthetic](digital-ui-1.md#y2k) | physical control logic: knobs, toggles, bevelled panels | chrome, iridescent plastics, Bondi-blue translucency and techno type | build a device-like interface with skeuomorphic controls, then swap natural materials for Y2K chrome and translucent candy plastic; tension sits between earnest realism and playful futurism | 50/50, structure from skeuomorphism, surface from Y2K |

Sources: [Skeuomorphism (Nielsen Norman Group)](https://www.nngroup.com/articles/skeuomorphism/) · [Skeuomorphism UX: what it is and why it disappeared (LogRocket)](https://blog.logrocket.com/ux-design/skeuomorphism-ux-what-it-is-why-it-disappeared) · [What Apple learned from skeuomorphism (AppleInsider)](https://appleinsider.com/articles/22/08/23/what-apple-learned-from-skeuomorphism-and-why-it-still-matters)

<a id="outrun"></a>
### Outrun

`outrun` · aesthetic · 1986 – now (named after Sega's arcade game Out Run (1986); as an aesthetic and synthwave subgenre it dates from the 2010s (Kavinsky's OutRun, 2013)) · also outrun aesthetic, retrowave driving

A sub-aesthetic of synthwave centred on night driving: sports cars on endless roads, neon sunsets, palm-lined coasts and wireframe grids. Named for Sega's 1986 arcade racer, it compresses 1980s car, arcade and film imagery into one escapist scene.

**Places:** Tokyo, Japan (Sega); France (synthwave scene)  
**People:** Yu Suzuki; Kavinsky  
**Institutions:** Sega  
**Works to study:** Out Run arcade game (1986); Kavinsky, OutRun (2013); Drive (2011)

**Principles:** Forward motion toward a horizon; Neon sunset against dark sky; Car culture as freedom; Chrome and grid geometry.

**Signature moves:** a sports car driving into a neon sunset along a gridded road; magenta-to-orange sky gradient with palm silhouettes; chrome italic script logos; arcade racing references with speed lines.

**How to make it**

1. Set a road receding to a central vanishing point under a striped sun.
2. Place a rear-view sports car or arcade-style car as hero.
3. Grade the sky magenta to orange with purple night above.
4. Add palm silhouettes and a cyan grid floor.
5. Set the title in chrome italic script with an extended sans subtitle.
6. Add speed lines, motion blur and scanlines.
7. Check glow does not erase text edges.

**It never:** daylight; realistic traffic; muted colour; city grime.

**Starting colours:** `#120024` ground (purple night) · `#ffffff` ink (white) · `#ff3cac` accent (sunset magenta) · `#ff9a3c` secondary (sunset orange) · `#2de2e6` secondary (cyan grid) · `#d0d4db` metal (chrome)  
**Typefaces:** chrome script lettering for lettering (free: Mr Dafoe), 1980s chrome logo tradition; Press Start 2P for body (free: Press Start 2P), arcade bitmap; Eurostile Extended for display (free: Michroma), wide racing sans  
**Proportions and system:** central vanishing point; horizon at about 50%; 16:9 or 4:3 arcade framing; sun stripes widening toward the bottom

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| sunset magenta to orange, cyan grid, purple night, black | chrome italic script, extended sans, arcade bitmap | one-point perspective road, car from behind, sun on horizon | chrome, neon, scanlines | Ferrari Testarossa-style car, palm trees, striped sun, grid road | constant forward scroll, road lines rushing past, neon pulse |

**Axes:** ornament 5 · geometry 8 · temperature 6 · time 7 · hand 1 · volume 8 · density 4  
**Mood:** escapist, nostalgic, fast, nocturnal  
**Best for:** racing games; music artwork; automotive nostalgia events; posters  
**Avoid for:** sober corporate comms; road-safety messaging (glamorises speed)  
**Prompt terms:** outrun aesthetic, Testarossa neon sunset, retro driving grid road, palm trees magenta sky, Out Run arcade, chrome italic logo  
**Clichés to avoid:** red sports car into striped sun; palm silhouettes on grid; 'OUTRUN' chrome text  
**Accessibility:** Similar to synthwave: glow on small text and constant scrolling motion need restraint and reduced-motion support.  

**Influenced by:** [Pixel Art](digital-ui-1.md#pixel-art), [New Wave Typography](postwar-postmodern-2.md#new-wave-typography), [Streamline Moderne](modern-movements-2.md#streamline-moderne)  
**Influenced:** [Synthwave](digital-ui-2.md#synthwave)  
**Related:** [Synthwave](digital-ui-2.md#synthwave), [Vaporwave](digital-ui-2.md#vaporwave), [Retro-Futurism](digital-ui-1.md#retro-futurism)  
**Contrasts with:** [Solarpunk](digital-ui-2.md#solarpunk), [Cottagecore](lifestyle-aesthetics-2.md#cottagecore), [Swiss Web Design](digital-ui-2.md#swiss-web)  
**Blends well with:** [Synthwave](digital-ui-2.md#synthwave), [Pixel Art](digital-ui-1.md#pixel-art), [Low Poly](digital-ui-1.md#low-poly)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Synthwave](digital-ui-2.md#synthwave) | car and road narrative | wider neon retro vocabulary | outrun's road under synthwave's sun | 50/50 |
| [Pixel Art](digital-ui-1.md#pixel-art) | composition | arcade sprite rendering | render as a 16-bit arcade frame | 50/50 |
| [Low Poly](digital-ui-1.md#low-poly) | palette and narrative | faceted 3D | low-poly car and mountains with neon edges | 60/40 with outrun as anchor |

Sources: [Out Run (Wikipedia)](https://en.wikipedia.org/wiki/Out_Run) · [Synthwave (Wikipedia)](https://en.wikipedia.org/wiki/Synthwave)

<a id="web-1-0"></a>
### Web 1.0

`web-1-0` · period · 1991 – 2004 (retronym for the early, mostly static web (c. 1989-2004); GeoCities 1994-2009; revived by Neocities and the indie/small-web scene) · also GeoCities aesthetic, old web, 90s personal homepage, indie web (revival)

A historical period of the web, now also an aesthetic: hand-coded personal homepages built with tables, frames, tiled backgrounds, animated GIFs, marquees and guestbooks. Amateur and exuberant, it represents a self-published internet before platforms standardised everything.

**Places:** global; GeoCities (Beverly Hills/Santa Monica, USA)  
**People:** Tim Berners-Lee; David Bohnett; John Rezner  
**Institutions:** CERN; GeoCities; Tripod; Internet Archive (preservation)  
**Works to study:** GeoCities personal homepages; 88x31 badge buttons; Space Jam (1996) website; Archive Team GeoCities torrent (2010)

**Principles:** Anyone can publish; hand-made over templated; Personal expression over polish; Use every HTML feature available; Link generously, webrings and guestbooks.

**Signature moves:** tiled background images and table-based layouts; animated GIFs: under-construction signs, counters, spinning logos; default link colours and system fonts; guestbooks, webrings and hit counters as features.

**How to make it**

1. Lay out with tables or a single centred column about 600-800px wide.
2. Tile a background image (starfield, marble, parchment).
3. Use system fonts: Times New Roman, Arial, Verdana, Comic Sans MS.
4. Add animated GIFs, horizontal rules, marquees and blinking text sparingly.
5. Include web-1.0 furniture: guestbook link, webring, visitor counter.
6. Keep images small and low-colour (web-safe palette).
7. Check contrast over tiled backgrounds and use semantic markup underneath.

**It never:** responsive card grids; modern web fonts; smooth CSS animation; large hero photography.

**Starting colours:** `#000033` ground (starfield navy) · `#ffffff` ink (white) · `#ffff00` accent (web-safe yellow) · `#00ffff` secondary (web-safe cyan) · `#ff00ff` secondary (web-safe magenta) · `#0000ff` signal (default link blue)  
**Typefaces:** Times New Roman for body (free: Tinos), browser default; Comic Sans MS for display (free: Comic Neue), Vincent Connare's casual face, ubiquitous on personal pages; Verdana for body (free: Noto Sans), Matthew Carter's screen face; DejaVu Sans is open source but not on Google Fonts  
**Proportions and system:** 600-800px fixed-width layouts; 88x31 buttons and 468x60 banners; web-safe 216-colour palette; centred alignment as default

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| default link blue and purple, tiled starfield or marble backgrounds, web-safe 216 colours | Times New Roman, Comic Sans, Arial, Verdana, WordArt-style GIF headers | table layouts, frames, centred everything, spacer GIFs | tiled background images, low-res GIFs, dithering | under-construction signs, hit counters, 88x31 buttons, spinning globes, marquee text, webring badges | animated GIFs, blink and marquee, MIDI autoplay |

**Axes:** ornament 6 · geometry 5 · temperature 6 · time 5 · hand 8 · volume 8 · density 7  
**Mood:** amateur, exuberant, nostalgic, personal  
**Best for:** personal sites and fan pages; indie web and Neocities; nostalgia campaigns; artist and zine sites  
**Avoid for:** commercial checkout flows; accessibility-regulated services; mobile-first products without adaptation  
**Prompt terms:** GeoCities website, 90s personal homepage, under construction GIF, tiled starfield background, 88x31 buttons, web 1.0 aesthetic, marquee text  
**Clichés to avoid:** under-construction worker GIF; Comic Sans on starfield; hit counter at 000001  
**Accessibility:** Blink and marquee violate motion guidance; tiled backgrounds behind text and table layouts harm readability and screen-reader flow.  

**Influenced by:** [Punk DIY](postwar-postmodern-2.md#punk-diy), [Collage](techniques-type-2.md#collage), [Kitsch](postwar-postmodern-1.md#kitsch)  
**Influenced:** [Brutalist Web Design](digital-ui-2.md#brutalist-web), [Vaporwave](digital-ui-2.md#vaporwave), [ASCII Art](digital-ui-1.md#ascii-art)  
**Related:** [Brutalist Web Design](digital-ui-2.md#brutalist-web), [Y2K Aesthetic](digital-ui-1.md#y2k), [Pixel Art](digital-ui-1.md#pixel-art), [Scrapbook](lifestyle-aesthetics-1.md#scrapbook)  
**Contrasts with:** [Material Design](digital-ui-2.md#material-design), [Swiss Web Design](digital-ui-2.md#swiss-web), [Bento Grid](digital-ui-2.md#bento-grid)  
**Blends well with:** [Pixel Art](digital-ui-1.md#pixel-art), [Brutalist Web Design](digital-ui-2.md#brutalist-web), [Scrapbook](lifestyle-aesthetics-1.md#scrapbook), [Neo-Brutalism](digital-ui-3.md#neo-brutalism)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Pixel Art](digital-ui-1.md#pixel-art) | page structure and furniture | sprites and bitmap type | pixel GIFs and icons on a 1.0 page | 60/40 with web 1.0 as anchor |
| [Brutalist Web Design](digital-ui-2.md#brutalist-web) | nostalgic furniture | intentional rawness | raw HTML with a few 1.0 artefacts | 40/60 with brutalist as anchor |
| [Scrapbook](lifestyle-aesthetics-1.md#scrapbook) | personal homepage format | pasted ephemera and memory-keeping | personal pages with pasted photos, stickers and handwritten notes | 50/50 |
| [Neo-Brutalism](digital-ui-3.md#neo-brutalism) | nostalgic content | bold outlined modern frame | 1.0 artefacts inside neo-brutalist cards | 40/60 with neo-brutalism as anchor |

Sources: [Web 2.0 (Wikipedia; defines Web 1.0)](https://en.wikipedia.org/wiki/Web_2.0) · [GeoCities (Wikipedia)](https://en.wikipedia.org/wiki/GeoCities) · [Brutalism and Antidesign (NN/g; notes early-web roots)](https://www.nngroup.com/articles/brutalism-antidesign/)

<a id="low-poly"></a>
### Low Poly

`low-poly` · technique · 1993 – now (technical necessity of 1990s 3D consoles (e.g. Super Mario 64, 1996); deliberate art style revival from c. late 2013) · also low-polygon art, faceted 3D

A 3D technique using few polygons so facets stay visible, with flat or gradient shading. Once a hardware limit of 1990s consoles, it was revived around 2013 as a minimal, stylised look and as the 3D counterpart of pixel art.

**Places:** Japan and USA (console industry); online (indie games, Behance)  
**People:** Timothy J. Reynolds  
**Institutions:** Nintendo; Sony PlayStation  
**Works to study:** Super Mario 64 (1996); Superhot (2016); Timothy J. Reynolds low-poly illustrations (2013-)

**Principles:** Visible facets as style; Simplify form to essentials; Flat or soft-gradient shading per face; Strong lighting and colour to carry mood.

**Signature moves:** objects and landscapes made of visible flat-shaded triangular facets; gradient lighting across facets rather than texture; simple pastel or sunset palettes; stylised scenes with few objects and clean silhouettes.

**How to make it**

1. Model in Blender or a similar tool with a low triangle budget (a few hundred per object).
2. Use flat shading so each face reads as one colour.
3. Light with one key light and soft ambient; tint shadows with the palette.
4. Colour with vertex colours or a gradient map, not image textures.
5. Keep composition simple: a hero object, a ground plane, a sky gradient.
6. Render orthographic or with a modest perspective.
7. Finish with slight fog to separate depth.

**It never:** photo textures; high-poly smooth shading; busy detailed scenes; hand-drawn line art.

**Starting colours:** `#fdf0e6` ground (pale peach sky) · `#2b2d42` ink (dusk navy) · `#ef8354` accent (sunset orange) · `#4ecdc4` secondary (teal) · `#8d99ae` secondary (slate facet)  
**Typefaces:** Futura for display (free: Jost), geometric forms match faceted shapes; Outfit for body (free: Outfit), clean geometric body  
**Proportions and system:** triangle budget 100-1000 per object; one key light at 30-60 degrees; 3-5 colour gradient map; horizon in the lower third

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| pastel gradients, sunset oranges and teals, flat earthy tones | geometric sans, faceted display lettering | isometric dioramas, floating islands, triangulated landscapes | flat-shaded polygons, no textures or simple vertex colours | faceted mountains, polygon animals, triangulated portraits | slow orbiting cameras, faceted morphs, PS1-style vertex jitter (retro variant) |

**Axes:** ornament 2 · geometry 9 · temperature 5 · time 7 · hand 2 · volume 4 · density 3  
**Mood:** clean, playful, nostalgic, calm  
**Best for:** indie games; explainer illustrations; tech backgrounds; WebGL hero scenes  
**Avoid for:** photoreal product visualisation; medical or engineering precision  
**Prompt terms:** low poly 3D, faceted polygon landscape, flat shaded triangles, low poly isometric diorama, PS1 graphics, triangulated geometric art  
**Clichés to avoid:** triangulated wolf or lion head; low-poly fox on floating island; polygon background wallpaper  
**Accessibility:** Mostly decorative; triangulated backgrounds behind text add noise, so use overlays for contrast.  

**Influenced by:** [Pixel Art](digital-ui-1.md#pixel-art), [Cubism](modern-movements-1.md#cubism), [Generative Art](digital-ui-1.md#generative-art)  
**Influenced:** [Vaporwave](digital-ui-2.md#vaporwave)  
**Related:** [Pixel Art](digital-ui-1.md#pixel-art), [Isometric Illustration](techniques-type-2.md#isometric), [Vaporwave](digital-ui-2.md#vaporwave)  
**Contrasts with:** [Claymorphism](digital-ui-3.md#claymorphism), [Watercolour](techniques-type-1.md#watercolor), [Skeuomorphism](digital-ui-1.md#skeuomorphism)  
**Blends well with:** [Isometric Illustration](techniques-type-2.md#isometric), [Synthwave](digital-ui-2.md#synthwave), [Vaporwave](digital-ui-2.md#vaporwave)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Isometric Illustration](techniques-type-2.md#isometric) | faceted modelling | isometric camera | render low-poly scenes with an isometric orthographic camera for diorama views | 50/50 |
| [Synthwave](digital-ui-2.md#synthwave) | faceted terrain | neon sunset palette | neon edges on low-poly mountains under a synthwave sun | 40/60 with synthwave as anchor |
| [Vaporwave](digital-ui-2.md#vaporwave) | faceted forms | pink-teal ironic nostalgia | low-poly busts and palms in vapor palette | 40/60 with vaporwave as anchor |

Sources: [Low poly (Wikipedia)](https://en.wikipedia.org/wiki/Low_poly) · [Pixel art (Wikipedia)](https://en.wikipedia.org/wiki/Pixel_art)

<a id="cybercore"></a>
### Cybercore

`cybercore` · aesthetic · 1997 – now (internet-era tag; sometimes a synonym for the narrower techno-futurist strand of Y2K (late 1990s-early 2000s); revived in 2020s fashion and social media (Nylon, 2024)) · also cyber Y2K, chromecore (variant), Y3K (related)

An internet aesthetic tag for the harder, techier side of Y2K: wireframe globes, HUD graphics, chrome, acid greens, cyber goggles and digital grids. Less candy-sweet than Y2K pop, it romanticises early-internet cyberspace and is revived through fashion and edits.

**Places:** online (Tumblr, TikTok); Harajuku, Tokyo (cyber fashion roots)  
**Works to study:** late-1990s Harajuku cyber fashion; turn-of-millennium techno music-video graphics; 2020s Y3K K-pop styling (aespa)

**Principles:** Cyberspace as glamorous frontier; Graphic HUD and interface fragments as decoration; Chrome, mesh and acid colour; Dense, layered techno collage.

**Signature moves:** acid green and electric blue on black with chrome; dense layers of data readouts, binary, wireframes and UI windows; pixel fonts and extended techno sans; early-internet hacker imagery: circuit boards, CRT glow, 3D primitives.

**How to make it**

1. Set a black ground and pick acid green plus one electric secondary.
2. Collage UI windows, code, wireframe globes and circuit patterns in overlapping layers.
3. Add chrome or metallic 3D elements as focal points.
4. Set labels in pixel and monospace fonts; headlines in extended techno sans.
5. Add scanlines, glow and slight pixelation.
6. Keep one area calm for readable text.
7. Check that body text sits on solid black.

**It never:** pastel softness; natural organic imagery; quiet minimal layouts; serif typography.

**Starting colours:** `#000000` ground (black) · `#39ff14` ink (acid green) · `#1f51ff` accent (electric blue) · `#c0c0c0` metal (chrome silver) · `#ff2fb3` signal (hot pink)  
**Typefaces:** Silkscreen for body (free: Silkscreen), small pixel labels; Orbitron for display (free: Orbitron), extended techno headlines; Share Tech Mono for body (free: Share Tech Mono), readouts  
**Proportions and system:** many overlapping layers, 30-60% coverage per layer; pixel type at integer multiples of its native size; scanlines every 2-4px; one calm text zone per composition

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| acid green, electric blue, chrome silver, black, hot pink accents | pixel fonts, extended techno sans, monospace readouts | layered HUD overlays, wireframe spheres, busy collages with UI windows | chrome, mesh, scanlines, LED dots | wireframe globes, barcodes, circuit lines, cyber goggles, binary | spinning wireframes, ticker readouts, strobing transitions |

**Axes:** ornament 6 · geometry 7 · temperature 3 · time 9 · hand 2 · volume 8 · density 8  
**Mood:** techy, edgy, nostalgic, electric  
**Best for:** fashion and music visuals; club and rave posters; gaming merch; social content  
**Avoid for:** calm reading interfaces; institutional brands; older audiences without the reference  
**Prompt terms:** cybercore aesthetic, Y2K cyber, wireframe globe HUD, acid green chrome, techno futurism 2000, digital grid collage, cyber goggles fashion  
**Clichés to avoid:** spinning wireframe globe with binary rain; acid green barcode tattoo; random HUD circles everywhere  
**Accessibility:** Dense overlays and strobing effects risk seizures and overload; avoid flashing above three per second.  
**Cultural note:** Borrows from Japanese and Korean street and pop fashion; credit those scenes rather than presenting them as generic.  

**Influenced by:** [Y2K Aesthetic](digital-ui-1.md#y2k), [Cyberpunk](digital-ui-1.md#cyberpunk), [Synthwave](digital-ui-2.md#synthwave)  
**Related:** [Y2K Aesthetic](digital-ui-1.md#y2k), [Cyberpunk](digital-ui-1.md#cyberpunk), [Glitch Art](digital-ui-1.md#glitch-art)  
**Contrasts with:** [Cottagecore](lifestyle-aesthetics-2.md#cottagecore), [Solarpunk](digital-ui-2.md#solarpunk), [Ethereal](digital-ui-1.md#ethereal)  
**Blends well with:** [Glitch Art](digital-ui-1.md#glitch-art), [Pixel Art](digital-ui-1.md#pixel-art), [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glitch Art](digital-ui-1.md#glitch-art) | data-dense collage | signal corruption | glitch the collage edges and transitions | 70/30 with cybercore as anchor |
| [Pixel Art](digital-ui-1.md#pixel-art) | palette and mood | sprite-level rendering | draw icons and avatars as pixel sprites in acid green | 60/40 with cybercore as anchor |
| [Dark-Mode Terminal Aesthetic](digital-ui-1.md#dark-terminal) | chrome and collage energy | functional terminal UI | use the terminal as the readable base and cybercore collage in headers | 40/60 with terminal as anchor |

Sources: [Y2K aesthetic (Wikipedia; notes 'cybercore' usage)](https://en.wikipedia.org/wiki/Y2K_aesthetic) · [Neo Y2K (Consumer Aesthetics Research Institute)](https://cari.institute/aesthetics/neo-y2k)

<a id="y2k"></a>
### Y2K Aesthetic

`y2k` · aesthetic · 1997 – 2004 (retrospective internet label coined via CARI (then the Y2K Aesthetic Institute); revived as Neo Y2K from c. 2019) · also Y2K futurism, millennium aesthetic, Neo Y2K (revival)

A retrospective internet-era label for turn-of-the-millennium techno-optimism: chrome, translucent candy plastics, bubble shapes, silver and iridescent sheens. It expressed excitement about the digital future; researchers later named and catalogued it, sparking a 2020s revival.

**Places:** USA; Japan; Europe  
**People:** Evan Collins (CARI, research); Jonathan Ive (iMac G3 design team)  
**Institutions:** Consumer Aesthetics Research Institute; Apple  
**Works to study:** iMac G3 (1998); The Matrix (1999) promo graphics; Designers Republic Wipeout graphics; Nokia 3310 era gadgets

**Principles:** Futurism as optimism; Shiny, liquid, reflective surfaces; Translucent coloured plastic; Blobby organic tech forms; Techno-graphic typography.

**Signature moves:** liquid chrome and iridescent holographic surfaces; translucent candy plastics such as Bondi blue and baby pink; extended techno sans, pixel fonts and bubble lettering together; blobby organic tech shapes, orbits, sparkles and low-res 3D renders.

**How to make it**

1. Collect references from late-1990s and early-2000s hardware, music videos and websites (CARI archive is a good starting point).
2. Pick a palette of chrome silver, one translucent candy colour and one holographic gradient.
3. Build hero shapes as blobs, pills and orbits; render chrome with an environment map or a gradient-map shortcut.
4. Set headlines in an extended techno sans or chrome lettering; small labels in a pixel font.
5. Layer sparkles, star bursts and lens flares sparingly around focal points.
6. Add UI chrome such as pill buttons with gloss highlights and rounded translucent panels.
7. Finish with a slight bloom or grain; check text on chrome for contrast and put body copy on solid fills.

**It never:** muted earthy palettes; hand-made craft textures; strict modernist restraint; matte flat surfaces only.

**Starting colours:** `#eef3f8` ground (pale ice silver) · `#1a1d3a` ink (midnight navy) · `#c0c7d1` metal (chrome silver) · `#0095b6` accent (Bondi blue) · `#ffb6d9` secondary (baby pink plastic) · `#b8ff3c` signal (lime)  
**Typefaces:** Eurostile Extended for display (free: Michroma), wide squared techno forms of the period; OCR-A for body (free: Share Tech Mono), machine-readable aesthetic for labels; bitmap pixel type for lettering (free: Silkscreen), small pixel labels typical of early-2000s web  
**Proportions and system:** pill shapes with radius equal to half the height; chrome gradients with 3-5 sharp light bands; orbit rings at 15-30 degree tilts; centred, symmetrical hero compositions

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| chrome silver, iridescent holographic, Bondi blue, baby pink, lime | extended techno sans, pixel fonts, bubble and chrome lettering | floating 3D objects, orbiting rings, busy layered collage | chrome, translucent plastic, liquid metal, glitter | bubbles, blobs, globes, butterflies, lens flares, CD discs | spinning chrome logos, morphing blobs, lens-flare sweeps |

**Axes:** ornament 7 · geometry 4 · temperature 5 · time 8 · hand 2 · volume 8 · density 7  
**Mood:** optimistic, glossy, playful, futuristic  
**Best for:** fashion and beauty campaigns; music and youth culture; nostalgia marketing; event graphics  
**Avoid for:** institutional or financial trust; accessibility-critical apps; timeless brand identities  
**Prompt terms:** Y2K aesthetic, chrome type, iridescent holographic, translucent iMac G3 plastic, bubble blob 3D, millennium futurism, metallic liquid render  
**Clichés to avoid:** chrome butterfly; butterfly clips and low-rise nostalgia; liquid chrome text on pink  
**Accessibility:** Reflective type and busy backgrounds harm legibility; flashing and spinning effects need reduced-motion options.  
**Cultural note:** Draws on Japanese and Korean pop graphic design; credit those sources rather than flattening them into generic 'Y2K'.  

**Influenced by:** [Space Age](postwar-postmodern-1.md#space-age), [Atomic Age](postwar-postmodern-1.md#atomic-age), [Psychedelic](postwar-postmodern-2.md#psychedelic)  
**Influenced:** [Frutiger Aero](digital-ui-2.md#frutiger-aero), [Cybercore](digital-ui-1.md#cybercore), [Aqua](digital-ui-1.md#aqua)  
**Related:** [Aqua](digital-ui-1.md#aqua), [Cybercore](digital-ui-1.md#cybercore), [Frutiger Aero](digital-ui-2.md#frutiger-aero), [Vaporwave](digital-ui-2.md#vaporwave)  
**Contrasts with:** [Minimalism](postwar-postmodern-2.md#minimalism), [Swiss Style / International Typographic Style](modern-movements-3.md#swiss-international), [Brutalist Web Design](digital-ui-2.md#brutalist-web), [Kintsugi](world-traditions-3.md#kintsugi), [Khmer Angkor relief and ornament](world-traditions-1.md#khmer-angkor)  
**Blends well with:** [Cybercore](digital-ui-1.md#cybercore), [Pixel Art](digital-ui-1.md#pixel-art), [Kawaii](lifestyle-aesthetics-1.md#kawaii)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Cybercore](digital-ui-1.md#cybercore) | chrome, candy plastics and optimistic future | acid green, data overlays, darker hacker mood | keep Y2K chrome objects; set them on black with cybercore's acid readouts and grids; tension sits between bubbly and edgy | 50/50 |
| [Pixel Art](digital-ui-1.md#pixel-art) | glossy 3D surfaces | low-res sprites and bitmap fonts | pair chrome hero objects with pixel icons and type, as early-2000s sites did | 70/30 with Y2K as anchor |
| [Kawaii](lifestyle-aesthetics-1.md#kawaii) | chrome, holographic sheen and tech motifs | cute characters and soft pastel feeling | put kawaii characters in Y2K translucent pinks and holographic stickers; keep chrome for frames and logos | 55/45 with Y2K as anchor |

Sources: [Y2K aesthetic (Consumer Aesthetics Research Institute)](https://cari.institute/aesthetics/y2k-aesthetic) · [Y2K aesthetic (Wikipedia)](https://en.wikipedia.org/wiki/Y2K_aesthetic) · [CARI history](https://www.cari.institute/history)

<a id="aqua"></a>
### Aqua

`aqua` · ui-style · 2000 – 2014 (unveiled at Macworld San Francisco, 5 January 2000; shipped with Mac OS X 10.0 (2001); pinstripes removed by Leopard; flattened in OS X Yosemite (2014)) · also Mac OS X Aqua, lickable UI, gel UI

Apple's water-themed interface for Mac OS X: glossy gel buttons, translucent menus, pinstripes and drop shadows that echoed the candy-coloured iMac. It made the GUI feel liquid and luxurious, defining early-2000s skeuomorphic gloss.

**Places:** Cupertino, USA  
**People:** Steve Jobs  
**Institutions:** Apple  
**Works to study:** Mac OS X 10.0 Cheetah (2001); Aqua gel buttons and Dock; iMac G3 / Power Mac G3 translucent hardware (as source)

**Principles:** Interface as liquid, lickable material; Translucency and reflection; Match hardware's candy-plastic identity; Rich shadows for window depth.

**Signature moves:** lickable translucent gel buttons with a bright top highlight and blue fill; fine horizontal pinstripes on window backgrounds; red, yellow and green traffic-light window controls; brushed metal and soft drop shadows under windows.

**How to make it**

1. Set window backgrounds with fine 1px pinstripes or brushed metal for media apps.
2. Build gel buttons as rounded pills: deep aqua base, white gloss band on the top half, soft inner glow at the bottom.
3. Place red, yellow and green circular controls at the top left of every window.
4. Set all UI text in Lucida Grande at 13px with 11px small labels.
5. Give windows large soft drop shadows to lift them off the desktop.
6. Animate with the genie effect and pulsing default buttons.
7. Check that labels on gel buttons keep enough contrast.

**It never:** flat matte controls; dark mode palettes; square sharp buttons; neon colours.

**Starting colours:** `#ececec` ground (pinstripe light grey) · `#000000` ink (label black) · `#3e8ede` accent (aqua gel blue) · `#ff5f57` signal (close red) · `#febc2e` signal (minimise yellow) · `#9a9a9a` metal (brushed metal grey)  
**Typefaces:** Lucida Grande for body (free: Noto Sans), the Mac OS X system face from 2000 to 2014  
**Proportions and system:** 13px system type, 11px small; gloss highlight on the upper 50% of buttons; pinstripe period 2px; window controls about 12-14px diameter with 8px spacing

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| aqua blue, graphite, white pinstripes, traffic-light red/yellow/green | Lucida Grande | windows with gel title buttons, Dock with magnifying icons, sheets sliding from title bars | gel, glass, pinstriped cloth, brushed metal | pulsing blue default button, traffic-light window controls, genie effect | genie minimise, Dock magnification, pulsing default button |

**Axes:** ornament 7 · geometry 5 · temperature 4 · time 7 · hand 1 · volume 6 · density 5  
**Mood:** glossy, playful, premium, optimistic  
**Best for:** retro-tech nostalgia; toy-like controls; music and creative apps  
**Avoid for:** modern platform-native apps; dense data tools  
**Prompt terms:** Mac OS X Aqua, gel buttons, glossy aqua UI, pinstripe window, lickable interface, 2000s Mac interface, brushed metal window  
**Clichés to avoid:** glossy aqua button on everything; brushed metal for no reason  
**Accessibility:** Pinstripes and gloss reduce contrast behind text; the pulsing default button aided affordance.  

**Influenced by:** [Y2K Aesthetic](digital-ui-1.md#y2k), [Skeuomorphism](digital-ui-1.md#skeuomorphism)  
**Influenced:** [Frutiger Aero](digital-ui-2.md#frutiger-aero), [Glassmorphism](digital-ui-2.md#glassmorphism), [Liquid Glass](digital-ui-3.md#liquid-glass)  
**Related:** [Frutiger Aero](digital-ui-2.md#frutiger-aero), [Skeuomorphism](digital-ui-1.md#skeuomorphism), [Y2K Aesthetic](digital-ui-1.md#y2k)  
**Contrasts with:** [Flat Design](digital-ui-2.md#flat-design), [Metro (Microsoft Design Language)](digital-ui-2.md#metro-design)  
**Blends well with:** [Y2K Aesthetic](digital-ui-1.md#y2k), [Frutiger Aero](digital-ui-2.md#frutiger-aero)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Y2K Aesthetic](digital-ui-1.md#y2k) | gel buttons and pinstripes | chrome, candy plastics and techno type | Aqua controls on Y2K translucent plastic panels | 50/50 |
| [Frutiger Aero](digital-ui-2.md#frutiger-aero) | Mac gel interface | nature imagery and Windows-side gloss | Aqua controls over Aero sky and water backdrops | 50/50 |

Sources: [Apple Unveils Mac OS X (Apple press release, 5 Jan 2000)](https://www.apple.com/newsroom/2000/01/05Apple-Unveils-Mac-OS-X/) · [Aqua (user interface) (Wikipedia)](https://en.wikipedia.org/wiki/Aqua_(user_interface)) · [A quick dip into Aqua (TidBITS, 2000)](https://tidbits.com/2000/01/17/a-quick-dip-into-aqua-the-mac-os-x-interface/)

