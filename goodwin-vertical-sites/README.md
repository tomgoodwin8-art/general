# Goodwin vertical sites

One Astro template, four websites, each served by its own Cloudflare Worker.

| Key | Site | Copy and colours | Guides |
|---|---|---|---|
| dental | goodwindentalmarketing.com | `src/sites/dental.ts` | `src/content/dental` |
| vets | goodwinvetmarketing.com | `src/sites/vets.ts` | `src/content/vets` |
| trades | goodwintradesmarketing.com | `src/sites/trades.ts` | `src/content/trades` |
| care | goodwincarehomemarketing.com | `src/sites/care.ts` | `src/content/care` |

- Pushing to the `goodwin-vertical-sites` branch builds and deploys all four.
- Build one site locally: `SITE_KEY=vets npm run build:one`. Build all: `npm run build`.
- Search engines can index the sites. To hide them, set `INDEXABLE` in `src/data/site.ts` to `false`.
- Each site uses its own hello@ address. Cloudflare Email Routing forwards it, and FormSubmit delivers the form to it.
