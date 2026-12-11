# Yash Chauhan — Portfolio

Personal site for Yash Chauhan, a software engineer in Vadodara, India.

## Development

Use Node.js 22.23.4 or newer and npm.

```sh
npm install
npm run dev -- --background
npm run dev -- status
npm run dev -- logs
npm run dev -- stop
npm run build
```

Astro generates the static site in `dist/` for deployment to Vercel.

## Editing

- Edit profile details, links, projects and archive entries in `src/data/site.ts`.
- The About story and page layout live in `src/pages/index.astro`. Components cover navigation, the photo stack, project previews and the interactive demos.
- Photos live in `src/assets/photos/`. Astro generates responsive WebP variants at build time. Video files and their posters live in `public/media/`.
- Global styles and colour tokens live in `src/styles/global.css`. Fontsource supplies Newsreader for headings, Hanken Grotesk for body copy, Geist Mono for metadata and Caveat for handwritten notes.

## Design notes

The single page uses section links and native scrolling. The photo stack cycles through five captioned photos. Visitors can enlarge project videos and try a small interactive demo for each featured project. Videos play when visible and wait for user input when reduced motion is enabled. The site uses a dark theme regardless of the visitor’s system settings.

The GitHub chart counts public commits by `yc-codes` in Kept and Dhatu over 30 UTC days. It refreshes when the site builds and falls back to a dated snapshot in `src/data/githubActivity.ts` if GitHub is unavailable. The device demo uses a dated USD price sample.

Click the header monogram five times to see layout guides and viewport dimensions. Press Escape to leave developer mode.
