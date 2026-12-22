# Fonts

## `ibm-plex-sans-arrows-wght-normal.woff2`

An arrows-only subset (U+2190–2199: ← ↑ → ↓ ↔ ↕ ↖ ↗ ↘ ↙) of IBM Plex Sans,
the same font as the rest of the site. Fontsource's latin and latin-ext
subsets don't include the arrows block, so the external-link ↗ and the
"← Section" back links would otherwise fall back to a system font.

It is registered in `astro.config.mjs` as a second variant of
"IBM Plex Sans Variable" with `unicode-range: U+2190-2199`, so browsers only
fetch it on pages that show one of these arrows, and it is not preloaded.

- Source: [google/fonts](https://github.com/google/fonts) at commit
  `8409f033cd7dee08914990602f0df5f5e70e0c14`,
  `ofl/ibmplexsans/IBMPlexSans[wdth,wght].ttf` (version 3.201, SHA-256
  `3b031aa4216174205bd8471f88a49b91f093169e9e87bd5262242bc5967fe2e3`).
- The `wght` axis (100–700) is kept. `wdth` is pinned to 100, the width the
  site uses.
- Licence: SIL Open Font License 1.1, see [`OFL.txt`](./OFL.txt).

To rebuild it (with `pip install fonttools brotli`):

```sh
fonttools varLib.instancer "IBMPlexSans[wdth,wght].ttf" wdth=100 -o plex-wdth100.ttf
pyftsubset plex-wdth100.ttf --unicodes=U+2190-2199 --flavor=woff2 \
  --layout-features='*' --no-hinting --desubroutinize \
  --output-file=ibm-plex-sans-arrows-wght-normal.woff2
```
