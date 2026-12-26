# atticuswhite.com

Personal site, built with [Astro](https://astro.build). Pushing to `master` deploys to GitHub Pages.

## Preview locally

You need Node 22.23.4 or newer, which Astro requires (`nvm use` reads `.nvmrc`).

```bash
npm install
npm run dev
```

Then open http://localhost:4321. The page reloads as you edit.

To check the production build exactly as it will deploy:

```bash
npm run build
npm run preview
```

## Where things live

- `src/data/site.ts`: everything on the home page (bio links, work, projects, products, socials).
- `src/pages/index.astro`: the home page layout.
- `src/content/blog/`: old blog posts as MDX. Their URLs stay at `/blog/<file-name>/`.
- `public/images/site/`: headshot, logos and product images. `public/static/` keeps the old image paths the blog posts use.

Google Analytics loads only when `PUBLIC_GOOGLE_ANALYTICS_ID` is set. The deploy workflow fills it from the `GOOGLE_ANALYTICS_ID` repository secret.
