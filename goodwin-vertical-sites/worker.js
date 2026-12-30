// Send www and http to the main https address, then serve the built site.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isWww = url.hostname.startsWith("www.");
    if (isWww || url.protocol === "http:") {
      if (isWww) url.hostname = url.hostname.slice(4);
      url.protocol = "https:";
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
