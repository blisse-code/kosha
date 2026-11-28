# Colour vision

About 1 in 12 men and 1 in 200 women of northern European descent have a red-green colour-vision deficiency. Rates vary between populations, but every audience of any size includes people who see colour differently.

| Type | What changes | Common clash |
|---|---|---|
| Protan (red-weak) | Reds look darker and closer to green and brown | Error red against success green; red text that is too dark |
| Deutan (green-weak, the most common) | Greens and reds converge | Red and green status, heat maps |
| Tritan (blue-yellow, rare) | Blues and greens converge, as do yellows and pinks | Info blue against success green |

## How the tool checks

`palette cvd` and every palette build:
1. simulate each colour with the Machado, Oliveira and Fernandes (2009) matrices at full severity;
2. measure the OKLab distance between every pair of meaningful colours, both as normally seen and as simulated;
3. flag pairs that are distinct to typical vision but collapse under a simulation.

## What to do about a clash

- Never let colour be the only signal (WCAG 1.4.1, Use of Color). Add an icon, a word, a pattern, or a position.
- Separate the pair by lightness as well as hue. A light green against a dark red survives most deficiencies.
- In charts, label series directly instead of relying on a legend, and vary marker shapes or dash patterns.
- Blue and orange is the most robust two-colour contrast for data.
