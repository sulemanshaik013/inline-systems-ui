import type { LucideIcon } from "lucide-react";
import { Activity, BrainCircuit, Cloud, Layers, Network, Server, ShieldCheck, Workflow } from "lucide-react";
import type { Tone } from "@/lib/site";

export type Capability = {
  title: string;
  description: string;
  href: string;
  tone: Tone;
  icon: LucideIcon;
};

export const capabilities: Capability[] = [
  {
    title: "Cloud",
    description: "Hybrid and multi-cloud environments designed, migrated and operated as one estate.",
    href: "/services/cloud-hybrid-it/",
    tone: "blue",
    icon: Cloud,
  },
  {
    title: "Cybersecurity",
    description: "Assessments, VAPT and layered controls across perimeter, network and access.",
    href: "/services/cybersecurity/",
    tone: "violet",
    icon: ShieldCheck,
  },
  {
    title: "Data Center",
    description: "Compute, storage and virtualization platforms for business-critical workloads.",
    href: "/services/data-center-virtualization/",
    tone: "blue",
    icon: Server,
  },
  {
    title: "Enterprise Networking",
    description: "Campus, branch and data center networks with performance and visibility.",
    href: "/services/enterprise-networking/",
    tone: "blue",
    icon: Network,
  },
  {
    title: "Managed IT",
    description: "24×7 NOC, remote infrastructure management and onsite hybrid support.",
    href: "/services/managed-it-services/",
    tone: "green",
    icon: Activity,
  },
  {
    title: "AI & Automation",
    description: "Infrastructure prepared for AI/ML workloads and automated operations.",
    href: "/solutions/ai-automation/",
    tone: "violet",
    icon: BrainCircuit,
  },
];

export type ArchitectureLayer = {
  id: string;
  name: string;
  role: string;
  description: string;
  components: string[];
  href: string;
  tone: Tone;
  icon: LucideIcon;
};

export const architectureLayers: ArchitectureLayer[] = [
  {
    id: "ai",
    name: "AI / ML",
    role: "Intelligence layer",
    description:
      "Compute, data and automation foundations that let AI/ML workloads and intelligent operations run on enterprise infrastructure.",
    components: ["AI-ready compute", "Operational automation", "Intelligent monitoring"],
    href: "/solutions/ai-automation/",
    tone: "violet",
    icon: BrainCircuit,
  },
  {
    id: "cloud",
    name: "Cloud",
    role: "Platform layer",
    description:
      "Public, private and hybrid cloud platforms that give applications elastic capacity under consistent governance.",
    components: ["Hybrid landing zones", "Workload migration", "Private cloud"],
    href: "/services/cloud-hybrid-it/",
    tone: "blue",
    icon: Cloud,
  },
  {
    id: "security",
    name: "Cybersecurity",
    role: "Protection layer",
    description: "Layered controls and continuous assessment that protect every layer above and below it.",
    components: ["Perimeter & NGFW", "Secure access", "VAPT & audits"],
    href: "/services/cybersecurity/",
    tone: "violet",
    icon: ShieldCheck,
  },
  {
    id: "network",
    name: "Network & Connectivity",
    role: "Connectivity layer",
    description: "Campus, branch, data center and cloud connectivity that links users, sites and workloads.",
    components: ["Campus & wireless", "Data center fabric", "Application delivery"],
    href: "/services/enterprise-networking/",
    tone: "blue",
    icon: Workflow,
  },
  {
    id: "datacenter",
    name: "Data Center",
    role: "Foundation layer",
    description:
      "Servers, storage, virtualization and facilities that form the physical foundation of the estate.",
    components: ["Compute & storage", "Virtualization", "Backup & DR"],
    href: "/services/data-center-virtualization/",
    tone: "blue",
    icon: Layers,
  },
];

export type Differentiator = {
  label: string;
  title: string;
  description: string;
  tone: Tone;
};

export const differentiators: Differentiator[] = [
  {
    label: "24×7",
    title: "Infrastructure support",
    description: "NOC, Remote Infrastructure Management and onsite hybrid support around the clock.",
    tone: "green",
  },
  {
    label: "Multi-vendor",
    title: "Certified expertise",
    description: "Multi-platform, multi-vendor certified engineers across compute, network, cloud and security.",
    tone: "blue",
  },
  {
    label: "SLA-driven",
    title: "Operations",
    description: "Proactive operations focused on measurable uptime, quick resolution and cost optimization.",
    tone: "green",
  },
  {
    label: "Secure",
    title: "Scalable infrastructure",
    description: "Security designed into every layer, on platforms built with room to grow.",
    tone: "violet",
  },
];
