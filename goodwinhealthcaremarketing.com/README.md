# goodwinhealthcaremarketing.com

Astro site, served by a Cloudflare Worker. Pushing to the `goodwin-healthcare-marketing` branch builds and deploys it.

- Service copy and settings: `src/data/site.ts`
- Pages: `src/pages`. Colours and layout: `src/styles/global.css`
- Search engines can index the site. To hide it, set `INDEXABLE` in `src/data/site.ts` to `false`.
- Contact address and enquiry form: `EMAIL` and `FORM_URL` in `src/data/site.ts`.
