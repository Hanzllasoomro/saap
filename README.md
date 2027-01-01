# Saap

[Live site](https://hanzllasoomro.github.io/saap/) · [Hanzlla Soomro](https://github.com/Hanzllasoomro)

The Next.js App Router statically renders the three Saap home layouts, twelve inner page layouts and two additional journal articles. The layouts retain the WebTend template styling and browser plugins. The dashboard artwork illustrates sample data. Pricing is illustrative.

## Develop

Use Node.js 24, then run `npm ci` and `npm run dev`. Run `npm run check` for TypeScript.

- Edit routes in `app/`, shared sections in `components/sections.tsx`, articles in `components/Article.tsx`, search terms in `components/search.json` and contact links in `components/site.ts`.
- Theme files are under `public/assets/`. Site overrides are in `public/assets/css/site.css`. The original icon authors are credited in `public/credits.html`.
- Contact, comment and newsletter forms prepare an email. Visitors send it from their own mail app. No messages or subscribers are stored by the site.

## Publish

Push to `main` to rebuild and publish through GitHub Actions. The workflow uses the repository name for the project prefix. A separate repository can reuse the workflow with Pages set to GitHub Actions. Each project has its own URL under the account.

For a local production check in PowerShell, set `$env:NEXT_PUBLIC_BASE_PATH='/saap'`, run `npm run build`, then run `npm test` with Google Chrome installed. The test starts a temporary server for `out/` and checks both desktop and phone layouts.

