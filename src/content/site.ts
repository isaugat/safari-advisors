// All public-site content lives in this folder. Edit here (or ask an AI to) and redeploy.
import { services } from "./services";
import { industryItemsCards as industries } from "./industries";
import { posts } from "./posts";

export { services, industries, posts };

export const liveUrl = "https://safariadvisor.com.np";

export const site = {
  name: "Safari Advisor",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? liveUrl,
  tagline: "Chartered accountants and financial advisors for Nepal's growing businesses.",
  phone: "+977 9860104977",
  email: "info@safariadvisor.com.np",
  address: "Anamnagar, Kathmandu, Nepal",
  facebook: "https://www.facebook.com/safariadvisors",
  instagram: "https://www.instagram.com/safari_advisors/",
};

// False on staging and local copies.
export const isLive = site.url === liveUrl;

export const serviceLabels: Record<string, string> = {
  registration: "Business Registration",
  compliance: "Compliance",
  bookkeeping: "Bookkeeping",
  "tax-advisory": "Tax Advisory",
  "acquiring-loans": "Loans from BFIs",
  "raising-funds": "Raising Funds (PE/VC)",
  investor: "Investor Pitch Preparation",
  business: "Business Planning",
  "cost-revenue": "Cost & Revenue Audit",
  ipo: "IPO Readiness",
  global: "Global Expansion",
  "virtual-cfo": "Virtual CFO",
};

export const packages = [
  {
    title: "Startup Package",
    cta: "Launch now",
    image: "/illustrations/startup.svg",
    services: ["registration", "compliance", "bookkeeping", "tax-advisory"],
  },
  {
    title: "Scale Package",
    cta: "Scale up",
    image: "/illustrations/scale.svg",
    services: ["acquiring-loans", "raising-funds", "investor", "business"],
  },
  {
    title: "Enterprise Package",
    cta: "Let's make it big!",
    image: "/illustrations/enterprise.svg",
    services: ["ipo", "global", "virtual-cfo", "cost-revenue"],
  },
];

// Shown on Who we are. Update when the numbers change.
export const stats = [
  { value: "7+", label: "Active years" },
  { value: "100+", label: "Successful projects" },
  { value: "50+", label: "Happy clients" },
  { value: "14+", label: "Skilled professionals" },
];

export const team = [
  { name: "CA Gaurav Pokharel", role: "Executive Director & Co-founder", image: "/team.png" },
  { name: "CA Sujan Timalsina", role: "Executive Director & Co-founder", image: "/team1.png" },
];

// Only real, client-approved quotes. The section hides itself while this is empty.
export const testimonials: { highlight: string; title: string; quote: string; author: string; company: string; photo: string }[] = [
  {
    highlight: "Boosting Productivity",
    title: "and Ensuring Long-Term Success",
    quote:
      "Safari Advisor has been a game-changer for our business. Their expert advice, personalized service and commitment to our success have helped us reach new heights and secure our financial future.",
    author: "Bidish Acharya",
    company: "Drishtant Technologies",
    photo: "/testimonials/bidish-portrait.jpg",
  },
];

// Open roles. The careers page still takes general CVs while this is empty.
export const jobs: { slug: string; title: string; type: string; summary: string }[] = [];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const postBySlug = (slug: string) => posts.find((p) => slugify(p.title) === slug);
