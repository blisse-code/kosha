# Digital and interface styles

34 styles, oldest first. Generated from `data/styles.json`; edit the data, not this page. [Back to the index](index.md).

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

**Influenced by:** [Constructivism](modern-movements.md#constructivism), [Op Art](postwar-postmodern.md#op-art), [Minimalism](postwar-postmodern.md#minimalism), [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Chinese window lattice](world-traditions.md#chinese-paper-architecture-lattice)  
**Influenced:** [Aurora Gradient](digital-ui.md#aurora-gradient), [Glitch Art](digital-ui.md#glitch-art), [Low Poly](digital-ui.md#low-poly)  
**Related:** [Op Art](postwar-postmodern.md#op-art), [ASCII Art](digital-ui.md#ascii-art), [Glitch Art](digital-ui.md#glitch-art)  
**Contrasts with:** [Arts and Crafts](modern-movements.md#arts-and-crafts), [Art Brut](modern-movements.md#art-brut), [Watercolour](techniques-type.md#watercolor)  
**Blends well with:** [Swiss Web Design](digital-ui.md#swiss-web), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Op Art](postwar-postmodern.md#op-art)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Swiss Web Design](digital-ui.md#swiss-web) | rule-driven imagery | strict grid, neo-grotesque type and red accent | lay out the page on a Swiss grid and drop generated graphics into grid fields; type stays still while the art varies | 40/60 with Swiss as anchor |
| [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal) | live generated visuals | code-first dark UI | render generative canvases on a terminal-dark page with the code or seed beside them | 60/40 with generative as anchor |
| [Op Art](postwar-postmodern.md#op-art) | algorithmic repetition | perceptual effects from line and contrast | drive op-art stripe and moiré patterns with code parameters; keep black and white | 50/50 |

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

**Influenced by:** [Dada](modern-movements.md#dada), [Punk DIY](postwar-postmodern.md#punk-diy), [Generative Art](digital-ui.md#generative-art), [Vaporwave](digital-ui.md#vaporwave)  
**Influenced:** [Cybercore](digital-ui.md#cybercore)  
**Related:** [Vaporwave](digital-ui.md#vaporwave), [Cyberpunk](digital-ui.md#cyberpunk), [ASCII Art](digital-ui.md#ascii-art), [Web 1.0](digital-ui.md#web-1-0)  
**Contrasts with:** [Swiss Web Design](digital-ui.md#swiss-web), [Material Design](digital-ui.md#material-design), [Ethereal](digital-ui.md#ethereal)  
**Blends well with:** [Cyberpunk](digital-ui.md#cyberpunk), [Vaporwave](digital-ui.md#vaporwave), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Synthwave](digital-ui.md#synthwave)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Cyberpunk](digital-ui.md#cyberpunk) | corruption | neon dystopian scene | glitch only screens and HUDs | 25/75 with cyberpunk as anchor |
| [Vaporwave](digital-ui.md#vaporwave) | data corruption | nostalgic collage | corrupt the collage while keeping the hero readable | 35/65 with vaporwave as anchor |
| [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal) | glitch effects | terminal interface | glitch transitions and error states only | 20/80 with terminal as anchor |
| [Synthwave](digital-ui.md#synthwave) | VHS tracking errors | neon sunset | glitch the edges, keep the sun clean | 25/75 with synthwave as anchor |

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

**Influenced by:** [Letterpress](techniques-type.md#letterpress), [Web 1.0](digital-ui.md#web-1-0)  
**Influenced:** [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Pixel Art](digital-ui.md#pixel-art)  
**Related:** [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Pixel Art](digital-ui.md#pixel-art), [Glitch Art](digital-ui.md#glitch-art)  
**Contrasts with:** [Glassmorphism](digital-ui.md#glassmorphism), [Claymorphism](digital-ui.md#claymorphism), [Ethereal](digital-ui.md#ethereal)  
**Blends well with:** [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Brutalist Web Design](digital-ui.md#brutalist-web), [Glitch Art](digital-ui.md#glitch-art)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal) | text-made images | terminal UI and palette | use ASCII art for logos and illustrations inside a terminal-styled interface | 40/60 with terminal as anchor |
| [Brutalist Web Design](digital-ui.md#brutalist-web) | character-built imagery | raw HTML structure | replace images with ASCII on a raw page | 40/60 with brutalist as anchor |
| [Glitch Art](digital-ui.md#glitch-art) | character grid | corruption and displacement | shift rows, swap characters and split colours to corrupt ASCII images | 60/40 with ASCII as anchor |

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

**Influenced by:** [ASCII Art](digital-ui.md#ascii-art), [Web 1.0](digital-ui.md#web-1-0), [Cyberpunk](digital-ui.md#cyberpunk)  
**Related:** [ASCII Art](digital-ui.md#ascii-art), [Brutalist Web Design](digital-ui.md#brutalist-web), [Cyberpunk](digital-ui.md#cyberpunk)  
**Contrasts with:** [Claymorphism](digital-ui.md#claymorphism), [Corporate Memphis](digital-ui.md#corporate-memphis), [Ethereal](digital-ui.md#ethereal), [Frutiger Aero](digital-ui.md#frutiger-aero)  
**Blends well with:** [ASCII Art](digital-ui.md#ascii-art), [Bento Grid](digital-ui.md#bento-grid), [Swiss Web Design](digital-ui.md#swiss-web), [Glitch Art](digital-ui.md#glitch-art)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [ASCII Art](digital-ui.md#ascii-art) | terminal UI | text-made imagery | ASCII logos and diagrams inside terminal UI | 60/40 with terminal as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | dark monospace surface | modular tiles | terminal panels arranged as bento tiles | 40/60 with bento as anchor |
| [Swiss Web Design](digital-ui.md#swiss-web) | monospace and dark palette | strict grid and typographic hierarchy | Swiss grid inverted to dark with a grotesque for headings and mono for data | 50/50 |
| [Glitch Art](digital-ui.md#glitch-art) | terminal base | corruption effects | glitch on errors and transitions | 80/20 with terminal as anchor |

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

**Influenced by:** [Space Age](postwar-postmodern.md#space-age), [Atomic Age](postwar-postmodern.md#atomic-age), [Streamline Moderne](modern-movements.md#streamline-moderne), [Art Deco](modern-movements.md#art-deco), [Futurism](modern-movements.md#futurism)  
**Influenced:** [Synthwave](digital-ui.md#synthwave), [Dieselpunk](lifestyle-aesthetics.md#dieselpunk), [Steampunk](lifestyle-aesthetics.md#steampunk)  
**Related:** [Space Age](postwar-postmodern.md#space-age), [Atomic Age](postwar-postmodern.md#atomic-age), [Dieselpunk](lifestyle-aesthetics.md#dieselpunk), [Outrun](digital-ui.md#outrun)  
**Contrasts with:** [Solarpunk](digital-ui.md#solarpunk), [Brutalist Web Design](digital-ui.md#brutalist-web), [Flat Design](digital-ui.md#flat-design)  
**Blends well with:** [Halftone](techniques-type.md#halftone), [Mid-Century Modern](postwar-postmodern.md#mid-century-modern), [Synthwave](digital-ui.md#synthwave)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Halftone](techniques-type.md#halftone) | subjects and optimistic palette | printed dot texture | render shading with halftone dots for a period print look | 70/30 with retro-futurism as anchor |
| [Mid-Century Modern](postwar-postmodern.md#mid-century-modern) | space-age imagery | mid-century furniture, organic forms and domestic setting | set futurist gadgets inside mid-century interiors | 50/50 |
| [Synthwave](digital-ui.md#synthwave) | 1950s-70s futures | 1980s neon and grids | put Googie vehicles on a synthwave grid under a neon sun | 50/50 |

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

**Influenced by:** [ASCII Art](digital-ui.md#ascii-art), [Swiss Style / International Typographic Style](modern-movements.md#swiss-international)  
**Influenced:** [Low Poly](digital-ui.md#low-poly), [Vaporwave](digital-ui.md#vaporwave)  
**Related:** [ASCII Art](digital-ui.md#ascii-art), [Low Poly](digital-ui.md#low-poly), [Isometric Illustration](techniques-type.md#isometric)  
**Contrasts with:** [Watercolour](techniques-type.md#watercolor), [Glassmorphism](digital-ui.md#glassmorphism), [Ethereal](digital-ui.md#ethereal), [Shodo (Japanese calligraphy)](techniques-type.md#shodo), [Ebru (Turkish marbling)](world-traditions.md#ebru)  
**Blends well with:** [Synthwave](digital-ui.md#synthwave), [Neo-Brutalism](digital-ui.md#neo-brutalism), [Isometric Illustration](techniques-type.md#isometric), [Cybercore](digital-ui.md#cybercore)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Synthwave](digital-ui.md#synthwave) | pixel rendering | neon sunset and grid | render synthwave scenes in pixels with a limited neon palette | 50/50 |
| [Neo-Brutalism](digital-ui.md#neo-brutalism) | sprites and bitmap type | thick outlines and loud UI | use pixel accents in neo-brutalist cards | 30/70 with neo-brutalism as anchor |
| [Isometric Illustration](techniques-type.md#isometric) | pixel technique | isometric projection | draw on a 2:1 pixel isometric grid (two across, one up) | 50/50 |
| [Cybercore](digital-ui.md#cybercore) | sprite rendering | acid palette and data collage | pixel icons in acid green over data layers | 40/60 with cybercore as anchor |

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

**Influenced by:** [Expressionism](modern-movements.md#expressionism), [Futurism](modern-movements.md#futurism), [Punk DIY](postwar-postmodern.md#punk-diy), [Anime and Manga Style](techniques-type.md#anime-manga)  
**Influenced:** [Cybercore](digital-ui.md#cybercore), [Synthwave](digital-ui.md#synthwave), [Glitch Art](digital-ui.md#glitch-art), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal)  
**Related:** [Dieselpunk](lifestyle-aesthetics.md#dieselpunk), [Steampunk](lifestyle-aesthetics.md#steampunk), [Retro-Futurism](digital-ui.md#retro-futurism), [Synthwave](digital-ui.md#synthwave)  
**Contrasts with:** [Solarpunk](digital-ui.md#solarpunk), [Cottagecore](lifestyle-aesthetics.md#cottagecore), [Frutiger Aero](digital-ui.md#frutiger-aero)  
**Blends well with:** [Glitch Art](digital-ui.md#glitch-art), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Anime and Manga Style](techniques-type.md#anime-manga), [Synthwave](digital-ui.md#synthwave)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glitch Art](digital-ui.md#glitch-art) | dystopian setting and neon palette | signal corruption | glitch screens and HUDs only, so corruption reads as diegetic | 75/25 with cyberpunk as anchor |
| [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal) | neon accents and setting | monospace terminal interfaces | use terminal UI for in-world screens and the product interface; neon only for highlights | 50/50 |
| [Anime and Manga Style](techniques-type.md#anime-manga) | urban dystopia | cel-shaded figures, speed lines, screentone | draw characters in anime style against painted neon backgrounds, as in Akira and Ghost in the Shell | 50/50 |
| [Synthwave](digital-ui.md#synthwave) | grit, density and rain | sunset gradients and grids | let synthwave's sunset glow appear behind the skyline; keep the streets cyberpunk | 60/40 with cyberpunk as anchor |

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

**Influenced by:** [Surrealism](modern-movements.md#surrealism), [Impressionism](modern-movements.md#impressionism), [Art Nouveau](modern-movements.md#art-nouveau)  
**Related:** [Aurora Gradient](digital-ui.md#aurora-gradient), [Glassmorphism](digital-ui.md#glassmorphism), [Neo-Frutiger Aero](digital-ui.md#neo-frutiger-aero)  
**Contrasts with:** [Neo-Brutalism](digital-ui.md#neo-brutalism), [Cyberpunk](digital-ui.md#cyberpunk), [Brutalist Web Design](digital-ui.md#brutalist-web), [Chinese seal carving](world-traditions.md#chinese-seal-carving)  
**Blends well with:** [Aurora Gradient](digital-ui.md#aurora-gradient), [Glassmorphism](digital-ui.md#glassmorphism), [Watercolour](techniques-type.md#watercolor), [Editorial Minimal](postwar-postmodern.md#editorial-minimal)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Aurora Gradient](digital-ui.md#aurora-gradient) | pale palette and quiet | luminous colour field | desaturate aurora to pearl tones | 50/50 |
| [Glassmorphism](digital-ui.md#glassmorphism) | pale dreamy tone | translucent panels | low-contrast glass over pearl gradients | 40/60 with glass as anchor |
| [Watercolour](techniques-type.md#watercolor) | palette and atmosphere | transparent washes | soft watercolour washes in pearl and lavender | 50/50 |
| [Editorial Minimal](postwar-postmodern.md#editorial-minimal) | dreamlike imagery | strict grid and serif-sans pairing | editorial grid with ethereal photographs | 40/60 with editorial as anchor |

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

**Influenced by:** [Arts and Crafts](modern-movements.md#arts-and-crafts), [Victorian](historic.md#victorian)  
**Influenced:** [Neumorphism](digital-ui.md#neumorphism), [Claymorphism](digital-ui.md#claymorphism), [Frutiger Aero](digital-ui.md#frutiger-aero)  
**Related:** [Aqua](digital-ui.md#aqua), [Frutiger Aero](digital-ui.md#frutiger-aero)  
**Contrasts with:** [Flat Design](digital-ui.md#flat-design), [Minimalism](postwar-postmodern.md#minimalism), [Swiss Style / International Typographic Style](modern-movements.md#swiss-international)  
**Blends well with:** [Frutiger Aero](digital-ui.md#frutiger-aero), [Y2K Aesthetic](digital-ui.md#y2k)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Frutiger Aero](digital-ui.md#frutiger-aero) | convincing object metaphors, letterpress labels and hand-crafted material textures | glossy aqua glass, sky and water imagery, optimistic eco-tech palette | take the object structure and control affordances from skeuomorphism; replace leather and wood with Aero's glass, water droplets and sky gradients so the metaphor feels light rather than heavy | 60/40 with skeuomorphism as anchor |
| [Y2K Aesthetic](digital-ui.md#y2k) | physical control logic: knobs, toggles, bevelled panels | chrome, iridescent plastics, Bondi-blue translucency and techno type | build a device-like interface with skeuomorphic controls, then swap natural materials for Y2K chrome and translucent candy plastic; tension sits between earnest realism and playful futurism | 50/50, structure from skeuomorphism, surface from Y2K |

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

**Influenced by:** [Pixel Art](digital-ui.md#pixel-art), [New Wave Typography](postwar-postmodern.md#new-wave-typography), [Streamline Moderne](modern-movements.md#streamline-moderne)  
**Influenced:** [Synthwave](digital-ui.md#synthwave)  
**Related:** [Synthwave](digital-ui.md#synthwave), [Vaporwave](digital-ui.md#vaporwave), [Retro-Futurism](digital-ui.md#retro-futurism)  
**Contrasts with:** [Solarpunk](digital-ui.md#solarpunk), [Cottagecore](lifestyle-aesthetics.md#cottagecore), [Swiss Web Design](digital-ui.md#swiss-web)  
**Blends well with:** [Synthwave](digital-ui.md#synthwave), [Pixel Art](digital-ui.md#pixel-art), [Low Poly](digital-ui.md#low-poly)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Synthwave](digital-ui.md#synthwave) | car and road narrative | wider neon retro vocabulary | outrun's road under synthwave's sun | 50/50 |
| [Pixel Art](digital-ui.md#pixel-art) | composition | arcade sprite rendering | render as a 16-bit arcade frame | 50/50 |
| [Low Poly](digital-ui.md#low-poly) | palette and narrative | faceted 3D | low-poly car and mountains with neon edges | 60/40 with outrun as anchor |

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

**Influenced by:** [Punk DIY](postwar-postmodern.md#punk-diy), [Collage](techniques-type.md#collage), [Kitsch](postwar-postmodern.md#kitsch)  
**Influenced:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Vaporwave](digital-ui.md#vaporwave), [ASCII Art](digital-ui.md#ascii-art)  
**Related:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Y2K Aesthetic](digital-ui.md#y2k), [Pixel Art](digital-ui.md#pixel-art), [Scrapbook](lifestyle-aesthetics.md#scrapbook)  
**Contrasts with:** [Material Design](digital-ui.md#material-design), [Swiss Web Design](digital-ui.md#swiss-web), [Bento Grid](digital-ui.md#bento-grid)  
**Blends well with:** [Pixel Art](digital-ui.md#pixel-art), [Brutalist Web Design](digital-ui.md#brutalist-web), [Scrapbook](lifestyle-aesthetics.md#scrapbook), [Neo-Brutalism](digital-ui.md#neo-brutalism)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Pixel Art](digital-ui.md#pixel-art) | page structure and furniture | sprites and bitmap type | pixel GIFs and icons on a 1.0 page | 60/40 with web 1.0 as anchor |
| [Brutalist Web Design](digital-ui.md#brutalist-web) | nostalgic furniture | intentional rawness | raw HTML with a few 1.0 artefacts | 40/60 with brutalist as anchor |
| [Scrapbook](lifestyle-aesthetics.md#scrapbook) | personal homepage format | pasted ephemera and memory-keeping | personal pages with pasted photos, stickers and handwritten notes | 50/50 |
| [Neo-Brutalism](digital-ui.md#neo-brutalism) | nostalgic content | bold outlined modern frame | 1.0 artefacts inside neo-brutalist cards | 40/60 with neo-brutalism as anchor |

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

**Influenced by:** [Pixel Art](digital-ui.md#pixel-art), [Cubism](modern-movements.md#cubism), [Generative Art](digital-ui.md#generative-art)  
**Influenced:** [Vaporwave](digital-ui.md#vaporwave)  
**Related:** [Pixel Art](digital-ui.md#pixel-art), [Isometric Illustration](techniques-type.md#isometric), [Vaporwave](digital-ui.md#vaporwave)  
**Contrasts with:** [Claymorphism](digital-ui.md#claymorphism), [Watercolour](techniques-type.md#watercolor), [Skeuomorphism](digital-ui.md#skeuomorphism)  
**Blends well with:** [Isometric Illustration](techniques-type.md#isometric), [Synthwave](digital-ui.md#synthwave), [Vaporwave](digital-ui.md#vaporwave)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Isometric Illustration](techniques-type.md#isometric) | faceted modelling | isometric camera | render low-poly scenes with an isometric orthographic camera for diorama views | 50/50 |
| [Synthwave](digital-ui.md#synthwave) | faceted terrain | neon sunset palette | neon edges on low-poly mountains under a synthwave sun | 40/60 with synthwave as anchor |
| [Vaporwave](digital-ui.md#vaporwave) | faceted forms | pink-teal ironic nostalgia | low-poly busts and palms in vapor palette | 40/60 with vaporwave as anchor |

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

**Influenced by:** [Y2K Aesthetic](digital-ui.md#y2k), [Cyberpunk](digital-ui.md#cyberpunk), [Synthwave](digital-ui.md#synthwave)  
**Related:** [Y2K Aesthetic](digital-ui.md#y2k), [Cyberpunk](digital-ui.md#cyberpunk), [Glitch Art](digital-ui.md#glitch-art)  
**Contrasts with:** [Cottagecore](lifestyle-aesthetics.md#cottagecore), [Solarpunk](digital-ui.md#solarpunk), [Ethereal](digital-ui.md#ethereal)  
**Blends well with:** [Glitch Art](digital-ui.md#glitch-art), [Pixel Art](digital-ui.md#pixel-art), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glitch Art](digital-ui.md#glitch-art) | data-dense collage | signal corruption | glitch the collage edges and transitions | 70/30 with cybercore as anchor |
| [Pixel Art](digital-ui.md#pixel-art) | palette and mood | sprite-level rendering | draw icons and avatars as pixel sprites in acid green | 60/40 with cybercore as anchor |
| [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal) | chrome and collage energy | functional terminal UI | use the terminal as the readable base and cybercore collage in headers | 40/60 with terminal as anchor |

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

**Influenced by:** [Space Age](postwar-postmodern.md#space-age), [Atomic Age](postwar-postmodern.md#atomic-age), [Psychedelic](postwar-postmodern.md#psychedelic)  
**Influenced:** [Frutiger Aero](digital-ui.md#frutiger-aero), [Cybercore](digital-ui.md#cybercore), [Aqua](digital-ui.md#aqua)  
**Related:** [Aqua](digital-ui.md#aqua), [Cybercore](digital-ui.md#cybercore), [Frutiger Aero](digital-ui.md#frutiger-aero), [Vaporwave](digital-ui.md#vaporwave)  
**Contrasts with:** [Minimalism](postwar-postmodern.md#minimalism), [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Brutalist Web Design](digital-ui.md#brutalist-web), [Kintsugi](world-traditions.md#kintsugi), [Khmer Angkor relief and ornament](world-traditions.md#khmer-angkor)  
**Blends well with:** [Cybercore](digital-ui.md#cybercore), [Pixel Art](digital-ui.md#pixel-art), [Kawaii](lifestyle-aesthetics.md#kawaii)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Cybercore](digital-ui.md#cybercore) | chrome, candy plastics and optimistic future | acid green, data overlays, darker hacker mood | keep Y2K chrome objects; set them on black with cybercore's acid readouts and grids; tension sits between bubbly and edgy | 50/50 |
| [Pixel Art](digital-ui.md#pixel-art) | glossy 3D surfaces | low-res sprites and bitmap fonts | pair chrome hero objects with pixel icons and type, as early-2000s sites did | 70/30 with Y2K as anchor |
| [Kawaii](lifestyle-aesthetics.md#kawaii) | chrome, holographic sheen and tech motifs | cute characters and soft pastel feeling | put kawaii characters in Y2K translucent pinks and holographic stickers; keep chrome for frames and logos | 55/45 with Y2K as anchor |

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

**Influenced by:** [Y2K Aesthetic](digital-ui.md#y2k), [Skeuomorphism](digital-ui.md#skeuomorphism)  
**Influenced:** [Frutiger Aero](digital-ui.md#frutiger-aero), [Glassmorphism](digital-ui.md#glassmorphism), [Liquid Glass](digital-ui.md#liquid-glass)  
**Related:** [Frutiger Aero](digital-ui.md#frutiger-aero), [Skeuomorphism](digital-ui.md#skeuomorphism), [Y2K Aesthetic](digital-ui.md#y2k)  
**Contrasts with:** [Flat Design](digital-ui.md#flat-design), [Metro (Microsoft Design Language)](digital-ui.md#metro-design)  
**Blends well with:** [Y2K Aesthetic](digital-ui.md#y2k), [Frutiger Aero](digital-ui.md#frutiger-aero)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Y2K Aesthetic](digital-ui.md#y2k) | gel buttons and pinstripes | chrome, candy plastics and techno type | Aqua controls on Y2K translucent plastic panels | 50/50 |
| [Frutiger Aero](digital-ui.md#frutiger-aero) | Mac gel interface | nature imagery and Windows-side gloss | Aqua controls over Aero sky and water backdrops | 50/50 |

Sources: [Apple Unveils Mac OS X (Apple press release, 5 Jan 2000)](https://www.apple.com/newsroom/2000/01/05Apple-Unveils-Mac-OS-X/) · [Aqua (user interface) (Wikipedia)](https://en.wikipedia.org/wiki/Aqua_(user_interface)) · [A quick dip into Aqua (TidBITS, 2000)](https://tidbits.com/2000/01/17/a-quick-dip-into-aqua-the-mac-os-x-interface/)

<a id="swiss-web"></a>
### Swiss Web Design

`swiss-web` · ui-style · 2000 – now (applies the International Typographic Style (1950s Switzerland) to screens; explicit in Microsoft Metro (2010) and much 2010s portfolio and editorial web design; a practice label, not a movement) · also Swiss-style web, International Typographic Style for screens, grid-based web minimalism

A web practice that carries Swiss International Style onto screens: strict modular grids, asymmetric layouts, flush-left sans type, large scale contrast and objective imagery. It values clarity and order, and maps naturally to CSS grid systems.

**Places:** Basel and Zurich (source style); global web  
**People:** Josef Müller-Brockmann (source); Ernst Keller (source)  
**Institutions:** Basel School of Design; Kunstgewerbeschule Zürich; Microsoft (Metro)  
**Works to study:** Müller-Brockmann, Grid Systems in Graphic Design (source); Microsoft Metro / Windows Phone 7; museum and architecture studio websites

**Principles:** The grid is the foundation; Asymmetry with strict alignment; Flush-left, ragged-right sans serif text; Hierarchy by scale and weight, not decoration; Objective photography over illustration.

**Signature moves:** strict modular grid applied to responsive web layouts; flush-left ragged-right neo-grotesque type in one family; black, white and one signal red; asymmetric layouts with large type and generous whitespace.

**How to make it**

1. Set a 12-column grid with fixed gutters and a baseline rhythm (for example 8px).
2. Pick one neo-grotesque family and two or three weights.
3. Build a type scale with large size jumps and set everything flush left.
4. Place elements asymmetrically on the grid; let whitespace carry structure.
5. Use photography in black and white or full-bleed blocks.
6. Add one accent colour (signal red) for emphasis only.
7. Check the grid holds at every breakpoint.

**It never:** centred symmetrical layouts; decorative or script typefaces; gradients and textures; more than one accent colour.

**Starting colours:** `#ffffff` ground (white) · `#000000` ink (black) · `#e30613` accent (signal red) · `#e5e5e5` secondary (light grey)  
**Typefaces:** Neue Haas Grotesk for display (free: Hanken Grotesk), the original Helvetica design; Akzidenz-Grotesk for body (free: Schibsted Grotesk), Swiss style's pre-Helvetica grotesque; Univers for body (free: Hanken Grotesk), Frutiger's systematic family  
**Proportions and system:** 12-column grid, 8px baseline; type scale with jumps of 1.5-2x; flush-left, ragged-right; margins at least one column

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| white, black, one signal red or primary accent | Helvetica / Neue Haas Grotesk, Akzidenz-Grotesk, Univers, modern neo-grotesques | 12-column grids, big numerals and headlines, generous margins, asymmetric blocks | flat, photography | rules and hairlines, oversized type, numbered sections | minimal; precise slides and fades aligned to grid |

**Axes:** ornament 1 · geometry 9 · temperature 3 · time 6 · hand 1 · volume 4 · density 4  
**Mood:** rational, clear, confident, cool  
**Best for:** portfolios; museums and cultural institutions; architecture studios; editorial and documentation sites  
**Avoid for:** brands needing warmth or playfulness; children's products; contexts needing rich illustration  
**Prompt terms:** Swiss style website, International Typographic Style web, Helvetica grid layout, asymmetric modular grid, flush left typography, red black white minimal poster web  
**Clichés to avoid:** giant Helvetica name with red dot; black-and-white grid with one red rule; fake 'Swiss' poster with random numbers  
**Accessibility:** Generally strong: clear hierarchy and contrast; watch thin weights, very small captions and ragged-right line lengths on mobile.  

**Influenced by:** [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Bauhaus](modern-movements.md#bauhaus), [De Stijl](modern-movements.md#de-stijl), [Constructivism](modern-movements.md#constructivism)  
**Influenced:** [Metro (Microsoft Design Language)](digital-ui.md#metro-design), [Flat Design](digital-ui.md#flat-design)  
**Related:** [Metro (Microsoft Design Language)](digital-ui.md#metro-design), [Editorial Minimal](postwar-postmodern.md#editorial-minimal), [Minimalism](postwar-postmodern.md#minimalism)  
**Contrasts with:** [Web 1.0](digital-ui.md#web-1-0), [Vaporwave](digital-ui.md#vaporwave), [Claymorphism](digital-ui.md#claymorphism), [Corporate Memphis](digital-ui.md#corporate-memphis)  
**Blends well with:** [Bento Grid](digital-ui.md#bento-grid), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Generative Art](digital-ui.md#generative-art), [Editorial Minimal](postwar-postmodern.md#editorial-minimal)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Bento Grid](digital-ui.md#bento-grid) | typographic discipline | mixed tile spans | bento tiles on a Swiss grid with neo-grotesque type | 50/50 |
| [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal) | grid and hierarchy | dark palette and monospace | inverted Swiss grid, mono for data | 50/50 |
| [Generative Art](digital-ui.md#generative-art) | grid and type | rule-driven imagery | generated graphics in grid fields | 60/40 with Swiss as anchor |
| [Editorial Minimal](postwar-postmodern.md#editorial-minimal) | strict grid and grotesque | serif-sans pairing and quiet photography | Swiss grid with an editorial serif for headings | 50/50 |

Sources: [International Typographic Style (Wikipedia)](https://en.wikipedia.org/wiki/International_Typographic_Style) · [Metro (design language) (Wikipedia; Swiss and transit-signage inspiration)](https://en.wikipedia.org/wiki/Metro_(design_language))

<a id="frutiger-aero"></a>
### Frutiger Aero

`frutiger-aero` · aesthetic · 2004 – 2013 (retrospective label coined at CARI (credited to Sofi Xian/Sofi Lee and Froyo Tam); peak c. 2005-2013; Gen Z revival from c. 2022) · also Aero aesthetic, Web 2.0 gloss

A retrospective internet label for mid-2000s corporate tech optimism: glossy glass, water droplets, green fields, blue skies, bubbles and humanist sans type. It paired skeuomorphic shine with eco imagery, picturing technology and nature in harmony; the name joins Vista's Aero and the Frutiger typeface.

**Places:** Redmond, USA; Cupertino, USA; global corporate tech  
**People:** Sofi Xian (term); Froyo Tam (term)  
**Institutions:** Consumer Aesthetics Research Institute; Microsoft; Apple  
**Works to study:** Windows Vista Aero (2007) and Windows 7; Windows XP 'Bliss' wallpaper era; Wii and Nintendo DSi menus; Mac OS X Aqua

**Principles:** Technology shown in harmony with nature; Glossy, glassy, wet surfaces; Bright sky blues and fresh greens; Clean humanist sans for friendliness; Optimism and clarity.

**Signature moves:** glossy aqua glass with bright highlights and reflections; sky, water, bubbles and green grass as backdrops; humanist sans such as Frutiger or Segoe UI; optimistic eco-tech mood with fish, butterflies and lens flares.

**How to make it**

1. Collect stock-like imagery of blue sky, clear water, bubbles and lush grass.
2. Set the palette: sky blue, aqua, leaf green, white, with lime accents.
3. Build glossy controls with a strong top highlight band and a soft reflective underside.
4. Layer translucent glass panels over the nature backdrop, with subtle reflections.
5. Set type in a humanist sans, medium weights, generous size.
6. Add bubbles, light rays and lens flares around focal points.
7. Check text contrast on glossy areas; put body text on a near-white panel.

**It never:** dark dystopian moods; flat matte surfaces; grunge or distressed textures; monochrome palettes.

**Starting colours:** `#f2fbff` ground (cloud white) · `#0b3a5c` ink (deep water blue) · `#3fb6f0` accent (sky blue) · `#3fd1c9` secondary (aqua) · `#64c13a` secondary (leaf green) · `#c6f23a` signal (lime)  
**Typefaces:** Frutiger for display (free: Source Sans 3), the humanist sans the style is named after; Segoe UI for body (free: Noto Sans), Windows Vista and 7 system face; Selawik, Microsoft’s open-source Segoe UI fallback, is closer but is not on Google Fonts; Myriad for body (free: PT Sans), humanist sans of the Mac and print side of the era  
**Proportions and system:** highlight band covers the top 40-50% of glossy buttons; corner radius 6-12px on panels, pill buttons; horizon line often at the lower third of the backdrop; translucency 60-80% on panels

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| sky blue, aqua, leaf green, white, lime | Frutiger, Segoe UI, Myriad, Lucida Grande | glossy orbs and pills over landscapes, reflective floors, centred hero objects | glass, water, glossy plastic, lens bokeh | water droplets, bubbles, aurora, grass macro, fish, clouds, light streaks | gentle shimmer, glass reflections, floating bubbles, smooth zooms |

**Axes:** ornament 6 · geometry 5 · temperature 4 · time 8 · hand 1 · volume 6 · density 5  
**Mood:** optimistic, fresh, clean, utopian, nostalgic  
**Best for:** nostalgia campaigns; eco-tech and water brands; music videos and album art; wellness tech marketing  
**Avoid for:** contemporary enterprise UI; brands wanting to look current without irony; serious data contexts  
**Prompt terms:** Frutiger Aero, Windows Vista aesthetic, glossy aqua orbs, water droplets and bubbles, green grass blue sky tech, humanist sans 2000s, glass reflection 2000s UI  
**Clichés to avoid:** Vista Aero window over grassy hill; goldfish in glossy bubble; aurora wallpaper with glass orb  
**Accessibility:** Gloss and light-on-light gradients reduce text contrast; heavy reflections add noise behind type.  

**Influenced by:** [Y2K Aesthetic](digital-ui.md#y2k), [Skeuomorphism](digital-ui.md#skeuomorphism), [Aqua](digital-ui.md#aqua)  
**Influenced:** [Neo-Frutiger Aero](digital-ui.md#neo-frutiger-aero), [Glassmorphism](digital-ui.md#glassmorphism), [Solarpunk](digital-ui.md#solarpunk)  
**Related:** [Aqua](digital-ui.md#aqua), [Skeuomorphism](digital-ui.md#skeuomorphism), [Y2K Aesthetic](digital-ui.md#y2k), [Metro (Microsoft Design Language)](digital-ui.md#metro-design)  
**Contrasts with:** [Flat Design](digital-ui.md#flat-design), [Brutalist Web Design](digital-ui.md#brutalist-web), [Cyberpunk](digital-ui.md#cyberpunk)  
**Blends well with:** [Glassmorphism](digital-ui.md#glassmorphism), [Aurora Gradient](digital-ui.md#aurora-gradient), [Solarpunk](digital-ui.md#solarpunk)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glassmorphism](digital-ui.md#glassmorphism) | nature imagery and glossy optimism | modern frosted blur panels | use Aero's sky and water backdrop with modern blurred glass cards; keep Aero gloss on small controls only | 50/50 |
| [Aurora Gradient](digital-ui.md#aurora-gradient) | glossy objects and eco motifs | soft luminous gradient fields | replace photo skies with aqua-to-green aurora gradients; keep bubbles and gloss | 60/40 with Aero as anchor |
| [Solarpunk](digital-ui.md#solarpunk) | glossy tech optimism and aqua palette | ecological futurism, craft and greenery | pair Aero's clean glass interfaces with solarpunk's greenery and warm gold; tension sits between corporate gloss and handmade community | 50/50 |

Sources: [Frutiger Aero (Consumer Aesthetics Research Institute)](https://cari.institute/aesthetics/frutiger-aero) · [What is the Frutiger Aero aesthetic? (Dazed)](https://dazeddigital.com/life-culture/article/58103/1/what-is-frutiger-aero-aesthetic-tiktok-msn-messenger-windows-vista-noughties) · [Why Gen Z is infatuated with Frutiger Aero (Creative Bloq)](https://creativebloq.com/news/frutiger-aero-aesthetic-resurgance)

<a id="synthwave"></a>
### Synthwave

`synthwave` · aesthetic · 2005 – now (electronic music genre from mid-2000s France; visual style broke through with Drive (2011)) · also retrowave, outrun (subgenre), futuresynth

A music genre and visual aesthetic rebuilding an idealised 1980s: neon sunsets, chrome type, wireframe grids, sports cars, night drives. Sincere rather than ironic, it romanticises film scores and arcade culture of that decade.

**Places:** France  
**People:** Kavinsky; David Grellier (College)  
**Institutions:** Valerie Collective; Rosso Corsa Records  
**Works to study:** Drive (2011) soundtrack incl. Kavinsky 'Nightcall'; Kavinsky, OutRun (2013); Far Cry 3: Blood Dragon (2013)

**Principles:** Idealised, sincere 1980s nostalgia; Neon against darkness; Perspective grid horizons; Chrome and gradient lettering; Cinematic night mood.

**Signature moves:** neon sunset sun striped by horizontal bars over a magenta-to-orange sky; cyan or magenta perspective grid running to the horizon; chrome script logo with extended italic sans; silhouetted mountains, sports cars and palm trees at night.

**How to make it**

1. Set a dark purple-to-black sky gradient with a large sun near the horizon, striped by 5-8 horizontal gaps.
2. Draw a perspective grid floor in cyan or magenta from a central vanishing point.
3. Add silhouetted mountains or a wireframe mountain range on the horizon line.
4. Place a hero object: a car, a figure or a logo.
5. Set the title in chrome script with an extended italic sans underneath; add neon glow.
6. Add a starfield and slight scanline or VHS grain.
7. Check glow does not bleed text into illegibility.

**It never:** daylight scenes; earth tones; flat corporate illustration; realistic grime.

**Starting colours:** `#0d0221` ground (night purple-black) · `#f8f8ff` ink (neon white) · `#ff2a6d` accent (hot magenta) · `#05d9e8` secondary (cyan grid) · `#ff8f3f` secondary (sunset orange) · `#d1d7e0` metal (chrome)  
**Typefaces:** chrome script lettering for lettering (free: Mr Dafoe), 1980s brush script used for chrome logos; Eurostile Extended for display (free: Michroma), wide techno sans beneath script logos; neon tube lettering for lettering (free: Monoton), outlined multi-line neon effect  
**Proportions and system:** horizon at 50-60% of height, sun centred on it; sun stripes thicken toward the bottom; grid lines converge on one central vanishing point; 16:9 widescreen framing

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| magenta, electric purple, hot pink, cyan, sunset orange, black | chrome script logos, extended italic sans, neon tube lettering | vanishing-point grid floor, striped setting sun, centred chrome logo | chrome, neon glow, scanlines, VHS grain | striped sun, palm silhouettes, sports cars, mountains in wireframe, laser grid | endless forward scroll over grid, pulsing neon, scanline flicker |

**Axes:** ornament 6 · geometry 7 · temperature 6 · time 7 · hand 1 · volume 8 · density 5  
**Mood:** nostalgic, cinematic, nocturnal, energetic  
**Best for:** music and game branding; posters and events; esports; retro product launches  
**Avoid for:** calm wellness or health; formal institutions; long reading surfaces  
**Prompt terms:** synthwave, retrowave sunset, neon grid horizon, chrome 80s logo, magenta cyan neon, outrun car night, VHS scanlines  
**Clichés to avoid:** striped sun over wireframe mountains; DeLorean on neon grid; chrome script 'RETRO' logo  
**Accessibility:** Neon on black reads well large but glow halos blur small text; pulsing and flicker need reduced-motion.  

**Influenced by:** [New Wave Typography](postwar-postmodern.md#new-wave-typography), [Space Age](postwar-postmodern.md#space-age), [Retro-Futurism](digital-ui.md#retro-futurism), [Outrun](digital-ui.md#outrun)  
**Influenced:** [Cybercore](digital-ui.md#cybercore)  
**Related:** [Outrun](digital-ui.md#outrun), [Vaporwave](digital-ui.md#vaporwave), [Cyberpunk](digital-ui.md#cyberpunk), [Retro-Futurism](digital-ui.md#retro-futurism)  
**Contrasts with:** [Solarpunk](digital-ui.md#solarpunk), [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Cottagecore](lifestyle-aesthetics.md#cottagecore)  
**Blends well with:** [Cyberpunk](digital-ui.md#cyberpunk), [Pixel Art](digital-ui.md#pixel-art), [Low Poly](digital-ui.md#low-poly), [Glitch Art](digital-ui.md#glitch-art)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Cyberpunk](digital-ui.md#cyberpunk) | neon sunset nostalgia | dystopian city, rain and signage | replace the open horizon with a rainy city skyline; keep sunset gradient and grid in reflections | 50/50 |
| [Pixel Art](digital-ui.md#pixel-art) | palette and composition | sprite rendering | render the sunset, grid and car as pixel art with a limited neon palette | 50/50 |
| [Low Poly](digital-ui.md#low-poly) | neon palette | faceted terrain | make mountains low-poly with neon edge lighting | 60/40 with synthwave as anchor |
| [Glitch Art](digital-ui.md#glitch-art) | clean neon composition | VHS and data corruption | add tracking errors and channel splits to edges, keep the sun clean | 75/25 with synthwave as anchor |

Sources: [Synthwave (Wikipedia)](https://en.wikipedia.org/wiki/Synthwave) · [The rise of synthwave: Rosso Corsa Records (Bandcamp Daily)](https://daily.bandcamp.com/features/rosso-corsa-interview) · [How synthwave music inspired games (PC Gamer)](https://pcgamer.com/how-synthwave-music-inspired-games-to-explore-a-past-that-never-existed)

<a id="solarpunk"></a>
### Solarpunk

`solarpunk` · movement · 2008 – now (term in a 2008 Republic of the Bees blog post; visual identity from Olivia Louise's 2014 Tumblr art; Adam Flynn's manifesto notes 2014; a grassroots literary/art movement still forming)

A hopeful speculative movement imagining societies that solved climate change through renewable tech, community and craft. Born online as a counter to dystopian cyberpunk, its visuals pair greenery-covered architecture with solar glass, art nouveau curves and handmade warmth.

**Places:** online (blogs, Tumblr); Tempe, USA  
**People:** Olivia Louise; Adam Flynn  
**Institutions:** Arizona State University Project Hieroglyph  
**Works to study:** 'From Steampunk to Solarpunk' (Republic of the Bees, 2008); Olivia Louise solarpunk concept art (Tumblr, 2014); Flynn, 'Solarpunk: Notes toward a manifesto' (2014)

**Principles:** Optimistic, achievable ecological futures; Technology in service of community and nature; Local craft and repair over consumption; Ornament and beauty in green infrastructure; Punk as resistance to fatalism.

**Signature moves:** lush greenery integrated with architecture and technology; solar panels, wind turbines and stained-glass-like art nouveau ornament; warm sunlit palette of leaf green, gold, terracotta and sky blue; community-scale scenes of people working together outdoors.

**How to make it**

1. Start with a warm daylight scene; set the sun low for golden light.
2. Combine organic architecture (curves, arches, terraces) with visible renewable technology.
3. Cover structures with plants, gardens and water.
4. Use art nouveau-inspired line and ornament in frames, signage and UI.
5. Include people engaged in shared activity.
6. Set type in an art nouveau-inspired display face with a warm humanist sans.
7. Finish with soft light, gentle saturation and hand-made texture.

**It never:** dystopian ruin; neon nightscapes; sterile white futurism; fossil-fuel imagery.

**Starting colours:** `#fbf6e9` ground (sunlit cream) · `#1f3b2d` ink (deep forest green) · `#5aa84a` accent (leaf green) · `#e8b23a` secondary (sunlit gold) · `#c8643b` secondary (terracotta) · `#7ec8e3` secondary (sky blue)  
**Typefaces:** Fraunces for display (free: Fraunces), soft warm serif with organic quirks; art nouveau poster lettering for lettering, hand-drawn whiplash letterforms in the Mucha tradition for titles; Nunito Sans for body (free: Nunito Sans), warm humanist sans for body  
**Proportions and system:** organic curves over strict grids; arches and circles; greenery covers at least a third of the scene; golden-hour light from low angle; ornamental frames on 5-10% of the edge

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| leaf green, sunlit gold, terracotta, sky blue, cream | art nouveau-inspired display faces, warm humanist sans | vertical gardens on towers, community scenes, lush wide vistas | stained-glass solar panels, wood, brass, living plants, watercolour | solar panels, wind turbines, rooftop gardens, airships, bees, trams | slow growth, swaying foliage, sunlight sweeps |

**Axes:** ornament 6 · geometry 3 · temperature 8 · time 9 · hand 7 · volume 4 · density 6  
**Mood:** hopeful, lush, communal, warm  
**Best for:** climate and energy communication; urban planning visions; sustainable brands; speculative fiction and games  
**Avoid for:** greenwashing high-emission products; audiences needing hard data over vision  
**Prompt terms:** solarpunk city, vertical gardens on skyscrapers, art nouveau solar panels, eco-futurist community, lush optimistic future, stained glass solar, Studio Ghibli green utopia  
**Clichés to avoid:** skyscrapers draped in vines with no people; generic leafy render for an oil company; copy-paste Ghibli town with turbines  
**Accessibility:** Detailed, lush scenes compete with overlay text; provide solid text panels.  
**Cultural note:** Draws on indigenous and non-Western ecological knowledge; credit and involve those communities rather than borrowing imagery.  

**Influenced by:** [Art Nouveau](modern-movements.md#art-nouveau), [Arts and Crafts](modern-movements.md#arts-and-crafts), [Frutiger Aero](digital-ui.md#frutiger-aero), [Steampunk](lifestyle-aesthetics.md#steampunk)  
**Related:** [Cottagecore](lifestyle-aesthetics.md#cottagecore), [Frutiger Aero](digital-ui.md#frutiger-aero), [Neo-Frutiger Aero](digital-ui.md#neo-frutiger-aero), [Steampunk](lifestyle-aesthetics.md#steampunk)  
**Contrasts with:** [Cyberpunk](digital-ui.md#cyberpunk), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Brutalism (architecture)](postwar-postmodern.md#brutalism-architecture)  
**Blends well with:** [Art Nouveau](modern-movements.md#art-nouveau), [Watercolour](techniques-type.md#watercolor), [Neo-Frutiger Aero](digital-ui.md#neo-frutiger-aero)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Art Nouveau](modern-movements.md#art-nouveau) | ecological futurism and technology | whiplash line, organic ornament and poster composition | frame solarpunk scenes in art nouveau borders and lettering | 60/40 with solarpunk as anchor |
| [Watercolour](techniques-type.md#watercolor) | subject and palette | transparent washes and paper light | paint scenes in watercolour with paper white as sunlight | 50/50 |
| [Neo-Frutiger Aero](digital-ui.md#neo-frutiger-aero) | community, greenery and craft | glossy aqua technology | use Neo-Aero glass for devices and interfaces within solarpunk settings | 65/35 with solarpunk as anchor |

Sources: [Solarpunk: Notes toward a manifesto (ASU Project Hieroglyph, 2014)](https://hieroglyph.asu.edu/2014/09/solarpunk-notes-toward-a-manifest) · [Solarpunk (Wikipedia)](https://en.wikipedia.com/wiki/Solarpunk) · [This sci-fi enthusiast wants to make solarpunk happen (Grist)](https://grist.org/business-technology/this-sci-fi-enthusiast-wants-to-make-solarpunk-happen)

<a id="bento-grid"></a>
### Bento Grid

`bento-grid` · ui-style · 2010 – now (layout convention; antecedents in Windows Phone 7 live tiles (2010); popularised c. 2022-2023 by Apple feature pages and keynote slides) · also bento box UI, bento layout

A layout convention, not an aesthetic: content split into rounded rectangular compartments of varied sizes on a strict grid, like a Japanese lunch box. It suits summarising many features at a glance and responds naturally to CSS Grid.

**Places:** Cupertino, USA; Redmond, USA  
**Institutions:** Apple; Microsoft  
**Works to study:** Windows Phone 7 live tiles (2010); Apple product-feature recap grids; bento.me link-in-bio pages

**Principles:** Modular cells of differing spans on one grid; One idea per tile; Consistent gutters and corner radii; Hierarchy through tile size; Reflow tiles for small screens.

**Signature moves:** a rectangular grid of rounded tiles in mixed spans, like compartments of a bento box; one idea per tile, each with a headline, figure or image; uniform gaps and radii across all tiles; large numbers or product shots as the hero of key tiles.

**How to make it**

1. Set a 4- or 6-column grid with a fixed gap (12-24px) and one corner radius (16-28px).
2. List the features or facts and rank them; assign the top items 2x2 or 2x1 spans, the rest 1x1.
3. Arrange spans so rows close cleanly with no ragged holes; test the reflow to two columns and one column.
4. Fill each tile with one element: a big statistic, a product render, a short claim or a small interactive demo.
5. Use one neutral ground for all tiles and at most one accent colour per tile.
6. Add subtle hover motion (scale 1.01-1.02, image parallax) and keep it consistent across tiles.
7. Check that reading order in the DOM follows importance, not visual position alone.

**It never:** irregular gaps or mixed corner radii; tiles crammed with multiple competing messages; free-floating elements outside the grid; long-form body text inside tiles.

**Starting colours:** `#0b0b0d` ground (near-black page) · `#f5f5f7` ink (off-white text) · `#1c1c1f` secondary (tile charcoal) · `#2997ff` accent (keynote blue) · `#bf5af2` secondary (accent purple)  
**Typefaces:** SF Pro Display for display (free: Geist), large tight numerals and headlines suit stat tiles; Neue Haas Grotesk for body (free: Hanken Grotesk), neutral grotesque keeps tiles calm  
**Proportions and system:** 4 or 6 columns, tiles in 1x1, 2x1, 1x2, 2x2 spans; single gap value 12-24px and single radius 16-28px; tile inner padding about 1.5x the gap; one hero tile at roughly 2x the area of standard tiles

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| neutral dark or light ground, one accent per tile, product photography | large neo-grotesque display numbers, short labels | asymmetric mosaic, hero tile spanning 2x2, stat tiles | flat or subtly glassy tiles | rounded rectangles, big stats, mini product renders | tiles fade or rise in staggered order; hover lift on individual cells |

**Axes:** ornament 2 · geometry 9 · temperature 5 · time 8 · hand 1 · volume 5 · density 6  
**Mood:** organised, modern, scannable, premium  
**Best for:** feature overviews; portfolio and link-in-bio pages; dashboards; product launch recaps  
**Avoid for:** linear narratives and long reading; step-by-step tasks; content without natural chunks  
**Prompt terms:** bento grid layout, bento box UI, modular rounded tiles, Apple feature grid, asymmetric card mosaic, dashboard tiles  
**Clichés to avoid:** Apple-keynote spec recap clone; every landing page section as bento; tiles stuffed with unrelated stats  
**Accessibility:** Visual order may not match DOM/reading order; ensure logical source order and that mobile reflow keeps meaning.  
**Cultural note:** Name borrows the Japanese bento box; harmless as a metaphor, avoid decorative Japanese clichés unless relevant.  

**Influenced by:** [Metro (Microsoft Design Language)](digital-ui.md#metro-design), [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Flat Design](digital-ui.md#flat-design)  
**Related:** [Metro (Microsoft Design Language)](digital-ui.md#metro-design), [Swiss Web Design](digital-ui.md#swiss-web), [Material Design](digital-ui.md#material-design)  
**Contrasts with:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Web 1.0](digital-ui.md#web-1-0), [Kitsch](postwar-postmodern.md#kitsch), [Wayang kulit](world-traditions.md#wayang-kulit)  
**Blends well with:** [Glassmorphism](digital-ui.md#glassmorphism), [Flat Design](digital-ui.md#flat-design), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Neo-Brutalism](digital-ui.md#neo-brutalism)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glassmorphism](digital-ui.md#glassmorphism) | modular layout and hierarchy by span | frosted translucent surfaces | render tiles as glass over one shared colourful backdrop; keep the gap generous so blur edges stay crisp | 50/50 |
| [Flat Design](digital-ui.md#flat-design) | tile structure and spans | solid fills and shadow-free simplicity | fill tiles with flat colour blocks and simple icons; no shadows, separation by gap and colour | 50/50 |
| [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal) | tile layout for dashboards and feature pages | near-black ground, monospace type, syntax-colour accents | use a dark ground with tiles as bordered panels; put code snippets, logs or CLI demos in tiles; monospace for labels, sans for headlines | 60/40 with bento as anchor |
| [Neo-Brutalism](digital-ui.md#neo-brutalism) | orderly grid of mixed tile spans | thick black outlines, hard offset shadows, loud flat colours | outline each tile with a 2-3px black border and a hard offset shadow; give tiles different bright fills; the grid keeps the loudness organised | 50/50 |

Sources: [Bento grids in web design (freeCodeCamp)](https://www.freecodecamp.org/news/bento-grids-in-web-design/) · [What is the Bento UI trend (Webdesigner Depot)](https://webdesignerdepot.com/what-is-the-bento-ui-trend-and-how-can-you-get-started)

<a id="flat-design"></a>
### Flat Design

`flat-design` · ui-style · 2010 – now (Microsoft Zune/Windows Phone 7 (2010) and iOS 7 (2013) made it mainstream; softened into 'flat 2.0' with subtle depth) · also flat UI

A UI convention that strips gradients, textures and shadows in favour of solid colour fields, clean sans serifs and simple icons. A reaction to skeuomorphic excess and a fit for many screen sizes, it often sacrificed clickability cues.

**Places:** Redmond, USA; Cupertino, USA  
**People:** Jony Ive  
**Institutions:** Microsoft; Apple  
**Works to study:** Windows Phone 7 (2010); Windows 8 (2012); iOS 7 (2013)

**Principles:** Remove simulated depth and texture; Let typography and colour carry hierarchy; Use simple geometric icons; Design for scalability across screens; Content over chrome.

**Signature moves:** solid colour fields with no gradients, bevels or drop shadows; simple pictographic icons built from basic geometric shapes; typography and colour, not texture, carry hierarchy; generous whitespace with clear rectangular content blocks.

**How to make it**

1. Set an 8px spacing grid and a 12-column layout; decide breakpoints before drawing.
2. Choose a palette of one neutral ground, one dark ink and three to five saturated accents; assign each accent a job.
3. Define a type scale (for example 14/16/20/28/40) in one sans family with two or three weights.
4. Draw icons on a 24px grid with consistent stroke or solid fills and rounded or square terminals, never both.
5. Lay out content in plain rectangles; separate with space and colour blocks instead of borders and shadows.
6. Mark interactive elements with colour and shape alone, and add a clear focus ring so affordance survives without depth.
7. Export as vectors (SVG) and CSS colour tokens; check contrast for every accent used as text.

**It never:** simulated materials or textures; gradients and glossy highlights; drop shadows used to signal clickability; ornamental flourishes.

**Starting colours:** `#ffffff` ground (white) · `#2c3e50` ink (midnight blue) · `#1abc9c` accent (turquoise) · `#e74c3c` signal (alizarin red) · `#9b59b6` secondary (amethyst) · `#f1c40f` secondary (sunflower yellow)  
**Typefaces:** Helvetica Neue for display (free: Arimo), iOS 7 used its light weights for the flat turn; Segoe UI for body (free: Noto Sans), Windows' flat Metro lineage; Selawik, Microsoft’s open-source Segoe UI fallback, is closer but is not on Google Fonts; Lato for body (free: Lato), a free humanist sans widely used in flat web kits  
**Proportions and system:** 8px base grid, 12-column layout; icon grid 24px with 2px stroke or solid fill; type scale ratio about 1.25; minimum 44px touch targets

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| saturated solid brights, white grounds, flat UI swatch sets (turquoise, emerald, amethyst) | geometric or neo-grotesque sans, thin weights (iOS 7 Helvetica Neue Light) | grid-based cards, generous whitespace, edge-to-edge colour blocks | none; solid fills | long-shadow icons, line icons, circular avatars | simple fades, slides and parallax; motion substitutes for depth |

**Axes:** ornament 1 · geometry 8 · temperature 5 · time 7 · hand 1 · volume 5 · density 3  
**Mood:** clean, efficient, modern, neutral  
**Best for:** responsive web and apps; icon systems; dashboards with strong signifiers; infographics  
**Avoid for:** interfaces for low-digital-literacy users without added cues; luxury or heritage brands needing richness  
**Prompt terms:** flat design UI, solid colour vector icons, no gradients no shadows, flat UI kit, long shadow icon, minimal flat illustration  
**Clichés to avoid:** long-shadow icons; ghost buttons with no affordance; flat UI colour palette turquoise and coral  
**Accessibility:** Weak or absent clickability signifiers slow users (NN/g eyetracking); thin type and pale colours often fail contrast.  

**Influenced by:** [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Minimalism](postwar-postmodern.md#minimalism), [Metro (Microsoft Design Language)](digital-ui.md#metro-design)  
**Influenced:** [Material Design](digital-ui.md#material-design), [Corporate Memphis](digital-ui.md#corporate-memphis), [Neo-Brutalism](digital-ui.md#neo-brutalism)  
**Related:** [Metro (Microsoft Design Language)](digital-ui.md#metro-design), [Flat Illustration](techniques-type.md#flat-illustration), [Swiss Web Design](digital-ui.md#swiss-web), [Kamon (Japanese family crests)](world-traditions.md#kamon)  
**Contrasts with:** [Skeuomorphism](digital-ui.md#skeuomorphism), [Neumorphism](digital-ui.md#neumorphism), [Frutiger Aero](digital-ui.md#frutiger-aero), [Kintsugi](world-traditions.md#kintsugi), [Lai Thai](world-traditions.md#lai-thai), [Wayang kulit](world-traditions.md#wayang-kulit), [Khmer Angkor relief and ornament](world-traditions.md#khmer-angkor), [Vietnamese lacquer painting](world-traditions.md#vietnamese-lacquer)  
**Blends well with:** [Isometric Illustration](techniques-type.md#isometric), [Flat Illustration](techniques-type.md#flat-illustration), [Bento Grid](digital-ui.md#bento-grid)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Isometric Illustration](techniques-type.md#isometric) | solid colour fills, simple shapes and a disciplined palette | 120-degree axonometric depth without vanishing points | draw scenes on an isometric grid, then fill each plane with flat colour, using three tints of one hue per object to imply light; no gradients or textures | 60/40 with flat as anchor |
| [Flat Illustration](techniques-type.md#flat-illustration) | the interface system: grid, type scale, colour tokens | vector scenes and characters in the same no-shading language | keep the UI strictly flat and let illustrations carry personality in empty states and onboarding; share the palette so both read as one system | 70/30 with flat UI as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | solid fills and shadow-free surfaces | modular tile layout of mixed sizes | use the bento grid for structure and fill each tile with a single flat colour or plain neutral; hierarchy from tile size and accent colour, not depth | 50/50 |

Sources: [Flat UI Elements Attract Less Attention and Cause Uncertainty (NN/g)](https://nngroup.com/articles/flat-ui-less-attention-cause-uncertainty) · [Flat-Design Best Practices (NN/g)](https://www.nngroup.com/articles/flat-design-best-practices/) · [The history of flat design (The Next Web)](https://thenextweb.com/news/history-flat-design-efficiency-minimalism-made-digital-world-flat)

<a id="metro-design"></a>
### Metro (Microsoft Design Language)

`metro-design` · ui-style · 2010 – 2017 (roots in Encarta 95, Media Center and Zune (2007); launched with Windows Phone 7 (2010); 'Metro' name dropped 2012; replaced gradually by Fluent from 2017) · also Metro UI, Modern UI, Microsoft Design Language (MDL)

Microsoft's design language that put large type, flat colour tiles and content before chrome, inspired by Swiss graphic design and transit signage. It was one of the first mainstream flat UIs and introduced live tiles, a precursor of bento layouts.

**Places:** Redmond, USA  
**People:** Steve Matteson (Segoe typeface)  
**Institutions:** Microsoft  
**Works to study:** Zune HD interface; Windows Phone 7 (2010); Windows 8 Start screen live tiles (2012); Xbox 360 dashboard

**Principles:** Typography is the interface; Content before chrome; Flat colour tiles as live information units; Motion gives feedback and continuity; Authentically digital, no faux materials.

**Signature moves:** typography-first layouts with large light lowercase headings; flat solid tiles (live tiles) in bold accent colours; content edge-to-edge with panoramic horizontal panels; no chrome: no bevels, gradients or decorative frames.

**How to make it**

1. Set a grid of square and wide tiles with tight uniform gutters.
2. Pick a black or white ground and one strong accent colour.
3. Set headings in Segoe UI Light lowercase at very large sizes, clipped off-screen to hint at more content.
4. Use flat white monoline icons inside solid tiles.
5. Arrange content in horizontally scrolling panoramas or pivots.
6. Animate with quick turnstile and slide transitions.
7. Check that light weights stay legible at actual sizes.

**It never:** skeuomorphic textures; gradients and gloss; rounded bubbly shapes; decorative ornaments.

**Starting colours:** `#000000` ground (black) · `#ffffff` ink (white) · `#0050ef` accent (cobalt) · `#d80073` secondary (magenta) · `#a4c400` secondary (lime) · `#fa6800` secondary (orange)  
**Typefaces:** Segoe UI for body (free: Noto Sans), the Metro system face; Selawik, Microsoft’s open-source Segoe UI fallback, is closer but is not on Google Fonts; Segoe WP for display (free: Noto Sans), Windows Phone variant, light weights for headings; Selawik, Microsoft’s open-source Segoe UI fallback, is closer but is not on Google Fonts  
**Proportions and system:** tiles in 1x1, 2x1 and 2x2 multiples; gutters about 6-12px; headings at 4-6x body size; left-aligned content on a consistent margin

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| solid accent colours (cobalt, magenta, lime, orange), black or white backgrounds | Segoe UI and Segoe WP, large light lowercase headings | panoramic horizontal scrolling, tile grids, headings cropped off-screen | flat solid fills | live tiles, monoline icons, pivot headers | turnstile and tile-flip animations, lateral panning |

**Axes:** ornament 1 · geometry 9 · temperature 4 · time 7 · hand 1 · volume 6 · density 4  
**Mood:** crisp, bold, typographic, orderly  
**Best for:** dashboards and kiosks; media centres and TV UIs; transit and wayfinding screens; typographic brand systems  
**Avoid for:** mouse-driven dense desktop tools (Windows 8 backlash); brands needing warmth or texture  
**Prompt terms:** Metro UI, Windows Phone live tiles, flat colour tile grid, Segoe UI large type, Windows 8 start screen, Zune interface  
**Clichés to avoid:** random rainbow tiles; all-caps everything; fake live tiles with no live data  
**Accessibility:** High contrast and big type help, but all-caps labels, cut-off headings and unlabelled icons hurt readability.  

**Influenced by:** [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Bauhaus](modern-movements.md#bauhaus), [Minimalism](postwar-postmodern.md#minimalism)  
**Influenced:** [Flat Design](digital-ui.md#flat-design), [Fluent Design System](digital-ui.md#fluent-design), [Bento Grid](digital-ui.md#bento-grid)  
**Related:** [Flat Design](digital-ui.md#flat-design), [Swiss Web Design](digital-ui.md#swiss-web), [Bento Grid](digital-ui.md#bento-grid)  
**Contrasts with:** [Skeuomorphism](digital-ui.md#skeuomorphism), [Aqua](digital-ui.md#aqua), [Frutiger Aero](digital-ui.md#frutiger-aero)  
**Blends well with:** [Swiss Web Design](digital-ui.md#swiss-web), [Flat Design](digital-ui.md#flat-design), [Bento Grid](digital-ui.md#bento-grid)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Swiss Web Design](digital-ui.md#swiss-web) | tile layout and accent colour | strict grid and neo-grotesque discipline | Swiss grid with Metro tiles and light type | 50/50 |
| [Flat Design](digital-ui.md#flat-design) | typographic hierarchy and tiles | general flat vocabulary | flat icons and fills in Metro tile layout | 60/40 with Metro as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | solid colour tiles and typography | mixed-span modular layout | bento spans with Metro flat fills and square corners | 50/50 |

Sources: [Metro (design language) (Wikipedia)](https://en.wikipedia.org/wiki/Metro_(design_language)) · [The history of flat design (The Next Web)](https://thenextweb.com/news/history-flat-design-efficiency-minimalism-made-digital-world-flat)

<a id="vaporwave"></a>
### Vaporwave

`vaporwave` · aesthetic · 2010 – now (microgenre of internet music and art c. 2010-2012 (Eccojams 2010, Floral Shoppe 2011); visual style persists as a meme aesthetic) · also aesthetic (ａｅｓｔｈｅｔｉｃ)

An internet music and art microgenre that slowed and looped 1980s-90s corporate muzak, paired with collages of Roman busts, early Windows, malls, palms and Japanese text. It treats consumer capitalism and obsolete tech with ironic, dreamy nostalgia.

**Places:** online (Bandcamp, Tumblr, YouTube)  
**People:** Daniel Lopatin (Chuck Person); James Ferraro; Ramona Andra Langley (Vektroid / Macintosh Plus)  
**Institutions:** Beer on the Rug (label)  
**Works to study:** Chuck Person's Eccojams Vol. 1 (2010); James Ferraro, Far Side Virtual (2011); Macintosh Plus, Floral Shoppe (2011)

**Principles:** Appropriate obsolete corporate and consumer imagery; Irony and melancholy together; Collage of mismatched eras; Low-fi digital artefacts as beauty.

**Signature moves:** classical marble busts and palm trees set against pink-teal sunset gradients; Windows 95-era UI windows, early 3D renders and wireframe grids as collage material; fullwidth Latin text paired with Japanese katakana; ironic consumerist nostalgia: mall, shopping channel and soft-drink imagery.

**How to make it**

1. Gather found material: public-domain classical sculpture photos, 1980s-90s stock, early 3D primitives, old OS screenshots.
2. Set a pink, teal and lavender palette with a sunset gradient behind everything.
3. Compose as a loose collage on a square or 4:3 canvas; centre one hero object (a bust, a dolphin, a checkerboard floor).
4. Add a receding perspective grid floor in cyan or magenta.
5. Overlay retro OS windows, dialog boxes and cursor icons as framing devices.
6. Set text in fullwidth Latin with katakana subtitles; Arial italic or a Windows system font for captions.
7. Finish with VHS noise, slight chromatic aberration and soft glow.

**It never:** clean corporate polish; earnest modern product photography; dark gritty dystopia; contemporary flat icon sets.

**Starting colours:** `#1a0f2e` ground (late-night purple) · `#ffffff` ink (white text) · `#ff71ce` accent (vapor pink) · `#01cdfe` secondary (vapor cyan) · `#05ffa1` secondary (seafoam) · `#b967ff` secondary (lavender)  
**Typefaces:** MS Sans Serif for body (free: Pixelify Sans), Windows 95 system bitmap feel for dialog windows; Arial Italic for display (free: Arimo), cheap default italic used ironically; MS Gothic for lettering (free: Noto Sans JP), Japanese text and fullwidth forms  
**Proportions and system:** square or 4:3 canvas, centred hero object; grid floor vanishing point near horizontal centre, horizon at 40-55%; fullwidth characters double the width of normal Latin; sunset gradient in 3-4 bands

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| pink and teal, lavender, sunset gradients, cyan grid | fullwidth Latin text, Japanese katakana, Windows 95 system fonts, Arial italics | collage on grid floors, floating busts, fake OS windows | VHS noise, low-poly 3D, JPEG artefacts, marble | Helios bust, palm trees, dolphins, Windows 95 dialogs, Arizona iced tea, mall fountains | slow, looping, VHS tracking glitches, chopped and screwed |

**Axes:** ornament 6 · geometry 5 · temperature 5 · time 6 · hand 3 · volume 6 · density 7  
**Mood:** nostalgic, ironic, dreamy, melancholic, surreal  
**Best for:** album art; meme and social content; streetwear; retro-tech event branding  
**Avoid for:** serious institutional comms; accessibility-critical UI; audiences who will read the irony as mockery  
**Prompt terms:** vaporwave aesthetic, Greek bust pink teal, Windows 95 window collage, palm trees grid sunset, VHS glitch, fullwidth text, mall soft  
**Clichés to avoid:** Helios bust with sunglasses; pink-teal grid with palm tree; random katakana for decoration  
**Accessibility:** Pink-on-teal pairs often fail contrast; VHS noise and flicker can trigger discomfort, provide reduced-motion.  
**Cultural note:** Uses Japanese script as decoration; avoid meaningless or incorrect text. Note far-right appropriation ('fashwave') and keep clear of it.  

**Influenced by:** [Postmodernism](postwar-postmodern.md#postmodernism), [Memphis](postwar-postmodern.md#memphis), [Web 1.0](digital-ui.md#web-1-0), [Y2K Aesthetic](digital-ui.md#y2k)  
**Influenced:** [Synthwave](digital-ui.md#synthwave), [Glitch Art](digital-ui.md#glitch-art)  
**Related:** [Synthwave](digital-ui.md#synthwave), [Outrun](digital-ui.md#outrun), [Glitch Art](digital-ui.md#glitch-art), [Low Poly](digital-ui.md#low-poly)  
**Contrasts with:** [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Material Design](digital-ui.md#material-design), [Solarpunk](digital-ui.md#solarpunk)  
**Blends well with:** [Glitch Art](digital-ui.md#glitch-art), [Low Poly](digital-ui.md#low-poly), [Pixel Art](digital-ui.md#pixel-art), [Collage](techniques-type.md#collage)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glitch Art](digital-ui.md#glitch-art) | collage imagery, nostalgic palette | data corruption, channel splits, pixel sorting | build the vaporwave collage first, then corrupt it with RGB splits and datamoshed bands; keep the bust or hero readable | 65/35 with vaporwave as anchor |
| [Low Poly](digital-ui.md#low-poly) | sunset palette and ironic retro mood | faceted 3D forms | render palm trees, dolphins or mountains as low-poly meshes in vapor pinks and teals | 60/40 with vaporwave as anchor |
| [Pixel Art](digital-ui.md#pixel-art) | palette and collage mood | bitmap sprites and type | add pixel cursors, icons and bitmap labels to the collage | 70/30 with vaporwave as anchor |
| [Collage](techniques-type.md#collage) | subject matter and palette | cut-and-paste construction | assemble with visible cut edges and layering; vaporwave sets colour and source imagery | 50/50 |

Sources: [Vaporwave (Wikipedia)](https://en.wikipedia.org/wiki/Vaporwave) · [Escaping Reality: the Iconography of Vaporwave (Bandcamp Daily, 2016)](https://daily.bandcamp.com/features/vaporwave-iconography-column) · [Vaporwave is dead, long live vaporwave (AIGA Eye on Design)](https://eyeondesign.aiga.org/vaporwave-is-dead-long-live-vaporwave/) · [Understanding Vaporwave (USC Scalar)](https://scalar.usc.edu/works/understanding-vaporwave/vaporwavetopoi)

<a id="brutalist-web"></a>
### Brutalist Web Design

`brutalist-web` · aesthetic · 2014 – now (Pascal Deville founded brutalistwebsites.com in 2014; went mainstream in design press 2016) · also web brutalism, antidesign

A web aesthetic that looks deliberately raw: default HTML, system fonts, visible structure, harsh colours, little polish. Named after concrete Brutalist architecture, it reacted against template-driven, homogenised UX; the antidesign strand goes further into intentional disorientation.

**Places:** Zurich, Switzerland  
**People:** Pascal Deville  
**Institutions:** brutalistwebsites.com; Freundliche Grüsse  
**Works to study:** brutalistwebsites.com (2014); Craigslist (as unintended precedent); Bloomberg Businessweek web experiments

**Principles:** Expose the raw material of the web (HTML, system type); Reject templates and polish; Honesty over persuasion; Allow rule-breaking layouts.

**Signature moves:** browser defaults left visible: Times New Roman, blue underlined links, grey buttons; raw HTML structure with little or no styling, often oversized type; clashing colours or stark black and white with no softening; deliberately awkward layouts that expose the medium.

**How to make it**

1. Start from unstyled semantic HTML and decide which defaults to keep on purpose.
2. Choose one bold move (giant type, harsh colour, visible table borders, marquee) and push it far.
3. Use system fonts (Times, Courier, Arial) at sizes far larger or smaller than convention.
4. Lay content in the document flow or a crude table; avoid polished card grids.
5. Keep links obvious (underlined, default blue or one clashing colour) so the rawness stays usable.
6. Ship light: little JavaScript, few images, fast load.
7. Check keyboard navigation and contrast; rawness is not an excuse for broken access.

**It never:** polished component libraries; soft shadows and gradients; brand-safe stock photography; hidden or disguised links.

**Starting colours:** `#ffffff` ground (default white) · `#000000` ink (default black) · `#0000ee` accent (default link blue) · `#551a8b` secondary (visited link purple) · `#ff0000` signal (pure red) · `#c0c0c0` secondary (default button grey)  
**Typefaces:** Times New Roman for body (free: Tinos), the browser default serif; Courier New for body (free: Cousine), default monospace for raw, typed feel; Arial for display (free: Arimo), system sans set huge for blunt headings  
**Proportions and system:** single column document flow or visible table grid; type scale extremes: 12-16px body next to 120px+ headings; default 8px body margin often left in place; 1px solid borders, no radius

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| black and white, default link blue, clashing primaries | Times New Roman, Courier or monospace, Arial, oversized default type | unstyled stacked blocks, overlapping or broken grids, visible borders and tables | raw HTML, low-res images | underlined blue links, marquee text, custom cursors | abrupt, jumpy or none; occasional intentionally annoying animation |

**Axes:** ornament 2 · geometry 6 · temperature 4 · time 6 · hand 3 · volume 8 · density 6  
**Mood:** raw, defiant, honest, abrasive  
**Best for:** artist and designer portfolios; galleries and zines; music and fashion experiments; statements against polish  
**Avoid for:** e-commerce checkouts; public services; users needing efficient tasks  
**Prompt terms:** brutalist website, raw HTML aesthetic, default Times New Roman web, anti-design layout, monospace black and white site, unstyled hyperlinks  
**Clichés to avoid:** giant Times New Roman name on white; marquee plus clashing neon; broken layout for its own sake  
**Accessibility:** Plain HTML can be very accessible; antidesign variants that break hierarchy, navigation or contrast backfire for most users (NN/g).  

**Influenced by:** [Brutalism (architecture)](postwar-postmodern.md#brutalism-architecture), [Web 1.0](digital-ui.md#web-1-0), [Punk DIY](postwar-postmodern.md#punk-diy), [Swiss Style / International Typographic Style](modern-movements.md#swiss-international)  
**Influenced:** [Neo-Brutalism](digital-ui.md#neo-brutalism)  
**Related:** [Web 1.0](digital-ui.md#web-1-0), [Neo-Brutalism](digital-ui.md#neo-brutalism), [Punk DIY](postwar-postmodern.md#punk-diy), [Grunge Typography](postwar-postmodern.md#grunge-typography)  
**Contrasts with:** [Glassmorphism](digital-ui.md#glassmorphism), [Neumorphism](digital-ui.md#neumorphism), [Material Design](digital-ui.md#material-design), [Corporate Memphis](digital-ui.md#corporate-memphis), [Rinpa](world-traditions.md#rinpa), [Wagara (traditional Japanese patterns)](world-traditions.md#wagara), [Tezhip (Ottoman illumination)](world-traditions.md#tezhip)  
**Blends well with:** [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [ASCII Art](digital-ui.md#ascii-art), [Risograph Print](techniques-type.md#risograph)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal) | anti-polish attitude and visible structure | near-black ground, monospace, phosphor colours | invert to a terminal ground and keep raw HTML structure; monospace everything, default-style links in a phosphor colour | 60/40 with brutalist as anchor |
| [ASCII Art](digital-ui.md#ascii-art) | raw document layout | images and borders made from text characters | replace images and rules with ASCII drawings in pre blocks; the page stays pure text | 70/30 with brutalist as anchor |
| [Risograph Print](techniques-type.md#risograph) | blunt web structure and system type | spot-ink colour, misregistration and grain | keep layout raw; bring in riso pink and blue as flat overprinted image treatments with slight offsets; the tension is screen-raw against print-raw | 60/40 with brutalist as anchor |

Sources: [Brutalism and Antidesign (Nielsen Norman Group, 2017)](https://www.nngroup.com/articles/brutalism-antidesign/) · [Are brutalist sites the web's punk rock moment? (Creative Bloq)](https://www.creativebloq.com/features/are-brutalist-sites-the-webs-punk-rock-moment) · [Brutalist web designers eschew rules (Adobe Blog, 2016)](https://blog.adobe.com/en/publish/2016/12/01/brutalist-web-designers-eschew-rules-for-ux-best-practices)

<a id="material-design"></a>
### Material Design

`material-design` · ui-style · 2014 – now (announced at Google I/O, 25 June 2014; Material You / M3 in 2021) · also Material, Material You, Material 3

Google's documented design system that treats screens as layered sheets of paper-like material with consistent elevation shadows, bold colour and meaningful motion. It answered flat design's lost affordances with a physical logic, and became a shared component vocabulary across platforms.

**Places:** Mountain View, USA  
**People:** Matías Duarte  
**Institutions:** Google  
**Works to study:** Android 5.0 Lollipop; Material Design guidelines (material.io); Material You dynamic colour (Android 12)

**Principles:** Surfaces behave like physical material with elevation; Bold, graphic, intentional colour and type; Motion provides meaning and continuity; One adaptive system across devices; Components and tokens over one-off styling.

**Signature moves:** surfaces as layered sheets with elevation expressed by consistent shadows (M2) or tonal tints (M3); bold primary colour with a contrasting accent, or tonal palettes derived from one seed colour (M3); motion that shows cause and effect: ripples from the touch point and container transforms; components with fixed anatomy: floating action button, app bars, cards, chips.

**How to make it**

1. Lay out on an 8dp grid with 4dp increments for small elements; set responsive columns (4, 8, 12) by window size.
2. Pick a seed colour and generate primary, secondary, tertiary and neutral tonal palettes; map them to role tokens (primary, on-primary, surface, on-surface).
3. Set the type scale tokens (display, headline, title, body, label) in Roboto or the product's brand face.
4. Assemble screens from standard components and keep their anatomy; customise shape (corner radius) and colour through tokens, not one-off edits.
5. Express elevation consistently: shadows in M2, surface tint levels in M3; do not mix both on one surface.
6. Add motion with standard easing and durations (100-500ms): ripples on press, shared-axis or container-transform between screens.
7. Check every on-colour pairing for contrast and ship tokens to code through the Material libraries.

**It never:** photoreal textures; arbitrary shadows that ignore the elevation scale; motion without a spatial origin; freeform layouts that break the 8dp grid.

**Starting colours:** `#fffbfe` ground (M3 baseline surface) · `#1c1b1f` ink (on-surface near-black) · `#6750a4` accent (M3 baseline primary purple) · `#625b71` secondary (secondary grey-violet) · `#b3261e` signal (error red) · `#03dac6` secondary (M2 secondary teal)  
**Typefaces:** Roboto for body (free: Roboto), Material's default face, free on Google Fonts; Roboto Flex for display (free: Roboto Flex), variable version suits M3's expressive type scale; Roboto Mono for body (free: Roboto Mono), for code and numeric data  
**Proportions and system:** 8dp grid with 4dp sub-grid; 4/8/12 responsive columns with 16-24dp margins; elevation levels 0-5 (M3 tonal) or 0-24dp (M2 shadow); 48dp minimum touch target

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| primary and accent pairs, dynamic tonal palettes from wallpaper (M3), white or dark surfaces | Roboto, Google Sans, type scale tokens | 8dp baseline grid, app bar plus cards, floating action button | matte layered paper, elevation shadows | FAB, ripple effect, cards, chips | ink ripples from touch point, shared-element transitions, choreographed easing |

**Axes:** ornament 2 · geometry 8 · temperature 5 · time 7 · hand 1 · volume 5 · density 5  
**Mood:** systematic, friendly, clear, confident  
**Best for:** Android apps; enterprise web apps; design systems needing documented components; rapid prototyping  
**Avoid for:** brands needing distinct identity without customization; editorial and luxury sites; iOS apps expecting platform conventions  
**Prompt terms:** Material Design UI, Material 3 dynamic colour, floating action button, elevation shadows cards, Android app interface, Roboto type scale  
**Clichés to avoid:** unmodified default purple theme; FAB on every screen; generic Google-lookalike admin panel  
**Accessibility:** Strong documented contrast and touch-target guidance; dynamic colour must still be checked for contrast pairs.  

**Influenced by:** [Flat Design](digital-ui.md#flat-design), [Swiss Style / International Typographic Style](modern-movements.md#swiss-international), [Skeuomorphism](digital-ui.md#skeuomorphism)  
**Influenced:** [Fluent Design System](digital-ui.md#fluent-design), [Bento Grid](digital-ui.md#bento-grid)  
**Related:** [Flat Design](digital-ui.md#flat-design), [Metro (Microsoft Design Language)](digital-ui.md#metro-design), [Fluent Design System](digital-ui.md#fluent-design)  
**Contrasts with:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Neo-Brutalism](digital-ui.md#neo-brutalism), [Skeuomorphism](digital-ui.md#skeuomorphism)  
**Blends well with:** [Flat Illustration](techniques-type.md#flat-illustration), [Bento Grid](digital-ui.md#bento-grid)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Flat Illustration](techniques-type.md#flat-illustration) | component system, elevation and motion rules | friendly vector illustration for empty states and onboarding | keep components strictly Material; draw illustrations from the same tonal palette so they sit inside the system rather than on top | 75/25 with Material as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | cards with elevation, shape tokens and colour roles | asymmetric tile arrangement for overview screens | build the bento layout from Material cards on the responsive column grid; vary card size by importance and use tonal surface levels, not extra shadow, to separate tiles | 60/40 with Material as anchor |

Sources: [This is Material Design (Google Developers Blog)](https://developers.googleblog.com/en/this-is-material-design) · [Google Material Design (InfoQ, 2014)](https://www.infoq.com/news/2014/06/google-material-design-android) · [Material Design (Wikiwand / Wikipedia)](https://wikiwand.com/en/articles/Material_Design)

<a id="aurora-gradient"></a>
### Aurora Gradient

`aurora-gradient` · aesthetic · 2016 – now (loose design-trend label, not a movement; vivid gradients returned after flat design (e.g. Instagram icon, May 2016) and evolved into blurred mesh/aurora backdrops by c. 2020) · also mesh gradient, blurry gradient, gradient blobs

A loose UI trend label for soft, blurred, multi-colour gradients that drift like northern lights behind content. Gradients returned after strict flat design to add depth and mood without texture; aurora variants blur colour blobs into glowing fields.

**Places:** online design communities; US tech brands  
**Institutions:** Instagram  
**Works to study:** Instagram gradient icon (2016); fintech and SaaS hero gradients (2020s)

**Principles:** Colour as atmosphere, not object; Soft blurred transitions without hard edges; Vibrant hues on dark or light grounds; Keep content on calm, solid layers above.

**Signature moves:** large soft multi-colour gradients that blur into each other like northern lights; mesh or blurred-blob gradients on deep navy or white; slow drifting motion of the colour field; clean neo-grotesque type floating above the light.

**How to make it**

1. Choose a ground: deep navy for glow, or near white for airy.
2. Pick three or four hues adjacent on the wheel plus one complementary accent.
3. Paint large blobs (Figma blur, CSS radial gradients, or a mesh gradient tool) and blur heavily.
4. Add subtle grain to prevent banding.
5. Place type and UI in a calm zone where the gradient is least busy.
6. Animate slowly (20-60s loops) and honour reduced-motion.
7. Check text contrast at the brightest spot.

**It never:** hard-edged colour stops; texture and ornament; dense layouts; many competing gradients per view.

**Starting colours:** `#0a0f2c` ground (deep navy) · `#ffffff` ink (white) · `#7b5cff` accent (violet) · `#00d4ff` secondary (cyan) · `#ff4fa3` secondary (magenta) · `#3ef0b4` secondary (aurora green)  
**Typefaces:** Geist for body (free: Geist), neutral modern sans; Neue Haas Grotesk for display (free: Hanken Grotesk), light large display weights  
**Proportions and system:** blobs at 40-80% of viewport width; blur radius 80-200px; grain 2-4% opacity; loop duration 20-60s

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| violet to cyan, magenta to orange, teal and lime, deep navy grounds | clean neo-grotesque sans, large light display weights | full-bleed gradient hero, colour orbs behind glass cards, centred headline | blur, film grain noise overlay, mesh gradients | glowing blobs, light leaks, aurora ribbons | slow drifting colour fields, shader-driven waves |

**Axes:** ornament 3 · geometry 2 · temperature 5 · time 8 · hand 1 · volume 6 · density 2  
**Mood:** dreamy, modern, energetic, premium  
**Best for:** SaaS and fintech heroes; app onboarding; music and wellness visuals; wallpapers  
**Avoid for:** text-heavy pages behind body copy; brands needing restraint; print without colour management  
**Prompt terms:** aurora gradient background, mesh gradient, blurred colour blobs, northern lights gradient UI, grainy gradient, vibrant soft glow  
**Clichés to avoid:** purple-blue blob behind every SaaS headline; grainy gradient poster; stock 'Big Sur' wallpaper look  
**Accessibility:** Text contrast varies across the gradient; test at the lightest point and avoid animating backgrounds without reduced-motion support.  

**Influenced by:** [Flat Design](digital-ui.md#flat-design), [Frutiger Aero](digital-ui.md#frutiger-aero), [Generative Art](digital-ui.md#generative-art), [Psychedelic](postwar-postmodern.md#psychedelic)  
**Influenced:** [Glassmorphism](digital-ui.md#glassmorphism)  
**Related:** [Glassmorphism](digital-ui.md#glassmorphism), [Ethereal](digital-ui.md#ethereal), [Liquid Glass](digital-ui.md#liquid-glass)  
**Contrasts with:** [Neo-Brutalism](digital-ui.md#neo-brutalism), [Brutalist Web Design](digital-ui.md#brutalist-web), [Swiss Web Design](digital-ui.md#swiss-web), [Chinese seal carving](world-traditions.md#chinese-seal-carving)  
**Blends well with:** [Glassmorphism](digital-ui.md#glassmorphism), [Ethereal](digital-ui.md#ethereal), [Bento Grid](digital-ui.md#bento-grid), [Liquid Glass](digital-ui.md#liquid-glass)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glassmorphism](digital-ui.md#glassmorphism) | the luminous backdrop | frosted panels | aurora behind, glass in front | 50/50 |
| [Ethereal](digital-ui.md#ethereal) | soft colour light | pearl palette and delicate serif | lower saturation to pearl and lavender; pair a fine serif | 50/50 |
| [Bento Grid](digital-ui.md#bento-grid) | glow inside or behind tiles | modular layout | one aurora tile as hero, others neutral | 30/70 with bento as anchor |
| [Liquid Glass](digital-ui.md#liquid-glass) | colour field for glass to refract | adaptive refractive controls | aurora wallpaper under liquid-glass controls | 40/60 with liquid glass as anchor |

Sources: [A new look for Instagram (Instagram, May 2016)](https://about.instagram.com/blog/announcements/a-new-look-for-instagram) · [Glassmorphism: Definition and Best Practices (NN/g)](https://www.nngroup.com/articles/glassmorphism/)

<a id="corporate-memphis"></a>
### Corporate Memphis

`corporate-memphis` · aesthetic · 2017 – now (Facebook commissioned BUCK in 2017, Alegria shipped c. 2018; widely imitated into the early 2020s, now often derided; the 'Corporate Memphis' name is a mocking internet label) · also Alegria style, Big Tech art, flat corporate illustration

An illustration convention of flat, faceless figures with rubbery oversized limbs, tiny heads, bright unshaded colour and non-realistic skin tones. Created to feel universal and inclusive for tech brands, it spread so widely it came to signal generic corporate friendliness.

**Places:** Los Angeles / New York, USA  
**People:** Xoana Herrera  
**Institutions:** BUCK; Facebook  
**Works to study:** Facebook Alegria illustration system (c. 2018); Slack, Airbnb, Lyft and Spotify-era marketing illustration; fintech onboarding illustrations

**Principles:** Flat vector colour, no shading; Exaggerated, elastic body proportions; Minimal or absent facial features; Abstract skin tones for 'universal' people; Cheerful, inclusive tone.

**Signature moves:** flat vector people with tiny heads, long bendy limbs and non-realistic skin colours; bright flat palette of coral, violet, teal and mustard; abstract blobs, plants and confetti shapes filling the background; figures interacting with oversized UI elements or objects.

**How to make it**

1. Build a character kit: limb proportions, head-to-body ratio, a set of poses and non-literal skin tones.
2. Pick five to seven flat colours plus one dark line colour.
3. Compose scenes around one action (collaborating, celebrating, using a device).
4. Scale objects up (giant phones, charts) to frame figures.
5. Fill negative space with blobs, leaves and dots.
6. Keep shading flat or limited to one shadow tone.
7. Export as SVG and check figures still read at small sizes.

**It never:** realistic anatomy; photographic textures; dark or serious moods; detailed facial expressions.

**Starting colours:** `#fff8f0` ground (warm white) · `#1f1d3a` ink (navy line) · `#ff6f61` accent (coral) · `#7b61ff` secondary (violet) · `#2ec4b6` secondary (teal) · `#ffc53d` secondary (mustard)  
**Typefaces:** Circular for display (free: DM Sans), friendly geometric sans typical of tech brands that used the style; Nunito Sans for body (free: Nunito Sans), soft rounded body face  
**Proportions and system:** head about 1/10 of figure height, limbs elongated; 2-3 figures per scene; objects scaled 2-4x real size relative to figures; flat fills with at most one shadow tone

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| coral, violet, teal, mustard, bright blue skin tones | friendly geometric sans, rounded grotesques | spot illustrations beside copy, figures interacting with giant UI objects, plant-and-laptop vignettes | flat vector, occasional grain | long bendy arms, tiny heads, potted plants, floating geometric shapes, high-fives | loose looping Lottie animations, limbs swinging |

**Axes:** ornament 3 · geometry 5 · temperature 7 · time 7 · hand 3 · volume 6 · density 4  
**Mood:** cheerful, generic, friendly, sanitised  
**Best for:** empty states and onboarding where a light tone helps; internal comms; explainers needing neutral people  
**Avoid for:** brands seeking distinctiveness; serious or sensitive topics (grief, health crises); audiences cynical about Big Tech  
**Prompt terms:** corporate Memphis illustration, Alegria style, flat vector people long limbs, faceless characters bright colours, tech startup illustration, big hands small heads  
**Clichés to avoid:** purple-skinned person high-fiving a giant phone; team around a huge laptop with plants; woman on a giant pencil  
**Accessibility:** Illustrations are decorative; give empty alt text or real alt when meaningful, and don't rely on them to explain tasks.  
**Cultural note:** Abstract skin tones aimed at inclusivity but can erase real representation; consider authentic, specific depictions of people.  

**Influenced by:** [Memphis](postwar-postmodern.md#memphis), [Flat Design](digital-ui.md#flat-design), [Flat Illustration](techniques-type.md#flat-illustration), [Mid-Century Modern](postwar-postmodern.md#mid-century-modern)  
**Related:** [Flat Illustration](techniques-type.md#flat-illustration), [Flat Design](digital-ui.md#flat-design), [Memphis](postwar-postmodern.md#memphis)  
**Contrasts with:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Cyberpunk](digital-ui.md#cyberpunk), [Art Brut](modern-movements.md#art-brut), [Chinese calligraphy](techniques-type.md#chinese-calligraphy)  
**Blends well with:** [Flat Design](digital-ui.md#flat-design), [Material Design](digital-ui.md#material-design), [Bento Grid](digital-ui.md#bento-grid)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Flat Design](digital-ui.md#flat-design) | people and scenes | flat UI system | keep UI flat and use Memphis illustrations in hero and empty states; share the palette | 30/70 with flat UI as anchor |
| [Material Design](digital-ui.md#material-design) | friendly illustration | component and token system | illustrations only in onboarding and empty states, coloured from Material tonal palettes | 25/75 with Material as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | illustrated scenes per feature | tile layout | one illustration per bento tile with a short claim; keep figures small so tiles stay calm | 40/60 with bento as anchor |

Sources: [Facebook Alegria (BUCK)](https://buck.co/work/facebook-alegria) · [Corporate Memphis (Wikipedia)](https://en.wikipedia.org/wiki/Corporate_Memphis) · [Why I'm glad the Corporate Memphis art style is dead (Creative Bloq)](https://creativebloq.com/news/corporate-memphis-style-is-dead)

<a id="fluent-design"></a>
### Fluent Design System

`fluent-design` · ui-style · 2017 – now (introduced by Microsoft in 2017 (codename Project Neon) for Windows 10, extended in Windows 11 (Mica)) · also Fluent, Project Neon, Fluent 2

Microsoft's successor to Metro, adding back light, depth, motion, material and scale. Its Acrylic and Mica materials brought translucency and wallpaper tint, softening flat design into a layered system across devices.

**Places:** Redmond, USA  
**Institutions:** Microsoft  
**Works to study:** Windows 10 Acrylic surfaces; Windows 11 Mica material; Fluent Emoji (3D, open-sourced 2022); Fluent UI React

**Principles:** Light draws attention; Depth through layering and elevation; Motion connects experiences; Materials (Acrylic, Mica) add context; Scale across devices and inputs.

**Signature moves:** Acrylic and Mica materials: translucent or wallpaper-tinted surfaces; light, depth, motion, material and scale as the five foundations; reveal highlight and subtle depth shadows; rounded corners and Segoe UI Variable.

**How to make it**

1. Start from the Fluent UI kit and its tokens.
2. Use Mica for app backgrounds and Acrylic for transient surfaces (menus, flyouts).
3. Pick neutral greys and the system accent colour.
4. Set type in Segoe UI Variable with the Fluent type ramp.
5. Apply elevation shadows by layer and rounded corners (4px controls, 8px windows).
6. Add connected animations and subtle reveal effects.
7. Check contrast with high-contrast themes.

**It never:** heavy skeuomorphic textures; sharp unrounded windows; random shadow values; loud multi-colour palettes.

**Starting colours:** `#f3f3f3` ground (Mica light grey) · `#1b1b1b` ink (text primary) · `#0067c0` accent (Windows accent blue) · `#ffffff` secondary (card white) · `#c42b1c` signal (critical red)  
**Typefaces:** Segoe UI Variable for body (free: Noto Sans), Windows 11 system face; Selawik, Microsoft’s open-source Segoe UI fallback, is closer but is not on Google Fonts; Segoe Fluent Icons for body, Windows 11 system icon font  
**Proportions and system:** 4px grid; corner radius 4px controls, 8px windows and flyouts; type ramp: caption 12, body 14, subtitle 20, title 28, display 68; Acrylic blur with noise and tint layers

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| neutral greys, accent from system settings, tinted translucent surfaces | Segoe UI Variable | navigation pane plus content, rounded corners (Windows 11), layered surfaces | Acrylic blur, Mica tinted opaque, subtle noise | Fluent icons, 3D Fluent emoji, soft shadows | connected animations, parallax, press feedback |

**Axes:** ornament 3 · geometry 7 · temperature 5 · time 8 · hand 1 · volume 4 · density 5  
**Mood:** calm, layered, professional, polished  
**Best for:** Windows apps; Microsoft 365 integrations; enterprise productivity tools  
**Avoid for:** brands needing a distinct non-Microsoft identity; low-powered devices (acrylic costs)  
**Prompt terms:** Fluent Design, Windows 11 Mica, acrylic blur panel, Fluent emoji 3D, Segoe UI Variable, rounded Windows 11 UI  
**Clichés to avoid:** acrylic everywhere; generic Windows-settings clone  
**Accessibility:** Supports high-contrast themes; translucent materials need opaque fallbacks when transparency is off.  

**Influenced by:** [Metro (Microsoft Design Language)](digital-ui.md#metro-design), [Material Design](digital-ui.md#material-design), [Frutiger Aero](digital-ui.md#frutiger-aero)  
**Influenced:** [Glassmorphism](digital-ui.md#glassmorphism)  
**Related:** [Material Design](digital-ui.md#material-design), [Glassmorphism](digital-ui.md#glassmorphism), [Liquid Glass](digital-ui.md#liquid-glass)  
**Contrasts with:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Neo-Brutalism](digital-ui.md#neo-brutalism)  
**Blends well with:** [Glassmorphism](digital-ui.md#glassmorphism), [Bento Grid](digital-ui.md#bento-grid)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Glassmorphism](digital-ui.md#glassmorphism) | system tokens and Acrylic rules | vivid backdrop glass styling | use Fluent structure with stronger glass over colourful backdrops for marketing | 60/40 with Fluent as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | cards and materials | modular layout | bento dashboard made of Fluent cards on Mica | 60/40 with Fluent as anchor |

Sources: [Fluent Design System (Wikipedia)](https://en.wikipedia.org/wiki/Fluent_Design_System) · [Metro (design language) (Wikipedia)](https://en.wikipedia.org/wiki/Metro_(design_language))

<a id="neumorphism"></a>
### Neumorphism

`neumorphism` · ui-style · 2019 – 2021 (Dribbble trend from Alexander Plyuto's banking shot (Nov 2019); faded by 2021 over accessibility concerns) · also neo-skeuomorphism, soft UI

An internet-era Dribbble aesthetic, not a movement: controls appear extruded from or pressed into a single soft-coloured surface using paired light and dark shadows. A gentle return to tactility after flat design, it proved hard to make accessible.

**Places:** Dribbble (online); Ukraine  
**People:** Alexander Plyuto; Michal Malewicz; Jason Kelly (term)  
**Institutions:** Dribbble; Hype4 Academy  
**Works to study:** Plyuto's 'Skeuomorph Mobile Banking' Dribbble shot (2019); Malewicz, 'Neumorphism in user interfaces' (2019)

**Principles:** Element and background share one colour; Depth from dual soft shadows (light top-left, dark bottom-right); Low-contrast, monochrome calm; Rounded, pill-like forms.

**Signature moves:** elements extruded from or pressed into the same-coloured background; paired shadows: a light shadow top-left and a dark shadow bottom-right on every raised shape; monochrome soft-grey or single pastel ground with rounded rectangles; pressed state shown by switching to inset shadows.

**How to make it**

1. Choose one mid-light background colour; every surface uses exactly this colour.
2. Derive two shadow colours: a lighter tint (about +15% lightness) and a darker shade (about -15%).
3. Shape elements as rounded rectangles or circles with generous radius (12-24px).
4. Apply dual box-shadows, for example 8px 8px 16px dark and -8px -8px 16px light; use inset versions for pressed or input fields.
5. Add one accent colour for active state, icons or progress so state does not depend on shadow alone.
6. Set text in a rounded sans at a dark enough value to pass contrast, and add borders or outlines on key controls for low-vision users.
7. Test on several displays; the effect collapses on poorly calibrated screens.

**It never:** multiple background colours; hard-edged or sharp-cornered elements; strong saturated palettes; photographic content as the ground.

**Starting colours:** `#e0e5ec` ground (soft cloud grey) · `#3d4451` ink (slate ink) · `#ffffff` secondary (highlight shadow white) · `#a3b1c6` secondary (shade shadow blue-grey) · `#6c63ff` accent (periwinkle accent)  
**Typefaces:** Nunito for body (free: Nunito), rounded terminals echo the soft extruded shapes; Manrope for display (free: Manrope), geometric sans that stays legible at light weights  
**Proportions and system:** shadow offset about half the blur radius, equal and opposite on both sides; corner radius 12-24px, circles for icon buttons; 8px spacing grid with wide gaps so shadows do not collide; ground-to-shadow lightness delta about 15% each way

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| off-white or pale grey, single pastel tint, very low contrast accents | rounded geometric sans, light-to-medium weights | centred card layouts, large tappable dials and toggles, sparse spacing | soft plastic or moulded clay surface, inner and outer shadows | pressed-in buttons, circular knobs, soft toggles | subtle press-in shadow inversion on tap |

**Axes:** ornament 3 · geometry 7 · temperature 5 · time 8 · hand 1 · volume 1 · density 2  
**Mood:** soft, calm, tactile, muted  
**Best for:** concept shots; smart-home or music widgets with few controls; decorative hero illustrations  
**Avoid for:** forms and data-heavy apps; public-sector or accessibility-critical products; anything with many interactive states  
**Prompt terms:** neumorphic UI, soft UI, extruded buttons same colour background, soft inner shadow, monochrome pastel interface, dual drop shadow  
**Clichés to avoid:** grey calculator app; smart-home thermostat dial; music player with pressed-in circular buttons  
**Accessibility:** Severe: buttons and states rely on faint shadows that fail WCAG contrast for non-text elements; pressed vs unpressed is hard to tell.  

**Influenced by:** [Skeuomorphism](digital-ui.md#skeuomorphism), [Flat Design](digital-ui.md#flat-design)  
**Influenced:** [Claymorphism](digital-ui.md#claymorphism)  
**Related:** [Claymorphism](digital-ui.md#claymorphism), [Glassmorphism](digital-ui.md#glassmorphism)  
**Contrasts with:** [Neo-Brutalism](digital-ui.md#neo-brutalism), [Brutalist Web Design](digital-ui.md#brutalist-web), [Flat Design](digital-ui.md#flat-design), [Shibori](world-traditions.md#shibori)  
**Blends well with:** [Minimalism](postwar-postmodern.md#minimalism), [Aurora Gradient](digital-ui.md#aurora-gradient)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Minimalism](postwar-postmodern.md#minimalism) | soft extruded depth and tactile controls | reduction to few elements, repetition and emptiness | limit the screen to a handful of neumorphic controls on a vast empty ground; minimalism disciplines the count, neumorphism gives each object a quiet physical presence | 50/50 |
| [Aurora Gradient](digital-ui.md#aurora-gradient) | monochrome soft-shadow surfaces | blurred colour fields and luminous gradient light | keep the neumorphic panel monochrome and place a faint aurora gradient inside an inset well (a progress ring or hero card) so colour reads as light trapped in the surface | 80/20 with neumorphism as anchor |

Sources: [Neumorphism (Wikipedia)](https://en.wikipedia.org/wiki/Neumorphism) · [Neumorphism – the accessible and inclusive way (Axess Lab)](https://axesslab.com/neumorphism/) · [Neumorphism in user interfaces (Hype4 Academy)](https://hype4.academy/articles/design/neumorphism-in-user-interfaces)

<a id="glassmorphism"></a>
### Glassmorphism

`glassmorphism` · ui-style · 2020 – now (named c. 2020 on Dribbble; technique predates it (Windows Vista Aero 2007, iOS 7 2013, Fluent Acrylic 2017); Apple Liquid Glass 2025 revived it) · also frosted glass UI, glass UI

A UI aesthetic of translucent, background-blurred panels floating over vivid colour, with thin light borders. The name is an internet trend label; the frosted-glass effect itself came from operating systems and gives layered depth while hinting at context beneath.

**Places:** online design communities  
**People:** Michal Malewicz (popularised name)  
**Institutions:** Apple; Microsoft  
**Works to study:** macOS Big Sur (2020); Windows 11 Mica/Acrylic; iOS 7 Control Centre blur

**Principles:** Translucency via opacity plus background blur; Layer panels over colourful backdrops; Thin semi-transparent borders catch light; Use for overlays, not body content.

**Signature moves:** frosted translucent panels with background blur over a colourful backdrop; thin semi-opaque white border and soft highlight on panel edges; layered cards at different depths so blur levels separate them; vivid gradient blobs or photography behind the glass.

**How to make it**

1. Paint the backdrop first: two to four large blurred colour blobs or a rich photo; glass only works over varied colour.
2. Lay out content in a small number of floating cards on an 8px grid with ample gap.
3. Fill cards with white at 10-30% opacity and apply backdrop-filter: blur(16-40px) with a saturation boost.
4. Add a 1px border at white 20-40% and an optional soft shadow to lift the card.
5. Set text in a medium-weight sans; if contrast drops, raise card opacity or darken the area behind it rather than thinning the blur.
6. Provide a solid fallback for browsers without backdrop-filter and for reduced-transparency settings.
7. Check contrast at the worst point of the backdrop, not the average.

**It never:** glass over a flat single-colour background; many stacked glass layers that turn to mush; thin light type on translucent panels; heavy textures inside the glass.

**Starting colours:** `#1b1340` ground (deep violet backdrop) · `#ffffff` ink (white text) · `#ff5fa2` accent (hot pink blob) · `#38d6f5` secondary (cyan blob) · `#8b5cf6` secondary (violet blob)  
**Typefaces:** SF Pro for body (free: Geist), neutral sans at medium weight keeps text readable over blur; Manrope for display (free: Manrope), clean geometric display for card headings  
**Proportions and system:** panel fill 10-30% white, border 1px at 20-40% white; backdrop blur 16-40px; corner radius 16-24px; no more than two or three glass depths per view

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| vivid gradient backdrops, white at 10-30% opacity, purple, pink, cyan blobs | clean neo-grotesque sans, medium weights for legibility | floating cards over blobs, layered stacks, sidebars and modals | frosted glass, backdrop-filter blur, subtle noise | blurred colour orbs, credit-card mockups, glass tiles | parallax of panels over moving backdrop; blur that shifts with scroll |

**Axes:** ornament 4 · geometry 6 · temperature 4 · time 8 · hand 1 · volume 5 · density 3  
**Mood:** airy, sleek, dreamy, premium  
**Best for:** overlays, menus and modals; fintech and crypto marketing; music and media players; hero sections  
**Avoid for:** long-form reading; data tables; low-powered devices (blur is costly)  
**Prompt terms:** glassmorphism UI, frosted glass card, backdrop blur, translucent panel over gradient, semi-transparent border, glass credit card  
**Clichés to avoid:** glass credit card over purple-pink blobs; every card frosted; Big Sur clone dashboard  
**Accessibility:** Text over variable blurred backgrounds can drop below contrast minimums; provide reduce-transparency fallbacks.  

**Influenced by:** [Frutiger Aero](digital-ui.md#frutiger-aero), [Aqua](digital-ui.md#aqua), [Fluent Design System](digital-ui.md#fluent-design)  
**Influenced:** [Liquid Glass](digital-ui.md#liquid-glass)  
**Related:** [Liquid Glass](digital-ui.md#liquid-glass), [Aurora Gradient](digital-ui.md#aurora-gradient), [Neumorphism](digital-ui.md#neumorphism)  
**Contrasts with:** [Neo-Brutalism](digital-ui.md#neo-brutalism), [Brutalist Web Design](digital-ui.md#brutalist-web), [Flat Design](digital-ui.md#flat-design), [Sashiko and Boro](world-traditions.md#sashiko-boro), [Chinese seal carving](world-traditions.md#chinese-seal-carving), [Wayang kulit](world-traditions.md#wayang-kulit)  
**Blends well with:** [Aurora Gradient](digital-ui.md#aurora-gradient), [Ethereal](digital-ui.md#ethereal), [Bento Grid](digital-ui.md#bento-grid)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Aurora Gradient](digital-ui.md#aurora-gradient) | frosted panel surfaces that carry content | the luminous blurred colour field behind them | aurora is the backdrop, glass is the foreground; keep aurora colours slow-moving and let blur pick up their hues so panels feel lit from behind | 50/50, structure from glass, light from aurora |
| [Ethereal](digital-ui.md#ethereal) | translucent layering and blur | pale pearl palette, delicate serifs and dreamlike softness | use ethereal's pale lavender and pearl backdrop with low-saturation glass; pair a fine serif heading with the sans body; keep it quiet | 60/40 with glass as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | frosted card surfaces | modular tile layout of mixed sizes | make each bento tile a glass card over one shared backdrop; the backdrop ties tiles together while tile size sets hierarchy | 50/50 |

Sources: [Glassmorphism: Definition and Best Practices (NN/g)](https://www.nngroup.com/articles/glassmorphism/) · [Glassmorphism (Interaction Design Foundation)](https://ixdf.org/literature/topics/glassmorphism) · [Glassmorphism Meets Accessibility (Axess Lab)](https://axesslab.com/?p=5111)

<a id="neo-brutalism"></a>
### Neo-Brutalism

`neo-brutalism` · ui-style · 2020 – now (trend label from c. 2020-2022 (Gumroad, Figma rebrand); a friendlier, product-ready descendant of web brutalism) · also neubrutalism, neobrutalism

An internet-era UI trend that keeps brutalism's thick black outlines and bold type but adds flat bright fills, hard offset shadows and tidy grids. It signals indie, unpolished honesty while remaining usable enough for real products.

**Places:** online / US tech startups  
**Institutions:** Gumroad; Figma  
**Works to study:** Gumroad redesign; Figma brand refresh; Tony's Chocolonely site

**Principles:** Thick black borders on everything; Hard, offset, unblurred shadows; Two or three loud flat colours; Bold expressive headlines, plain body text; Visible structure and dividers.

**Signature moves:** thick black outlines (2-4px) around every card, button and image; hard offset drop shadows in solid black with zero blur; loud flat fills such as lemon yellow, hot pink, mint and cobalt; chunky grotesque headlines with playful stickers or tilted labels.

**How to make it**

1. Set an 8px grid and a simple column layout; keep structure clear so loud styling stays readable.
2. Pick a white or cream ground, black ink and three or four saturated flat colours.
3. Outline every component with a 2-4px black border and small or zero radius.
4. Add a solid black shadow offset 4-8px down-right with no blur; on press, move the element into the shadow.
5. Set headlines in a heavy grotesque, body in a plain sans, with monospace for tags.
6. Sprinkle a few tilted stickers, badges or hand-drawn arrows; limit them so they stay accents.
7. Check that colour fills under text pass contrast with black ink.

**It never:** blurred soft shadows; gradients and translucency; thin outlines or hairlines; muted corporate palettes.

**Starting colours:** `#fffdf5` ground (warm paper white) · `#000000` ink (black outline ink) · `#ffe14d` accent (lemon yellow) · `#ff6bcb` secondary (hot pink) · `#7df9c5` secondary (mint) · `#3b5bff` secondary (cobalt)  
**Typefaces:** Archivo Black for display (free: Archivo Black), heavy grotesque for chunky headlines; Space Mono for body (free: Space Mono), monospace tags and labels; Bricolage Grotesque for body (free: Bricolage Grotesque), quirky grotesque with personality for body and subheads  
**Proportions and system:** border 2-4px solid black; shadow offset 4-8px, zero blur; radius 0-12px, consistent per project; 8px spacing grid

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| black outlines, lemon yellow, hot pink, mint, cobalt | chunky grotesques, quirky display faces, monospace accents | clean card grids, stickers and badges, generous whitespace | flat fills, solid black drop shadow | offset shadow buttons, Windows-98 style chrome, hand-drawn arrows | snappy translate on press (button drops into its shadow), quick wiggles |

**Axes:** ornament 3 · geometry 8 · temperature 7 · time 7 · hand 3 · volume 8 · density 5  
**Mood:** bold, playful, candid, punchy  
**Best for:** creator tools and indie SaaS; startup marketing; developer tools; youth brands  
**Avoid for:** luxury and wellness brands; healthcare and finance needing calm trust; dense enterprise data  
**Prompt terms:** neubrutalism UI, thick black borders, hard offset drop shadow, bold flat pastel colours, Gumroad style, chunky grotesque headline  
**Clichés to avoid:** yellow card with black 4px border and 4px shadow; sticker-bombed hero; every button wobbling  
**Accessibility:** Strong outlines aid clarity, but vivid fills like yellow on cyan can fail text contrast; keep body type plain (NN/g).  

**Influenced by:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Flat Design](digital-ui.md#flat-design), [Memphis](postwar-postmodern.md#memphis), [Pop Art](postwar-postmodern.md#pop-art)  
**Related:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Web 1.0](digital-ui.md#web-1-0), [Memphis](postwar-postmodern.md#memphis)  
**Contrasts with:** [Glassmorphism](digital-ui.md#glassmorphism), [Neumorphism](digital-ui.md#neumorphism), [Ethereal](digital-ui.md#ethereal), [Chinese calligraphy](techniques-type.md#chinese-calligraphy), [Vietnamese lacquer painting](world-traditions.md#vietnamese-lacquer)  
**Blends well with:** [Bento Grid](digital-ui.md#bento-grid), [Pixel Art](digital-ui.md#pixel-art), [Risograph Print](techniques-type.md#risograph), [Comic Book Style](techniques-type.md#comic-book)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Bento Grid](digital-ui.md#bento-grid) | black outlines, hard shadows, loud fills | orderly mixed-span tile layout | outline each tile and give it its own bright fill; the grid gives the noise a calm skeleton | 50/50 |
| [Pixel Art](digital-ui.md#pixel-art) | bold outlined UI frame | 8-bit sprites and bitmap type | use pixel sprites and a bitmap font for accents inside neo-brutalist cards; both share hard edges and no blur | 70/30 with neo-brutalism as anchor |
| [Risograph Print](techniques-type.md#risograph) | UI structure and outlines | spot-ink overprint, grain and misregistration | treat images and illustrations with riso grain and two-ink overprint inside outlined frames; keep UI flat | 65/35 with neo-brutalism as anchor |
| [Comic Book Style](techniques-type.md#comic-book) | hard black outlines and offset shadows | panels, speech balloons, Ben-Day dots and lettered effects | use panels as cards and balloons as callouts; add Ben-Day dot fills to shadows; one sound-effect word per screen at most | 60/40 with neo-brutalism as anchor |

Sources: [Neobrutalism: Definition and Best Practices (NN/g, 2025)](https://www.nngroup.com/articles/neobrutalism/) · [Neo brutalism: the trendy middle child of web design (Perficient)](https://blogs.perficient.com/2022/03/11/neo-brutalism-the-trendy-middle-child-of-web-design)

<a id="claymorphism"></a>
### Claymorphism

`claymorphism` · ui-style · 2021 – now (trend label named by Michal Malewicz c. late 2021, peaked 2022; an internet design tag, not a movement) · also clay UI, soft 3D UI, inflated UI

An internet-era UI trend label for puffy, inflated, pastel 3D shapes that look moulded from soft clay or vinyl, built with double inner shadows plus an outer drop shadow. It kept neumorphism's softness but floats elements off the page for clearer contrast.

**Places:** online design communities  
**People:** Michal Malewicz  
**Institutions:** Hype4 Academy; Dribbble  
**Works to study:** Malewicz, 'Claymorphism in user interfaces' (Hype4); Smashing Magazine, 'Claymorphism: Will It Stick Around?' (2022); puffy 3D app icons of the early 2020s

**Principles:** Elements float above the background with an outer shadow; Two inner shadows make shapes look inflated; Large corner radii and chunky forms; Bright pastels and playful 3D illustration.

**Signature moves:** puffy inflated shapes with large radii, as if moulded from soft clay; double inner shadows (light top-left, dark bottom-right) plus a soft outer drop shadow; candy pastel fills on a light pastel ground; chunky 3D illustrations or icons that match the clay surfaces.

**How to make it**

1. Pick a pastel ground and three or four candy fills (lilac, mint, peach, baby blue) with one darker ink.
2. Block layout as a few large cards on an 8px grid with wide gutters; radii 24-40px.
3. Give each card an outer drop shadow (soft, offset downward) and two inset shadows for the puffy highlight and underside.
4. Add 3D clay-render illustrations or icons (Blender or a 3D icon set) lit from the same top-left direction.
5. Set headings in a bold rounded sans and body in a regular weight; keep text on the lightest fills for contrast.
6. Animate with gentle squash-and-stretch on press and hover.
7. Check contrast for text on every pastel; darken ink rather than saturating fills.

**It never:** sharp corners and hairline strokes; dark, desaturated palettes; photographic realism; dense data tables.

**Starting colours:** `#f3eefe` ground (pale lilac ground) · `#2b2545` ink (deep plum ink) · `#b69cff` accent (lilac clay) · `#9ee6c9` secondary (mint clay) · `#ffc9a8` secondary (peach clay) · `#9ccaff` secondary (baby blue clay)  
**Typefaces:** Fredoka for display (free: Fredoka), rounded bold forms match inflated shapes; Nunito for body (free: Nunito), rounded terminals, readable body sizes  
**Proportions and system:** corner radius 24-40px, about a quarter of card height; outer shadow offset 8-16px down, blur 2x offset; inner highlight and underside insets 4-8px; 8px grid with 24-32px gutters

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| candy pastels, lilac, mint, peach, baby blue | rounded geometric sans, bold friendly weights | floating cards, 3D character or object hero, big rounded buttons | matte clay, soft vinyl toy, plasticine | 3D emoji-like icons, chunky characters, blob shapes | squishy bounces, squash-and-stretch on tap, gentle floating idle loops |

**Axes:** ornament 4 · geometry 5 · temperature 7 · time 8 · hand 3 · volume 6 · density 3  
**Mood:** playful, friendly, soft, toy-like  
**Best for:** kids and education apps; consumer onboarding; web3 and fintech mascots; marketing heroes; games  
**Avoid for:** serious B2B and healthcare data; legal or government services; dense dashboards  
**Prompt terms:** claymorphism, clay 3D UI, inflated pastel 3D icons, soft vinyl toy render, puffy buttons double inner shadow, Blender clay render pastel  
**Clichés to avoid:** floating 3D emoji hand; pastel clay piggy bank; inflated rocket icon  
**Accessibility:** Better than neumorphism because shapes separate from background, but pastel text pairs often fail contrast.  

**Influenced by:** [Neumorphism](digital-ui.md#neumorphism), [Skeuomorphism](digital-ui.md#skeuomorphism), [Kawaii](lifestyle-aesthetics.md#kawaii)  
**Related:** [Neumorphism](digital-ui.md#neumorphism), [Glassmorphism](digital-ui.md#glassmorphism), [Kawaii](lifestyle-aesthetics.md#kawaii)  
**Contrasts with:** [Brutalist Web Design](digital-ui.md#brutalist-web), [Swiss Web Design](digital-ui.md#swiss-web), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Wayang kulit](world-traditions.md#wayang-kulit)  
**Blends well with:** [Kawaii](lifestyle-aesthetics.md#kawaii), [Aurora Gradient](digital-ui.md#aurora-gradient), [Bento Grid](digital-ui.md#bento-grid)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Kawaii](lifestyle-aesthetics.md#kawaii) | soft 3D surfaces and puffy UI components | cute characters, round faces, small-and-soft emotional tone | render kawaii mascots in clay 3D and let them sit on clay cards; keep faces simple (dot eyes, small mouth) so the UI does not get crowded | 60/40 with clay as anchor |
| [Aurora Gradient](digital-ui.md#aurora-gradient) | solid, tactile clay objects | luminous gradient colour fields | place clay cards over a soft pastel aurora background; keep the clay fills solid so they read as objects against moving light | 70/30 with clay as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | puffy tile surfaces and 3D icons | modular mixed-size tile layout | each bento tile becomes a clay card in a different pastel; tile size sets hierarchy, colour groups content | 50/50 |

Sources: [Claymorphism: Will It Stick Around? (Smashing Magazine, 2022)](https://www.smashingmagazine.com/2022/03/claymorphism-css-ui-design-trend) · [Claymorphism in user interfaces (Hype4 Academy)](https://hype4.academy/articles/design/claymorphism-in-user-interfaces) · [What is claymorphism web design (LogRocket)](https://blog.logrocket.com/ux-design/what-is-claymorphism-web-design/)

<a id="neo-frutiger-aero"></a>
### Neo-Frutiger Aero

`neo-frutiger-aero` · aesthetic · 2022 – now (TikTok/social-media revival tag; loosely defined, not a formal movement) · also Frutiger Aero revival, Frutiger Eco (related tag)

An online revival tag, loosely defined, where makers rebuild Frutiger Aero's glossy eco-optimism with current tools: real-time 3D, glass shaders, sharper type. It is nostalgia for a hopeful digital future that never quite arrived, sometimes tinged with irony or melancholy.

**Places:** TikTok, YouTube, Tumblr (online)  
**Works to study:** Gen Z edits and moodboards reviving Vista-era imagery; 2020s music videos with glossy eco-tech visuals

**Principles:** Recreate 2000s gloss with modern rendering; Keep nature-plus-technology optimism; Blend with glassmorphism and soft 3D; Nostalgia as emotional hook.

**Signature moves:** Frutiger Aero's aqua gloss and nature motifs rebuilt with modern blur and 3D rendering; liquid glass objects and bubbles rendered at high fidelity; pearl white and aqua palette with lime glints; rounded humanist type in clean modern layouts.

**How to make it**

1. Start from a modern 8px grid layout and clean component set.
2. Pick an aqua, cyan, lime and pearl palette.
3. Render hero objects in 3D (Blender or Spline) as glass, water droplets or bubbles with realistic refraction.
4. Use backdrop blur for panels and soft gradient skies behind them.
5. Set type in a humanist or rounded sans at medium weights.
6. Add subtle motion: floating bubbles, slow refraction shifts.
7. Check contrast on every glass surface and give body text a solid panel.

**It never:** pixelated or low-res assets; dark gritty palettes; heavy grain or noise; hard-edged brutalist frames.

**Starting colours:** `#f7fbff` ground (pearl white) · `#0a3550` ink (deep lagoon) · `#22c7e8` accent (cyan) · `#6fe3d0` secondary (aqua) · `#a6e22e` signal (lime glint)  
**Typefaces:** Frutiger for display (free: Source Sans 3), keeps the lineage to the original; Nunito for body (free: Nunito), rounded modern sans for a softer feel  
**Proportions and system:** 8px grid, 16-24px radius; panel blur 20-40px; one hero 3D object per view; translucency 40-70%

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| aqua, cyan, lime green, sky blue, pearl white | humanist sans (Frutiger, Segoe-like), rounded modern sans | floating glossy 3D objects, sky and water backdrops, glass panels | refractive glass, water caustics, chrome-lite gloss | bubbles, dolphins and fish, clouds, orbs, leaves | slow floating, caustic light ripples, dreamy camera drifts |

**Axes:** ornament 5 · geometry 5 · temperature 4 · time 8 · hand 1 · volume 5 · density 4  
**Mood:** hopeful, nostalgic, airy, bittersweet  
**Best for:** social content; music visuals; eco-tech brand campaigns; youth-oriented products  
**Avoid for:** serious enterprise UIs; audiences outside the nostalgia window  
**Prompt terms:** Frutiger Aero revival, modern glossy aqua 3D, refractive glass bubbles sky, eco tech optimism render, glass shader nature, 2000s nostalgia remastered  
**Clichés to avoid:** glass bubble with dolphin; orb over grassy hill in 4K; Vista wallpaper remake  
**Accessibility:** Same as Frutiger Aero: light-on-light contrast risks; animated caustics need reduced-motion fallback.  

**Influenced by:** [Frutiger Aero](digital-ui.md#frutiger-aero), [Glassmorphism](digital-ui.md#glassmorphism), [Y2K Aesthetic](digital-ui.md#y2k)  
**Related:** [Frutiger Aero](digital-ui.md#frutiger-aero), [Liquid Glass](digital-ui.md#liquid-glass), [Solarpunk](digital-ui.md#solarpunk)  
**Contrasts with:** [Cyberpunk](digital-ui.md#cyberpunk), [Brutalist Web Design](digital-ui.md#brutalist-web), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal)  
**Blends well with:** [Liquid Glass](digital-ui.md#liquid-glass), [Aurora Gradient](digital-ui.md#aurora-gradient), [Ethereal](digital-ui.md#ethereal)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Liquid Glass](digital-ui.md#liquid-glass) | aqua nature palette and bubble motifs | Apple's adaptive refractive glass material | use liquid-glass refraction for controls and panels, Neo-Aero for backdrops and hero objects | 50/50 |
| [Aurora Gradient](digital-ui.md#aurora-gradient) | glass objects and aqua motifs | soft luminous gradient backdrops | set Neo-Aero glass over a cyan-to-lime aurora backdrop | 60/40 with Neo-Aero as anchor |
| [Ethereal](digital-ui.md#ethereal) | aqua glass and optimism | pale pearl tones and dreamlike quiet | lower saturation toward pearl and mist; keep glass objects but slow the motion | 60/40 with Neo-Aero as anchor |

Sources: [Why Gen Z is infatuated with Frutiger Aero (Creative Bloq)](https://creativebloq.com/news/frutiger-aero-aesthetic-resurgance) · [What is the Frutiger Aero aesthetic? (Dazed)](https://dazeddigital.com/life-culture/article/58103/1/what-is-frutiger-aero-aesthetic-tiktok-msn-messenger-windows-vista-noughties) · [Frutiger Aero (Know Your Meme)](https://knowyourmeme.com/memes/cultures/frutiger-aero)

<a id="liquid-glass"></a>
### Liquid Glass

`liquid-glass` · ui-style · 2025 – now (announced at WWDC, 9 June 2025, across iOS 26, iPadOS 26, macOS Tahoe 26, watchOS 26, tvOS 26) · also Apple Liquid Glass, iOS 26 design

Apple's 2025 cross-platform design language built on a real-time translucent material that refracts and reflects what lies beneath, tints itself from surrounding content and shifts with motion. It extends glassmorphism into a dynamic, rendered system inspired by visionOS.

**Places:** Cupertino, USA  
**People:** Alan Dye  
**Institutions:** Apple  
**Works to study:** iOS 26; macOS Tahoe 26; visionOS (as inspiration); Icon Composer layered icons

**Principles:** Controls float as a functional glass layer above content; Material adapts to content, light and dark; Real-time refraction and specular highlights; Controls morph and shrink to keep focus on content; One language across all Apple platforms.

**Signature moves:** controls as refractive glass that bends and reflects the content beneath; tints and highlights that adapt to content and light or dark context; floating, rounded toolbars and tab bars that shrink on scroll; concentric corner radii matched to device corners.

**How to make it**

1. Design the content layer first; glass only sits on top of content.
2. Place navigation and controls as floating glass layers, never as content.
3. Use system materials (SwiftUI glassEffect and related APIs) rather than custom blur where possible.
4. Match corner radii concentrically to the container and device.
5. Let tint come from content; add colour only for primary actions.
6. Test with Reduce Transparency and Increase Contrast settings.
7. Check legibility over the busiest content the app will show.

**It never:** glass used for content cards or large reading surfaces; stacked glass on glass; fixed tints that ignore content; sharp corners on floating controls.

**Starting colours:** `#ffffff` ground (light content ground) · `#000000` ink (label primary) · `#0088ff` accent (system blue) · `#e9e9eb` secondary (clear glass tint) · `#ff383c` signal (system red)  
**Typefaces:** SF Pro for body (free: Geist), Apple system face, dynamic type; SF Pro Rounded for display (free: Nunito), rounded variant suits soft glass controls  
**Proportions and system:** concentric radii: inner radius equals outer radius minus padding; 44pt minimum touch target; floating bars inset from screen edges; one glass layer per control group

| Palette | Type | Composition | Texture and material | Motifs | Motion |
| --- | --- | --- | --- | --- | --- |
| content-derived tints, clear and tinted glass, light and dark adaptive | SF Pro, large dynamic Lock Screen time | floating tab bars and toolbars, edge-to-edge content beneath controls, capsule-shaped controls | refractive glass, specular highlights, lensing | capsule buttons, layered glass icons, shrinking tab bar | liquid morphing of controls, light that moves with device tilt |

**Axes:** ornament 4 · geometry 6 · temperature 4 · time 9 · hand 1 · volume 5 · density 3  
**Mood:** fluid, premium, luminous, modern  
**Best for:** native Apple platform apps; media-forward apps; premium consumer products  
**Avoid for:** cross-platform apps imitating Apple on Android; text-heavy controls over busy imagery; low-end web where blur is costly  
**Prompt terms:** Apple Liquid Glass, iOS 26 interface, refractive glass UI, floating capsule tab bar, specular highlight glass button, visionOS glass panel  
**Clichés to avoid:** glass over glass over glass; unreadable label on photo background  
**Accessibility:** Text legibility over varied, moving content is the main risk; honour Reduce Transparency and Increase Contrast settings.  

**Influenced by:** [Glassmorphism](digital-ui.md#glassmorphism), [Aqua](digital-ui.md#aqua), [Frutiger Aero](digital-ui.md#frutiger-aero)  
**Related:** [Glassmorphism](digital-ui.md#glassmorphism), [Fluent Design System](digital-ui.md#fluent-design), [Neo-Frutiger Aero](digital-ui.md#neo-frutiger-aero)  
**Contrasts with:** [Flat Design](digital-ui.md#flat-design), [Neo-Brutalism](digital-ui.md#neo-brutalism), [Dark-Mode Terminal Aesthetic](digital-ui.md#dark-terminal), [Chinese seal carving](world-traditions.md#chinese-seal-carving)  
**Blends well with:** [Aurora Gradient](digital-ui.md#aurora-gradient), [Bento Grid](digital-ui.md#bento-grid), [Ethereal](digital-ui.md#ethereal)

**Blend treatments**

| With | This style supplies | The other supplies | Treatment | Ratio |
| --- | --- | --- | --- | --- |
| [Aurora Gradient](digital-ui.md#aurora-gradient) | refractive controls | colour field for refraction | aurora wallpaper or hero under glass controls | 60/40 with liquid glass as anchor |
| [Bento Grid](digital-ui.md#bento-grid) | floating glass navigation | content layout | bento content beneath floating glass bars; keep tiles opaque | 40/60 with bento as anchor |
| [Ethereal](digital-ui.md#ethereal) | glass controls | pale dreamy content | pale pearl imagery under clear glass | 50/50 |

Sources: [Apple introduces a delightful and elegant new software design (Apple Newsroom, 9 June 2025)](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/) · [Apple reveals major visual redesign at WWDC 2025 (TechRadar)](https://www.techradar.com/tech/apple-reveals-major-visual-redesign-for-ios-26-macos-26-and-more-at-wwdc-2025)
