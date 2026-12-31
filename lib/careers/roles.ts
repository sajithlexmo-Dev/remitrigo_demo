import type { IconName } from "@/lib/site";

export type Role = {
  id: string;
  /** Name in the "Roles we hire for" list */
  title: string;
  /** Name in the application form dropdown */
  option: string;
  icon: IconName;
  summary: string;
  details: { label: string; value: string }[];
};

const experience = { label: "Experience", value: "Minimum 2 years in a similar role" };
const location = { label: "Location", value: "On-site, Kadawatha" };
const hours = { label: "Working hours", value: "Full time" };
const english = "Good English communication";

export const roles: Role[] = [
  {
    id: "estimator",
    title: "Estimators",
    option: "Estimator",
    icon: "calculator",
    summary: "Prepare takeoffs, costings and quotes for builders and tradies across Australia.",
    details: [experience, { label: "Skills", value: english }, location, hours],
  },
  {
    id: "contract-administrator",
    title: "Contract Administrators",
    option: "Contract Administrator",
    icon: "file",
    summary: "Keep contracts, variations and project paperwork organised and on track.",
    details: [experience, { label: "Skills", value: english }, location, hours],
  },
  {
    id: "marketer",
    title: "Marketers",
    option: "Marketer",
    icon: "megaphone",
    summary: "Create content and campaigns that help builders and tradies win more work.",
    details: [experience, { label: "Skills", value: english }, location, hours],
  },
  {
    id: "project-manager",
    title: "Project Managers",
    option: "Project Manager",
    icon: "clipboard",
    summary: "Plan, coordinate and track projects from start to finish.",
    details: [experience, { label: "Skills", value: english }, location, hours],
  },
  {
    id: "accountant-bookkeeper",
    title: "Accountants and Bookkeepers",
    option: "Accountant or Bookkeeper",
    icon: "chart",
    summary: "Keep finances accurate, current and clear for building and tradie businesses.",
    details: [experience, { label: "Skills", value: `${english}, expertise in Xero software` }, location, hours],
  },
];

export const lookFor = [
  "2 years of experience in your field",
  "Minimum qualification: a degree in the relevant field",
  "Clear, honest communication",
  "Reliable, with an eye for detail",
  "Keen to learn how the building industry works",
  "Comfortable working with Australian businesses and clients",
];

export const applySteps = [
  { title: "Send your application.", text: "Fill in the form below and attach your resume." },
  { title: "We review it.", text: "Our team looks at every application." },
  { title: "Quick chat.", text: "If it looks like a fit, we will be in touch to talk it through." },
  { title: "Welcome aboard.", text: "Successful applicants join the team and get set up to start." },
];
