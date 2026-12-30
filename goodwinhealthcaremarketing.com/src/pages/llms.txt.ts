import { SITE, NAME, DESCRIPTION, services } from "../data/site";
export const GET = () => new Response(`# ${NAME}

> ${DESCRIPTION}

## Services
${services.map((s) => `- [${s.heading}](${SITE}/services/${s.slug}/): ${s.lead}`).join("\n")}

## Evidence and people
- [London Private Ultrasound case study](${SITE}/case-studies/london-private-ultrasound/): booking revenue grew 25% year on year (Source: London Private Ultrasound, December 2026). The clinic's founder is also Tom's business partner in another venture.
- [About Tom Goodwin](${SITE}/about/): in performance marketing since 2010. Not the author of Digital Darwinism.
- [Contact](${SITE}/contact/)
`);
