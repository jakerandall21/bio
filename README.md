# Jake Randall

A Next.js redesign of [jakerandall.bio](https://jakerandall.bio/). The source was reconstructed from the public site and its published content. It uses standard Next.js defaults with all pages pre-rendered.

## Run and test

Use Node 22 or 24 and npm. From this directory, run the following commands.

```sh
npm ci
npm run build
npm start
```

Open http://localhost:3000 and run `npm test` from another terminal. To test a different host or port, set `SITE_URL` to its base URL. Use `npm run dev` during development.

## Edit the site

- The homepage is in `app/page.js`. Keep `content/projects.json` in alphabetical order. Each entry supplies the index, search, a page at `/projects/[slug]`, and the sitemap. Give it a short description, the story behind it, an action and a URL. The project symbols are in `components/marks.js`.
- The screenshot viewer uses desktop and phone captures from `public/assets/projects/{slug}.webp` and `{slug}-mobile.webp`. Capture both views at double resolution for high-density screens. The Node demo is a standalone illustration with fictional data. Keep all private app data and credentials out of this repo.
- Professional and civic work is in `content/experience.json`. Update navigation, the primary domain and contact links in `content/site.js`.
- The homepage shows the three most recent public essays. Writing highlights the first essay and groups the full index by year. The [Convergence feed](https://jakerandall.substack.com/feed) supplies new posts for both pages and search. The server checks for updates on visits after an hour, so the first reader may see the previous version while it refreshes.
- `lib/publication.mjs` reads public post metadata, drops tracking parameters and only accepts links within the publication. It also checks the public archive if the feed is unavailable or full. `app/library.js` caches successful results. `content/essays.json` preserves the original seven articles and takes precedence for matching links. If a cold start cannot reach either source, the page still renders from that file. To check which source was used, inspect the `data-publication` attribute on the Writing page.
- Search runs locally in the browser. Open it with the magnifying glass, Command-K, Control-K or the slash key. Use the arrow keys to move through links and Escape to close.
- The original headshot, Inter variable font and font license are stored locally. The generated skiing scene, original essay illustration and JR monogram were created for this design.
- Sharing uses the route titles and descriptions in `app/metadata.js` and the page files. To update the cards, serve `design/share.html` locally with the project root as the web root. Export each article at 1200 × 630 as `public/assets/share-{article-id}.jpg`. Keep important details inside the central square for narrow thumbnails.

## Design

Use the shared values in `app/style.css` for margins, section spacing, text colors and motion. The header, headings, lists and footer use a single centered column. The panorama spans the screen. Inter sets the type throughout, with red borrowed from the ski jacket for the active page, focus and hover details.

On phones, stack descriptions under their titles and keep each linked row tappable. Use the same project and essay components for new entries. Keep motion optional and test with reduced motion, touch and a keyboard.

## Publishing

Push or merge changes to `main` in [jakerandall21/bio](https://github.com/jakerandall21/bio). Vercel builds the site and automatically publishes successful builds to [jakerandall.bio](https://jakerandall.bio/). If a build fails, the previous version stays live. Check the Vercel status on the GitHub commit for details.

The Vercel project is `jake-randall-bio`. It uses the Next.js preset with the repository root and default build settings. The site needs no environment variables or database.
