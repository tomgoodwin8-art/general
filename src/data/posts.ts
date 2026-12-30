/**
 * A post is live once its pubDate has arrived and it isn't a draft.
 * The site is static, so scheduled posts appear at the next daily build
 * (see the cron in .github/workflows/deploy-cloudflare.yml).
 * Set PREVIEW_POSTS=1 to include scheduled posts in a local build.
 */
export function isLive(post: { data: { draft: boolean; pubDate: Date } }): boolean {
  if (post.data.draft) return false;
  return Boolean(process.env.PREVIEW_POSTS) || post.data.pubDate.valueOf() <= Date.now();
}
