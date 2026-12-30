// Redirect the Cloudflare Pages production hostname and www to the canonical domain,
// so search engines index one site, not three. Preview deployments
// (<hash>.tomgoodwin-london.pages.dev) are left alone.
const DUPLICATE_HOSTS = ["tomgoodwin-london.pages.dev", "www.tomgoodwin.london"];
const CANONICAL = "https://tomgoodwin.london";

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> => {
  const url = new URL(context.request.url);
  if (DUPLICATE_HOSTS.includes(url.hostname)) {
    return Response.redirect(`${CANONICAL}${url.pathname}${url.search}`, 301);
  }
  return context.next();
};
