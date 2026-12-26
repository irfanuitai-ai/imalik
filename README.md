# Irfan Malik: personal website

A static site with no build step and no runtime dependencies.

- `index.html`: all content, metadata and structured data
- `css/site.css`: design tokens and styles, light and dark
- `js/site.js`: mobile menu, current-section marker, copy button
- `fonts/`: Archivo, self-hosted (SIL Open Font License, see `OFL.txt`)
- `vercel.json`: security and cache headers, applied only when hosted on Vercel

Preview locally:

```bash
python3 -m http.server 8000
```

Before going live, write the real address into the canonical link, social tags, structured data, `robots.txt` and `sitemap.xml`:

```bash
node tools/set-domain.mjs https://your-domain.com
```

The original page is the first commit in this repository.
