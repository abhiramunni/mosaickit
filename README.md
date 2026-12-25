# MosaicKit — Count Tiles Before You Crack Them

A free, single-page mosaic planning companion. Measure a surface, pick a tile size, grout gap and palette, and get tiles to buy, mesh sheets, grout and adhesive weights, a per-colour shopping split and an honest rupee total — with a live preview wall drawn to your proportions.

**Live:** https://abhiramunni.github.io/mosaickit/

## Features
- Bench calculator: width/height, tile size, grout gap, pattern (grid / brick +5% / diagonal +15%), breakage allowance, editable prices
- 6 project presets (name board, coaster, mirror frame, backsplash, tabletop, stepping stone)
- Live mosaic wall preview in your palette and grout colour, drawn to real proportions
- Per-colour tile split, mesh-sheet count (30x30 cm), grout + adhesive kg, cost and cost per sq ft
- 4 warm palettes (Terracotta Dusk, Bronze & Ivory, Amber Honey, Espresso Cream) and 4 grout colours with plain-words advice
- Project shelf (save/load/delete, sample projects), 8-step making checklist, 6-question quiz with saved best, 6 guides
- Copy shopping list, two-tap erase, cinematic tile intro (tap to skip, quick on return), 3-step onboarding coach
- Warm editorial design (ivory, espresso, bronze, terracotta), Fraunces + Inter, Ken Burns photography, left-rail layout

## Tech
One `index.html` plus two WebP photos. No backend, no signup, no tracking. Data lives only in your browser's localStorage (`mosaickit_v1`).

## Honest note
Counts assume square tiles on a flat rectangle. Grout maths assumes 4 mm tile thickness and ~1.6 g/cm3 grout density; adhesive at roughly 3 kg/m2. Prices are indicative Indian retail rates; your market will differ. Always buy 10% extra and keep leftovers for repairs.

## QA
`node qa-test.js` — 47 headless jsdom assertions, hand-verified maths (60x40 cm, 2 cm tiles, 3 mm grout = 27x18 = 486 laid, buy 535, 0.37 kg grout, Rs 3,358 total at default prices; coaster preset buys 90).
