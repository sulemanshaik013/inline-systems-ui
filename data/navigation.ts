import type { Tone } from "@/lib/site";

export type NavLink = { label: string; href: string };
export type NavGroup = { title: string; tone?: Tone; links: NavLink[] };
export type MegaMenuData = {
  id: string;
  label: string;
  href: string;
  intro: string;
  groups: NavGroup[];
};

export const solutionsMenu: MegaMenuData = {
  id: "solutions",
  label: "Solutions",
  href: "/solutions/",
  intro: "Business problems solved across the full infrastructure stack.",
  groups: [
    {
      title: "Cloud",
      tone: "blue",
      links: [
        { label: "Cloud transformation", href: "/solutions/cloud-transformation/" },
        { label: "Hybrid infrastructure", href: "/services/cloud-hybrid-it/" },
        { label: "Cloud migration", href: "/solutions/cloud-transformation/#approach" },
      ],
    },
    {
      title: "Infrastructure",
      tone: "blue",
      links: [
        { label: "Data center", href: "/solutions/data-center-solutions/" },
        { label: "Servers & storage", href: "/services/data-center-virtualization/" },
        { label: "Business continuity", href: "/solutions/business-continuity/" },
      ],
    },
    {
      title: "Security",
      tone: "violet",
      links: [
        { label: "Cybersecurity", href: "/solutions/cybersecurity-compliance/" },
        { label: "Network security", href: "/services/cybersecurity/" },
        { label: "Risk & compliance", href: "/solutions/cybersecurity-compliance/#approach" },
      ],
    },
    {
      title: "Intelligence",
      tone: "violet",
      links: [
        { label: "AI / ML", href: "/solutions/ai-automation/" },
        { label: "Automation", href: "/solutions/ai-automation/#approach" },
        { label: "Digital workplace", href: "/solutions/digital-workplace/" },
      ],
    },
  ],
};

export const servicesMenu: MegaMenuData = {
  id: "services",
  label: "Services",
  href: "/services/",
  intro: "Design, integration and 24×7 management of enterprise infrastructure.",
  groups: [
    {
      title: "Build",
      tone: "blue",
      links: [
        { label: "Cloud & Hybrid IT", href: "/services/cloud-hybrid-it/" },
        { label: "Data Center & Virtualization", href: "/services/data-center-virtualization/" },
        { label: "Enterprise Networking", href: "/services/enterprise-networking/" },
      ],
    },
    {
      title: "Protect",
      tone: "violet",
      links: [
        { label: "Cybersecurity", href: "/services/cybersecurity/" },
        { label: "Backup & Disaster Recovery", href: "/services/backup-disaster-recovery/" },
        { label: "Database Services", href: "/services/database-services/" },
      ],
    },
    {
      title: "Operate",
      tone: "green",
      links: [
        { label: "Managed IT Services", href: "/services/managed-it-services/" },
        { label: "AMC & Renewals", href: "/services/amc-renewals/" },
      ],
    },
  ],
};

export const megaMenus: MegaMenuData[] = [solutionsMenu, servicesMenu];

export const primaryLinks: NavLink[] = [
  { label: "Industries", href: "/industries/" },
  { label: "Partners", href: "/partners/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
];

export const footerGroups: NavGroup[] = [
  {
    title: "Solutions",
    links: [
      { label: "Data Center Solutions", href: "/solutions/data-center-solutions/" },
      { label: "Cloud Transformation", href: "/solutions/cloud-transformation/" },
      { label: "Cybersecurity & Compliance", href: "/solutions/cybersecurity-compliance/" },
      { label: "Business Continuity", href: "/solutions/business-continuity/" },
      { label: "AI / Automation", href: "/solutions/ai-automation/" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Cloud & Hybrid IT", href: "/services/cloud-hybrid-it/" },
      { label: "Data Center & Virtualization", href: "/services/data-center-virtualization/" },
      { label: "Cybersecurity", href: "/services/cybersecurity/" },
      { label: "Managed IT Services", href: "/services/managed-it-services/" },
      { label: "AMC & Renewals", href: "/services/amc-renewals/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Industries", href: "/industries/" },
      { label: "Partners", href: "/partners/" },
      { label: "Case Studies", href: "/case-studies/" },
      { label: "Insights", href: "/insights/" },
      { label: "Careers", href: "/careers/" },
    ],
  },
];
