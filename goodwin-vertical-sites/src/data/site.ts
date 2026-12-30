import dental from "../sites/dental";
import vets from "../sites/vets";
import trades from "../sites/trades";
import care from "../sites/care";
import type { Site } from "../sites/types";

declare const __SITE_KEY__: "dental" | "vets" | "trades" | "care";
const sites: Record<string, Site> = { dental, vets, trades, care };

export const KEY = __SITE_KEY__;
export const site = sites[KEY];
export const SITE = `https://${site.domain}`;
export const NAME = site.name;
/** Public address for each site. Cloudflare Email Routing forwards it. */
export const EMAIL = `hello@${site.domain}`;
/** FormSubmit delivers the enquiry form to that address. */
export const FORM_URL = `https://formsubmit.co/${EMAIL}`;
export const CALL = "https://cal.eu/tom-goodwin-wpxjme";
export const HEALTH = "https://goodwinhealthcaremarketing.com";
export const PERSON = "https://tomgoodwin.london/#person";

/** Search engines and AI crawlers can index all four sites. Set to false to hide them. */
export const INDEXABLE = true;

export const faqSchema = (items: { q: string; a: string }[], id: string) => ({
  "@type": "FAQPage", "@id": id,
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replace(/<[^>]+>/g, "") } })),
});
