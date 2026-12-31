// Central place for site-wide details.
import type { PhotoName } from "./media";

export const site = {
  name: "Remitrigo Pvt Ltd",
  tagline: "Skilled professionals for Australian builders and tradies.",
  email: "hr@remitrigo.com",
  phone: "+94 710 480 100",
  address: "66E, Pahala Karagahamuna, Kadawatha",
  linkedin: "https://www.linkedin.com/company/remitrigo-pvt-ltd/",
  serviceArea: "All states and territories across Australia",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export type IconName =
  | "calculator"
  | "file"
  | "megaphone"
  | "clipboard"
  | "chart"
  | "hardhat"
  | "map"
  | "users"
  | "sliders"
  | "chat"
  | "mail"
  | "globe"
  | "ruler"
  | "dollar"
  | "award"
  | "pen"
  | "swap"
  | "receipt"
  | "folder"
  | "share"
  | "target"
  | "calendar"
  | "truck"
  | "bars"
  | "book"
  | "card"
  | "pie";

export type Service = {
  id: string;
  title: string;
  text: string;
  icon: IconName;
  /** Photo from lib/media.ts */
  photo: PhotoName;
  role: string;
  description: string;
  /** What the service covers, each with its own icon */
  helps: { icon: IconName; text: string }[];
};

export const services: Service[] = [
  {
    id: "estimating",
    title: "Estimating",
    text: "Accurate takeoffs and costings, ready when you need them.",
    icon: "calculator",
    photo: "estimating",
    role: "Estimators",
    description:
      "Accurate numbers win work and protect your margins. Our estimators prepare takeoffs, costings and quotes so you can price jobs faster and with more confidence.",
    helps: [
      { icon: "ruler", text: "Quantity takeoffs from plans" },
      { icon: "dollar", text: "Detailed cost estimates" },
      { icon: "file", text: "Quote preparation" },
      { icon: "award", text: "Tender support" },
    ],
  },
  {
    id: "contract-administration",
    title: "Contract Administration",
    text: "Contracts, variations and paperwork kept under control.",
    icon: "file",
    photo: "contracts",
    role: "Contract Administrators",
    description:
      "Contracts and paperwork are easy to fall behind on. Our contract administrators keep everything organised, on record and on track.",
    helps: [
      { icon: "pen", text: "Contract preparation and review" },
      { icon: "swap", text: "Variations and claims" },
      { icon: "receipt", text: "Progress payment documentation" },
      { icon: "folder", text: "Document control" },
    ],
  },
  {
    id: "marketing",
    title: "Marketing",
    text: "Content and campaigns that bring in the right work.",
    icon: "megaphone",
    photo: "marketing",
    role: "Marketers",
    description:
      "Good builders should be easy to find. Our marketers help you build a strong presence and attract the right customers.",
    helps: [
      { icon: "share", text: "Social media content" },
      { icon: "mail", text: "Email and newsletters" },
      { icon: "globe", text: "Blogs and website content" },
      { icon: "target", text: "Campaign planning" },
    ],
  },
  {
    id: "project-management",
    title: "Project Management",
    text: "Jobs planned, tracked and finished on time.",
    icon: "clipboard",
    photo: "projectManagement",
    role: "Project Managers",
    description:
      "A well-run job is a profitable job. Our project managers keep your projects moving, your trades coordinated and your clients informed.",
    helps: [
      { icon: "calendar", text: "Scheduling and planning" },
      { icon: "truck", text: "Trade and supplier coordination" },
      { icon: "bars", text: "Progress tracking" },
      { icon: "chat", text: "Client updates" },
    ],
  },
  {
    id: "accounting-bookkeeping",
    title: "Accounting and Bookkeeping",
    text: "Clean books and clear numbers.",
    icon: "chart",
    photo: "accounting",
    role: "Accountants and Bookkeepers",
    description:
      "Clear books mean better decisions. Our accounting professionals keep your finances accurate, current and stress-free.",
    helps: [
      { icon: "book", text: "Day-to-day bookkeeping" },
      { icon: "card", text: "Invoicing and payments" },
      { icon: "users", text: "Payroll support" },
      { icon: "pie", text: "Reporting and reconciliations" },
    ],
  },
];

export const reasons: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Industry-focused.",
    text: "We work with builders and tradies. That is all we do.",
    icon: "hardhat",
  },
  {
    title: "Australia-wide.",
    text: "We support businesses in every state and territory.",
    icon: "map",
  },
  {
    title: "Skilled people.",
    text: "Every professional is trained and ready to contribute.",
    icon: "users",
  },
  {
    title: "Flexible.",
    text: "Support that fits your business, not the other way around.",
    icon: "sliders",
  },
  {
    title: "Straight talking.",
    text: "Clear communication. No fluff.",
    icon: "chat",
  },
];

export const australianStates = [
  "Australian Capital Territory",
  "New South Wales",
  "Northern Territory",
  "Queensland",
  "South Australia",
  "Tasmania",
  "Victoria",
  "Western Australia",
];

/** The four steps of working with Remitrigo (How It Works page) */
export const steps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "chat",
    title: "Tell us what you need.",
    text: "We start with a quick chat about your business, your workload and where you need support.",
  },
  {
    icon: "users",
    title: "We match the right professional.",
    text: "We line up someone with the right skills and experience for your needs.",
  },
  {
    icon: "hardhat",
    title: "They join your team.",
    text: "Your professional works alongside you, using your systems and your way of doing things.",
  },
  {
    icon: "chart",
    title: "You get on with the business.",
    text: "Less admin, fewer late nights, more time for the work you actually enjoy.",
  },
];

/** Short promises shown as a checklist next to the "Who we are" copy */
export const promises = [
  "Trained professionals who know the building industry",
  "They use your systems and your way of working",
  "Support in every state and territory",
  "Clear communication, no fluff",
];
