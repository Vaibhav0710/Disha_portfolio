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
    description:
      "Disha Kulmeti is a digital marketer in Pune working in social media management, content creation, reels and Meta Ads.",
    url: null,
  },
  contact: {
    email: "dishakulmeti@gmail.com",
    instagramHandle: "[@handle]",
    instagramUrl: "[instagram link]",
    linkedinUrl: "https://www.linkedin.com/in/disha-kulmeti-9aa894251",
    services: "Social media, content and Meta Ads",
  },
  hero: {
    title: ["Marketing", "Portfolio"],
    roles: "Social media · Content creation · Pune",
    metrics: [
      { value: "2", label: "Marketing internships" },
      { value: "8.9", label: "CGPA, BBA" },
      { value: "2025", label: "UNESCO Council event volunteer" },
    ],
  },
  about: {
    intro: [
      "Hi, I’m Disha, a digital marketing student in Pune with a knack for content creation, social media strategy and website structuring.",
      "I’ve managed social media for client brands in two internships, freelanced in digital media, and I’m looking to start my career in marketing.",
    ],
    notes: [
      {
        title: "why marketing",
        text: "It lets me use creativity and analytical thinking together: making the content, then studying the audience and the numbers to help a brand grow.",
      },
      {
        title: "on instagram",
        text: "I create my own posts and reels on Instagram, alongside the content I make for brands.",
      },
    ],
    portrait: "/images/portrait.jpg",
    portraitAlt: "Disha Kulmeti smiling, wearing a pinstripe blazer",
  },
  skills: {
    tools: [
      { name: "Instagram", caption: "Posts & reels" },
      { name: "Meta Ads", caption: "Campaigns" },
      { name: "Excel", caption: "Tracking (basics)" },
      { name: "Photoshop", caption: "Elements course" },
    ],
    disciplines: [
      { title: "Social media & content", text: "Strategy, calendars, captions, reels and content writing" },
      { title: "PPC & SEO", text: "Paid campaigns and search" },
      { title: "Email & analytics", text: "Email marketing, automation and performance tracking" },
      { title: "Brand & reputation", text: "Audience and competitor analysis, digital risk management" },
    ],
    highlights: [
      { title: "BBA", text: "Symbiosis Skills and Professional University · 2024–2026 · CGPA 8.9" },
      { title: "University fest", text: "Organised a departmental fest, from planning to execution" },
      { title: "Freelance & events", text: "Content and social media freelancing; photo and video for college events" },
    ],
    courses: [
      "Target audience, HP LIFE (2025)",
      "The Complete Digital Advertising Course (2025)",
      "Adobe Photoshop Elements mastery (2025)",
      "Strategy Formulation (2026)",
      "Introduction to MS Excel (2024)",
      "Indian Knowledge System (2025)",
    ],
    languages: ["English (fluent)", "Hindi (fluent)"],
  },
  ticker: ["Content", "Campaigns", "Instagram", "Reels", "Meta Ads", "SEO"],
  work: {
    intro: "Two internships and a volunteer role, covering social media, content and paid campaigns.",
    madeFor: ["Elevare Interiors", "UNESCO Council event", "College events", "My own Instagram"],
    caseStudies: [
      {
        id: "krevo-digital",
        category: "paid",
        tag: "Social & paid ads",
        title: "Krevo Digital",
        summary: "Social media and Meta Ads for Elevare Interiors on Instagram and Facebook.",
        image: null,
        imageAlt: "[Describe the image]",
        period: "Jun–Aug 2026",
        role: "Social Media Manager & Brand Analyst Intern",
        work: [
          "Managed social media for Elevare Interiors across Instagram and Facebook.",
          "Developed content calendars, brand strategies and marketing creatives.",
          "Managed Meta Ads campaigns and analysed the audience and competitors.",
          "Edited promotional reels and kept brand communication consistent.",
        ],
        outcome: null,
      },
      {
        id: "social-imli",
        category: "social",
        tag: "Social media",
        title: "Social Imli",
        summary: "Social media, content calendars and reels for multiple client accounts.",
        image: null,
        imageAlt: "[Describe the image]",
        period: "Jun–Aug 2025",
        role: "Social Media Manager & Audience Analyst Intern",
        work: [
          "Managed social media for multiple client accounts and carried out content strategies.",
          "Analysed audiences and competitors to improve content performance.",
          "Created content calendars and captions, and edited reels for digital campaigns.",
          "Tracked content performance and managed publishing with Excel and AI tools.",
        ],
        outcome: null,
      },
      {
        id: "unesco-council-event",
        category: "social",
        tag: "Volunteering",
        title: "UNESCO Council event",
        summary: "Social media promotion and content creation for the event.",
        image: null,
        imageAlt: "[Describe the image]",
        period: "2025",
        role: "Volunteer, Digital Marketing Team",
        work: ["Supported social media promotions for the event.", "Helped create content for the event."],
        outcome: null,
      },
    ],
  },
  packages: { intro: "", items: [] },
  enquiry: {
    topics: ["Social media management", "Content & reels", "Meta Ads", "A job or internship", "Something else"],
    callWindows: ["Weekday morning", "Weekday afternoon", "Weekday evening"],
    budgets: ["Not sure yet", "I have a fixed budget", "Open to suggestions"],
  },
};
