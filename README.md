# Jake Randall

A Next.js redesign of [jakerandall.bio](https://jakerandall.bio/). The source was reconstructed from the public site and its published content. It uses standard Next.js defaults with all three pages pre-rendered.

## Run and test

Use Node 22 or 24 and npm. From this directory, run the following commands.

```sh
npm ci
npm run build
npm start
```

Open http://localhost:3000 and run `npm test` from another terminal. To test a different host or port, set `SITE_URL` to its base URL. Use `npm run dev` during development.

## Edit the site

- The homepage is in `app/page.js`. Keep `content/projects.json` in alphabetical order. Private entries display a lock and have no outbound link. For a public project, remove the private flag and add its public HTTPS URL and a short action label. The project symbols are in `components/marks.js`.
- Atlas and Node are private and appear only by name, symbol and description. Impasta points to the web playtest. Tacit points to its public sample. Scripture opens the illustrated reader.
- Professional and civic work is in `content/experience.json`. The seven essays, including the original titles, subtitles, dates and links from [Convergence](https://jakerandall.substack.com/archive), are in `content/essays.json`. Add new entries at the top of the file for the homepage, Writing page and search. Update navigation, the primary domain and contact links in `content/site.js`.
- Search runs locally in the browser. Open it with the magnifying glass, Command-K, Control-K or the slash key. Use the arrow keys to move through links and Escape to close.
- The original headshot, Inter variable font and font license are stored locally. The generated skiing scene and JR monogram were created for this design.

## Vercel

Choose the Next.js framework preset with this directory as the project root. Use the default Next.js build and output settings. No environment variables or database are required. The canonical URLs, sitemap and robots file target jakerandall.bio. Before replacing the live site, compare the preview with the original source and the project's redirects, analytics and domain settings. Those settings are outside this source package.
