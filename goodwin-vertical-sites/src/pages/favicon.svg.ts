import { site } from "../data/site";
export const GET = () => new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><rect width="34" height="34" rx="9" fill="${site.theme.deep}"/>${site.mark.replace(/var\(--([a-z0-9-]+)\)/g, (_, k) => site.theme[k])}</svg>`, { headers: { "Content-Type": "image/svg+xml" } });
