// Redirect the Cloudflare Pages production hostname to the canonical domain,
// so search engines index one site, not two. Preview deployments
// (<hash>.tomgoodwin-london.pages.dev) are left alone.
const PAGES_HOST = "tomgoodwin-london.pages.dev";
const CANONICAL = "https://tomgoodwin.london";

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> => {
  const url = new URL(context.request.url);
  if (url.hostname === PAGES_HOST) {
    return Response.redirect(`${CANONICAL}${url.pathname}${url.search}`, 301);
  }
  return context.next();
};
