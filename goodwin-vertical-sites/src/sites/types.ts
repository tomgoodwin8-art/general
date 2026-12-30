export type QA = { q: string; a: string };
export type Row = { name: string; text: string; tags: string[] };
export type Service = { slug: string; name: string; heading: string; card: string; lead: string; icon: string; work: Row[]; faq: QA[] };
export type Sector = { slug: string; name: string; heading: string; lead: string; search: string; points: [string, string][]; faq: QA[] };
export type Site = {
  domain: string; name: string; descriptor: string; description: string; footer: string; knows: string[];
  theme: Record<string, string>; mark: string;
  art: { label: string; scene: string; title: string; sub: string; cta: string; chart: string; ok: string; okSub: string; slots: string[] };
  home: {
    title: string; h1: string; lead: string; second: [string, string];
    trust: string; logos: string[];
    shift: { h: string; lead: string; steps: [string, string, string][]; end: string };
    stats: { h: string; items: { v: string; t: string; s: string; u?: string }[]; note: string };
    servicesH: string; workNote: string;
    rules: { nav: string; h: string; lead: string; guide: [string, string]; pts: [string, string][]; panel: string; checks: [string, string, boolean][] };
    models: { h: string; items: [string, string, string][]; note: string };
    faq: QA[];
  };
  steps: [string, string][];
  close: { h: string; lead: string };
  about: { lead: string; whyH: string; why: string[] };
  contact: { lead: string; description: string; company: string; message: string; budgets: string[]; bring: string; other: QA; next: string };
  guides: { h: string; lead: string; description: string };
  privacy: string;
  services: Service[]; sectorsH?: string; sectors?: Sector[];
};
