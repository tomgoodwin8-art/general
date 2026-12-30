import { getCollection } from "astro:content";
import { SITE, NAME, DESCRIPTION, services } from "../data/site";
const guides = (await getCollection("guides")).sort((a, b) => a.data.order - b.data.order);
export const GET = () => new Response(`# ${NAME}

> ${DESCRIPTION}

## Services
${services.map((s) => `- [${s.heading}](${SITE}/services/${s.slug}/): ${s.lead}`).join("\n")}

## Guides
${guides.map((g) => `- [${g.data.title}](${SITE}/guides/${g.id}/): ${g.data.description}`).join("\n")}

## Evidence and people
- [London Private Ultrasound case study](${SITE}/case-studies/london-private-ultrasound/): booking revenue grew 25% year on year (Source: London Private Ultrasound, December 2026). The clinic's founder is also Tom's business partner in another venture.
- [About Tom Goodwin](${SITE}/about/): in performance marketing since 2010. Not the author of Digital Darwinism.
- [Contact](${SITE}/contact/)
`);
