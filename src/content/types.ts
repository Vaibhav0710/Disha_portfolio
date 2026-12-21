export type Metric = { value: string; label: string };
export type TextBlock = { title: string; text: string };
export type Tool = { name: string; caption: string };
export type WorkCategory = "paid" | "social" | "seo";

export type CaseStudy = {
  id: string;
  category: WorkCategory;
  tag: string;
  title: string;
  summary: string;
  /** Path under public/, e.g. "/images/work-one.jpg". Null shows a labelled placeholder. */
  image: string | null;
  imageAlt: string;
  result: string;
  challenge: string;
  strategy: string;
  outcome: string;
};

export type ServicePackage = {
  id: string;
  label: string;
  name: string;
  price: string;
  period: string;
  description: string;
  cta: string;
  featured: boolean;
};

export type SiteContent = {
  /** Keep false until every placeholder is replaced: it hides the site from search engines. */
  published: boolean;
  name: string;
  firstName: string;
  tagline: string;
  seo: { title: string; description: string; url: string | null };
  contact: { email: string; instagramHandle: string; instagramUrl: string; services: string };
  hero: { title: [string, string]; roles: string; metrics: Metric[] };
  about: {
    intro: string[];
    notes: TextBlock[];
    portrait: string | null;
    portraitAlt: string;
  };
  skills: { tools: Tool[]; disciplines: TextBlock[]; highlights: TextBlock[] };
  ticker: string[];
  work: { intro: string; creatingFor: string[]; caseStudies: CaseStudy[] };
  packages: { intro: string; items: ServicePackage[] };
  enquiry: { callWindows: string[]; budgets: string[] };
};
