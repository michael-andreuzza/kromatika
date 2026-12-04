# Changelog

## 2.1.0 — 2026-12-04

### New

- **Dark scales.** Every scale has a dark counterpart, `{scale}-dark`
  (`--kr-blue-dark-500`, `colors.blueDark`, `bg-blue-dark-500`), in every
  format. The same step keeps the same role on a dark page: 50 is the
  subtlest background and 900 the strongest text, and 600–900 pass AA on 50
  in every scale, light or dark. Dark scales are derived from the light ones
  in `build.mjs`, so editing `colors.json` updates both.
- **Adaptive colors.** `colors.adaptive.css` has the same variable names as
  `colors.css` and switches them to the dark scales with the system theme or
  `data-theme="dark"`, so `var(--kr-blue-100)` is a subtle blue background in
  both modes. `tailwind-adaptive.css` does the same for Tailwind v4 utilities.

Nothing existing changed: light scales, `theme.css` and every 2.0 export are
the same.

## 2.0.0 — 2026-09-02

A ground-up rebuild. Every distributed file is now generated from a single
source of truth, and the palette itself has been tuned.

### Palette

- Every scale sits on a shared OKLCH lightness curve: 13 chromatic scales on
  one curve, the three near-neutrals (charcoal, metal, haiti) on a wider one
  that reaches nearly black. Hue and chroma per shade are unchanged from 1.x.
  See "How the shades are tuned" in the README.
- `colors.json` stores `oklch()` values instead of hex, so retuning is exact
  and repeatable. Hex is derived at build time with chroma clipped into sRGB.

### New

- **Contrast data.** WCAG 2 ratios against white and black for all 160
  shades, and the text color that passes best: `--kr-on-{scale}-{shade}` in
  CSS, `on` and `contrast` exports in JS, and the full table in `CONTRAST.md`.
- **Semantic theme.** `theme.css` maps `background`, `foreground`, `muted`,
  `muted-foreground`, `border`, `accent`, `accent-foreground`, `success`,
  `warning`, `danger` onto the palette, follows the system theme, and can be
  forced with `data-theme`. Every pairing passes AA.
- **Tailwind v4 semantic utilities.** `tailwind-theme.css` exposes the theme
  as `bg-background`, `text-muted-foreground`, `border-border`, etc.
- **W3C Design Tokens.** `tokens.json` for Figma Variables, Tokens Studio and
  Style Dictionary.
- **Wide gamut.** `colors.oklch.css` — the same variables as `oklch()` with
  hex fallbacks, so vivid shades use the full P3 gamut where available.
- **ESM and types.** `index.mjs` with named exports and `index.d.ts`, plus a
  proper `exports` map.
- **Tests.** `npm test` verifies generated files are fresh, every shade is on
  its curve, and every theme pairing passes AA. Runs in CI and before
  publishing.

### Breaking

- JS scales are objects keyed by shade, not arrays: `colors.charcoal[5]` →
  `colors.charcoal[500]`.
- CommonJS exports `{ colors, on, contrast }` instead of the bare palette.
- Tailwind color names are kebab-case: `blueBerry` → `blue-berry`,
  `persianGreen` → `persian-green`, `pastelGreen` → `pastel-green`.
- `tailwind-css-v4` is now `tailwind.css`, wrapped in `@theme`, with white
  and black included and corrected charcoal values.
- `colors.json` lost its `{ "kromatika": [...] }` wrapper and now holds
  `oklch()` values; use `tokens.json` for hex in JSON.
- Hex values have shifted slightly across the board due to the lightness
  tuning. The middle of carrot and the dark end of metal move the most.

## 1.x

Initial releases: 16 scales in CSS, SCSS, LESS, Stylus, YAML, JSON, JS and
Tailwind formats.
