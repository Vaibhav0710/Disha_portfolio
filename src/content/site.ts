import type { SiteContent } from "./types";

/**
 * All text, numbers and image paths on the site.
 * Anything in [square brackets] is a placeholder waiting for the client's real details.
 */
export const site: SiteContent = {
  published: false,
  name: "Disha Kulmeti",
  firstName: "Disha",
  tagline: "Digital marketing",
  seo: {
    title: "Disha Kulmeti | Marketing Portfolio",
    description: "[One or two sentences on who Disha is and what she offers, for search results.]",
    url: null,
  },
  contact: {
    email: "[email address]",
    instagramHandle: "[@handle]",
    instagramUrl: "[instagram link]",
    services: "[main services]",
  },
  hero: {
    title: ["Marketing", "Portfolio"],
    roles: "[Role one] · [Role two]",
    metrics: [
      { value: "[00]", label: "[First number]" },
      { value: "[00]", label: "[Second number]" },
      { value: "[00]", label: "[Third number]" },
    ],
  },
  about: {
    intro: [
      "Hi, I’m Disha. [One or two sentences: who you are and what you do.]",
      "[A second short paragraph: the kinds of work you enjoy and do most.]",
    ],
    notes: [
      { title: "why marketing", text: "[Two or three sentences on what you love about marketing.]" },
      { title: "on instagram", text: "[Two or three sentences on your own content and audience.]" },
    ],
    portrait: null,
    portraitAlt: "Portrait of Disha Kulmeti",
  },
  skills: {
    tools: [
      { name: "[Tool 1]", caption: "[Used for]" },
      { name: "[Tool 2]", caption: "[Used for]" },
      { name: "[Tool 3]", caption: "[Used for]" },
      { name: "[Tool 4]", caption: "[Used for]" },
    ],
    disciplines: [
      { title: "[Skill area 1]", text: "[What it covers]" },
      { title: "[Skill area 2]", text: "[What it covers]" },
      { title: "[Skill area 3]", text: "[What it covers]" },
    ],
    highlights: [
      { title: "[Highlight 1]", text: "[Role, company or achievement]" },
      { title: "[Highlight 2]", text: "[Role, company or achievement]" },
      { title: "[Highlight 3]", text: "[Role, company or achievement]" },
    ],
  },
  ticker: ["Content", "Campaigns", "Instagram", "Reels", "Paid ads", "SEO"],
  work: {
    intro: "[One sentence introducing the selected work.]",
    creatingFor: ["[Brand or topic 1]", "[Brand or topic 2]", "[Brand or topic 3]"],
    caseStudies: [
      {
        id: "project-one",
        category: "paid",
        tag: "Paid ads",
        title: "[Project one]",
        summary: "[One line: what was done and for whom.]",
        image: null,
        imageAlt: "[Describe the image]",
        result: "[Key result]",
        challenge: "[What the brand needed or was struggling with.]",
        strategy: "[What you did, step by step.]",
        outcome: "[What changed, with real numbers.]",
      },
      {
        id: "project-two",
        category: "social",
        tag: "Social & UGC",
        title: "[Project two]",
        summary: "[One line: what was done and for whom.]",
        image: null,
        imageAlt: "[Describe the image]",
        result: "[Key result]",
        challenge: "[What the brand needed or was struggling with.]",
        strategy: "[What you did, step by step.]",
        outcome: "[What changed, with real numbers.]",
      },
      {
        id: "project-three",
        category: "seo",
        tag: "SEO & growth",
        title: "[Project three]",
        summary: "[One line: what was done and for whom.]",
        image: null,
        imageAlt: "[Describe the image]",
        result: "[Key result]",
        challenge: "[What the brand needed or was struggling with.]",
        strategy: "[What you did, step by step.]",
        outcome: "[What changed, with real numbers.]",
      },
    ],
  },
  packages: {
    intro: "[One sentence on how people can work with you.]",
    items: [
      {
        id: "package-one",
        label: "[Type or length]",
        name: "[Package one]",
        price: "[Price]",
        period: "[one-time]",
        description: "[What is included.]",
        cta: "Choose this package",
        featured: false,
      },
      {
        id: "package-two",
        label: "[Type or length]",
        name: "[Package two]",
        price: "[Price]",
        period: "[/ month]",
        description: "[What is included.]",
        cta: "Choose this package",
        featured: true,
      },
      {
        id: "package-three",
        label: "[Type or length]",
        name: "[Package three]",
        price: "[Price]",
        period: "[/ month]",
        description: "[What is included.]",
        cta: "Choose this package",
        featured: false,
      },
    ],
  },
  enquiry: {
    callWindows: ["Weekday morning", "Weekday afternoon", "Weekday evening"],
    budgets: ["Not sure yet", "[Budget range 1]", "[Budget range 2]"],
  },
};
