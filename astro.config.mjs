import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const SITE_URL = 'https://tomgoodwin.london';

/** Map a site path to the source files that produce it. */
function sourcesFor(pathname) {
  const p = pathname.replace(/^\/|\/$/g, '');
  const [section, id] = p.split('/');
  if (section === 'blog' && id) return [`src/content/posts/${id}.mdx`];
  if (section === 'case-studies' && id) return [`src/content/case-studies/${id}.mdx`];
  if (section === 'speaking' && id) return [`src/content/talks/${id}.md`];
  if (p === '') return ['src/pages/index.astro'];
  return [`src/pages/${p}.astro`, `src/pages/${p}/index.astro`];
}

/** Last commit date of a page's source, or undefined if unknown. */
function lastModified(url) {
  const file = sourcesFor(new URL(url).pathname).find((f) => existsSync(f));
  if (!file) return undefined;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      encoding: 'utf8',
    }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}

// Hidden pages are indexed + sitemapped but excluded from nav (brief §3).
// They remain in the sitemap; only nav/homepage exclude them.
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const lastmod = lastModified(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
