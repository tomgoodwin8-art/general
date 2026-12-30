import { getCollection } from "astro:content";
import { site, SITE, NAME, EMAIL, HEALTH } from "../data/site";
const guides = (await getCollection("guides")).sort((a, b) => a.data.order - b.data.order);
export const GET = () => new Response(`# ${NAME}

> ${site.description}

## Services
${site.services.map((s) => `- [${s.heading}](${SITE}/services/${s.slug}/): ${s.lead}`).join("\n")}
${site.sectors ? `\n## Trades\n${site.sectors.map((s) => `- [${s.heading}](${SITE}/trades/${s.slug}/): ${s.lead}`).join("\n")}\n` : ""}
## Guides
${guides.map((g) => `- [${g.data.title}](${SITE}/guides/${g.id}/): ${g.data.lead}`).join("\n")}

## Common questions
${site.home.faq.map((f) => `- ${f.q} ${f.a.replace(/<[^>]+>/g, "")}`).join("\n")}

## Evidence and people
- ${site.home.workNote}
- [London Private Ultrasound case study](${HEALTH}/case-studies/london-private-ultrasound/): booking revenue grew 25% year on year (Source: London Private Ultrasound, December 2026). The clinic's founder is also Tom's business partner in another venture.
- [About Tom Goodwin](${SITE}/about/): in performance marketing since 2010. Not the author of Digital Darwinism.
- [Contact](${SITE}/contact/): ${EMAIL}
`);
