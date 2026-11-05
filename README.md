# Yash Chauhan — Portfolio

Personal site for Yash Chauhan, software engineer in Vadodara, India.

## Stack

- **[Astro](https://astro.build)**: static site generation, zero client framework
- **Vanilla TypeScript**: one small inline script (clock, theme, chapter progress)
- **Plain CSS**: scoped Astro styles plus design tokens in `src/styles/global.css`
- **Fonts** via Fontsource: Newsreader (serif headings), Hanken Grotesk (body), Geist Mono (labels)
- **Images**: Astro's `astro:assets`, which generates responsive WebP at build time
- **Hosting**: Vercel

## Editing

All copy lives in `src/data/site.ts`. Photos live in `src/assets/photos/`.

```sh
npm install
npm run dev      # local dev server
npm run build    # static output in dist/
```

## Design notes

- Eight "chapters" with gentle `scroll-snap-type: y proximity` and story-style progress bars, for quick reels-like browsing without hijacking scroll
- Light, dark and system themes, respects `prefers-reduced-motion`
- Designed & built by an AI agent, with a little work from me.
