import { Scale, type LucideIcon } from "lucide-react";

export type ProcessStep = {
  title: string;
  description: string;
};

export type ProjectMockup = {
  brand: string;
  navTone: "dark" | "light";
  navItems: string[];
  headline: string;
  tagline?: string;
  cta: string;
  ctaTone: "crimson" | "violet";
  bodyTone: "warm" | "dark" | "slate";
};

export type Project = {
  slug: string;
  kind: "website" | "election" | "product";
  name: string;
  website?: string;
  /** Without an image, a branded cover is drawn from logo or icon. */
  image?: string;
  imageAlt?: string;
  /** Which part of the image to keep when cropped. Defaults to "top". */
  imagePosition?: string;
  logo?: { src: string; width: number; height: number };
  icon?: LucideIcon;
  coverText?: string;
  summary: string;
  paragraphs: string[];
  services: string[];
  outcomes: string[];
};

export const projects: Project[] = [
  {
    slug: "rock-and-paper-lp",
    kind: "website",
    name: "Rock & Paper LP",
    website: "https://www.rockandpaperlp.com/",
    image: "/images/projects/rock-and-paper-lp.png",
    imageAlt: "Rock and Paper LP website homepage",
    summary:
      "A refined digital presence for a commercial law practice built around clarity, credibility, and considered counsel.",
    paragraphs: [
      "Cyntonisca developed a focused website for Rock & Paper LP that presents the firm, its expertise, and its approach through a calm and confident digital experience.",
      "The engagement also covered the supporting infrastructure behind that presence, including professional email and domain management, so the firm's public-facing systems remain consistent and dependable.",
    ],
    services: [
      "Website development",
      "Email management",
      "Domain management",
    ],
    outcomes: [
      "A responsive website aligned with the firm's professional positioning",
      "A clear path for prospective clients to understand and contact the practice",
      "Managed email and domain infrastructure supporting daily operations",
    ],
  },
  {
    slug: "justus-law",
    kind: "website",
    name: "Justus Law",
    website: "https://www.justus-law.com/",
    image: "/images/projects/justus-law.png",
    imageAlt: "Justus Law website homepage",
    summary:
      "A confident, editorial website for an internationally minded Nigerian law firm handling complex matters.",
    paragraphs: [
      "Cyntonisca built a modern website for Justus Law that communicates the firm's cross-border outlook and makes its expertise, experience, and counsel easier to explore.",
      "Alongside the website, we manage the firm's email and domain setup to provide a cohesive, professional foundation across its digital communications.",
    ],
    services: [
      "Website development",
      "Email management",
      "Domain management",
    ],
    outcomes: [
      "A strong digital expression of the firm's expertise and international outlook",
      "Responsive access to the firm's practice information across devices",
      "Professionally managed email and domain systems",
    ],
  },
  {
    slug: "amas-and-rhod-law",
    kind: "website",
    name: "Amas & Rhod Law",
    website: "https://amasandrhodlaw.com/",
    image: "/images/projects/amas-and-rhod-law.png",
    imageAlt: "Amas & Rhod Law website homepage",
    summary:
      "A clear, client-focused website for a law firm practising across maritime, entertainment, immigration, family, and property law.",
    paragraphs: [
      "Cyntonisca developed the Amas & Rhod Law website to introduce the firm, its team, and its practice areas, and to make booking an appointment straightforward.",
      "The site also gives the firm a home for its thinking, with legal insights and scholarly publications by its lawyers presented alongside client feedback.",
    ],
    services: ["Website development", "Insights & publications", "Appointment booking"],
    outcomes: [
      "Clear presentation of the firm's practice areas and people",
      "A direct route for prospective clients to book an appointment",
      "A dedicated place for the firm's articles and publications",
    ],
  },
  {
    slug: "nba-eti-osa-election-2026",
    kind: "election",
    name: "NBA Eti-Osa Election 2026",
    logo: { src: "/images/partners/nba-eti-osa.png", width: 498, height: 78 },
    coverText: "Election 2026",
    summary:
      "Technology support for the 2026 election of the Nigerian Bar Association, Eti-Osa Branch (The Coastline Bar).",
    paragraphs: [
      "Cyntonisca worked with the Nigerian Bar Association, Eti-Osa Branch, on its 2026 election, bringing our understanding of the legal community to a process its members depend on.",
    ],
    services: ["Election support", "Technical support"],
    outcomes: [],
  },
  {
    slug: "awla-nigeria-election-2026",
    kind: "election",
    name: "African Women Lawyers Association Nigerian Branch Election 2026",
    logo: { src: "/images/partners/awla-nigeria.png", width: 447, height: 447 },
    coverText: "Election 2026",
    summary:
      "Technology support for the 2026 election of the African Women Lawyers Association, Nigerian Branch.",
    paragraphs: [
      "Cyntonisca worked with the African Women Lawyers Association, Nigerian Branch, on its 2026 election, supporting an association that brings women in the legal profession together.",
    ],
    services: ["Election support", "Technical support"],
    outcomes: [],
  },
  {
    slug: "legalflow",
    kind: "product",
    name: "Legalflow",
    icon: Scale,
    coverText: "A smart law office",
    summary: "A smart law office for lawyers and law firms.",
    paragraphs: [
      "Legalflow is Cyntonisca's smart law office, designed around the way lawyers and law firms work.",
    ],
    services: ["Smart law office"],
    outcomes: [],
  },
  {
    slug: "telecourt",
    kind: "product",
    name: "TeleCourt",
    image: "/images/projects/telecourt.png",
    imageAlt: "TeleCourt dashboard showing scheduled virtual court sessions",
    imagePosition: "left top",
    summary:
      "A virtual court management system that brings the courtroom online for judges, lawyers, and litigants.",
    paragraphs: [
      "TeleCourt is Cyntonisca's custom-built virtual court platform. It gives courts one place to schedule and run virtual sessions, and gives counsel a clear view of their cases and adjourned dates.",
    ],
    services: ["Virtual court sessions", "Session scheduling", "Case management"],
    outcomes: [],
  },
  {
    slug: "proplex",
    kind: "product",
    name: "PropLex",
    website: "https://proplex.com.ng/",
    image: "/images/projects/proplex.png",
    imageAlt: "PropLex property management portal sign-in page",
    imagePosition: "center",
    summary:
      "A property management system for Nigerian property lawyers, covering buildings, landlords, tenants, and rent.",
    paragraphs: [
      "PropLex is Cyntonisca's property management system for Nigerian lawyers. It brings buildings, landlords, tenants, and rent tracking into one secure portal.",
      "Automatic email reminders help firms keep on top of rent, and the portal works on both phone and laptop.",
    ],
    services: ["Property management", "Rent tracking", "Email reminders"],
    outcomes: [],
  },
];

export const clientWork = projects.filter((project) => project.kind !== "product");
export const products = projects.filter((project) => project.kind === "product");
