import { defineConfig, fontProviders } from "astro/config"
import tailwindcss from "@tailwindcss/vite"
import icon from "astro-icon"
import mdx from "@astrojs/mdx"
import { unified } from "@astrojs/markdown-remark"
import rehypeHighlight from "rehype-highlight"

export default defineConfig({
  site: "https://rathes.me",
  integrations: [icon(), mdx()],
  // The site's URL convention is flat and without trailing slashes.
  trailingSlash: "never",
  build: {
    format: "file",
  },
  // IBM Plex Sans ships with the site instead of coming from
  // fonts.googleapis.com, so no third-party stylesheet sits in front of the
  // first paint. The file comes from the @fontsource-variable/ibm-plex-sans
  // package, which keeps the build offline and reproducible, and the variable
  // font serves every weight the site uses from one request. Only the latin
  // subset is declared -- nothing in the content reaches into latin-ext, and
  // the glyphs that go past both (Tamil, hiragana, box drawing) fall back to a
  // system font either way. The arrows are the exception, see below.
  fonts: [
    {
      name: "IBM Plex Sans Variable",
      cssVariable: "--font-plex",
      provider: fontProviders.local(),
      display: "swap",
      options: {
        variants: [
          {
            weight: "100 700",
            style: "normal",
            src: [
              "@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2",
            ],
          },
          // Fontsource's subsets leave out the arrows block, so ← and ↗ come
          // from a tiny arrows-only subset of the same font (see
          // src/assets/fonts/README.md). Its unicode-range means browsers only
          // fetch it on pages that show an arrow.
          {
            weight: "100 700",
            style: "normal",
            unicodeRange: ["U+2190-2199"],
            src: ["./src/assets/fonts/ibm-plex-sans-arrows-wght-normal.woff2"],
          },
        ],
      },
    },
  ],
  markdown: {
    // The posts are rendered through the same remark/rehype pipeline the Next
    // site used, so the generated markup keeps matching what globals.css
    // styles -- rehype-highlight's hljs class names in particular.
    // Astro's own Shiki highlighting stays off; rehype-highlight below does
    // the job instead.
    syntaxHighlight: false,
    processor: unified({
      // The Next pipeline left quotes and dashes as written.
      smartypants: false,
      rehypePlugins: [rehypeHighlight],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // The reading/writing search scripts are a few hundred bytes each, well
      // under Vite's default 4kB inline threshold, so Astro would otherwise
      // bundle them straight into the page as an inline <script> -- which a
      // strict CSP script-src can't allow without 'unsafe-inline' or a
      // content hash that breaks on every minifier-output change. Disabling
      // the threshold keeps them as external, hashed /_astro/*.js files that
      // 'self' already covers.
      assetsInlineLimit: 0,
    },
  },
})
