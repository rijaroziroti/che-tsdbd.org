# cheatsoncehuman.org - Once Human Cheats

Repository: `cheatsoncehuman.org`

Storefront for Once Human on Windows PC: product information, guides, reviews, and availability updates.

- **Domain:** [cheatsoncehuman.org](https://cheatsoncehuman.org)
- **Local dev:** `npm install` then `npm run dev` at [http://localhost:4321/](http://localhost:4321/)
- **Production build:** `npm run build` creates static output in `dist/`
- **QA:** `npm run qa:full` runs the build and SEO/indexing checks

Stack: Astro 7, Tailwind, Cloudflare Workers (`wrangler deploy`). See [docs/DEPLOY.md](docs/DEPLOY.md).

## Submission / zip size (100 MB limit)

Before uploading the project folder:

1. Run `npm run submission:check` to verify no submitted file exceeds 100 MB and the total is under 100 MB. The check excludes `node_modules`, `dist`, `.astro`, and `.git`.
2. Do not include `node_modules/` or `dist/` in classroom or host uploads; reviewers can run `npm install` and `npm run build` locally.
3. Shipped favicons and logos are under `public/`.
