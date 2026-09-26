import type { LucideIcon } from "lucide-react";
import { BrainCircuit, CloudCog, HardDrive, LaptopMinimal, LifeBuoy, ShieldHalf } from "lucide-react";
import type { Tone } from "@/lib/site";

export type Solution = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  outcome: string;
  relatedServices: string[];
  tone: Tone;
  icon: LucideIcon;
};

export const solutions: Solution[] = [
  {
    slug: "data-center-solutions",
    title: "Data Center Solutions",
    summary: "Modernize the compute, storage and virtualization core that the business runs on.",
    problem:
      "Ageing servers and storage, fragmented virtualization and rising support costs make the core estate harder to scale and riskier to change.",
    approach: [
      "Assess current utilization, lifecycle status and application dependencies",
      "Design consolidated compute, storage and virtualization platforms",
      "Integrate, migrate and validate with minimal disruption",
      "Hand over to managed operations or in-house teams",
    ],
    outcome:
      "A consolidated, supportable data center foundation with capacity to grow and a clear lifecycle plan.",
    relatedServices: ["data-center-virtualization", "amc-renewals", "managed-it-services"],
    tone: "blue",
    icon: HardDrive,
  },
  {
    slug: "cloud-transformation",
    title: "Cloud Transformation",
    summary: "Move the right workloads to the right cloud, and operate the hybrid result.",
    problem:
      "Cloud adoption often starts workload by workload, leaving inconsistent security, unpredictable costs and a hybrid estate nobody fully owns.",
    approach: [
      "Evaluate workloads for cloud, on-premise or hybrid placement",
      "Design landing zones, identity and hybrid connectivity",
      "Plan and execute migrations in controlled waves",
      "Operate and optimize the hybrid environment",
    ],
    outcome: "A governed hybrid estate where placement decisions are deliberate and operations are consistent.",
    relatedServices: ["cloud-hybrid-it", "enterprise-networking", "managed-it-services"],
    tone: "blue",
    icon: CloudCog,
  },
  {
    slug: "cybersecurity-compliance",
    title: "Cybersecurity & Compliance",
    summary: "Understand exposure, close gaps and build layered, auditable security.",
    problem:
      "Expanding networks, remote users and cloud applications widen the attack surface faster than point controls can keep up with, while audit expectations keep rising.",
    approach: [
      "Run audits, assessments, gap analysis and VAPT",
      "Prioritize remediation by business risk",
      "Deploy layered perimeter, network and access controls",
      "Manage security operations as part of the infrastructure",
    ],
    outcome: "A security posture that is understood, prioritized and evidenced for audit and compliance needs.",
    relatedServices: ["cybersecurity", "enterprise-networking", "managed-it-services"],
    tone: "violet",
    icon: ShieldHalf,
  },
  {
    slug: "digital-workplace",
    title: "Digital Workplace",
    summary: "End-user computing that keeps people productive and devices secure.",
    problem:
      "Distributed teams need reliable access to applications from any location, without multiplying the devices, images and support effort IT must manage.",
    approach: [
      "Standardize end-user devices and workspace platforms",
      "Deliver virtual desktops and applications where appropriate",
      "Secure access for users across offices and remote locations",
      "Support users through onsite and remote engineering",
    ],
    outcome: "A consistent, secure workplace experience that is simpler for IT to run.",
    relatedServices: ["managed-it-services", "cybersecurity", "enterprise-networking"],
    tone: "blue",
    icon: LaptopMinimal,
  },
  {
    slug: "business-continuity",
    title: "Business Continuity",
    summary: "Backup, disaster recovery and resilience designed around recovery objectives.",
    problem:
      "Backups that are never tested, recovery plans that live in documents and single points of failure leave the business exposed to outages and ransomware.",
    approach: [
      "Define recovery objectives with application owners",
      "Design backup, replication and DR architecture",
      "Implement and test recovery with documented runbooks",
      "Monitor protection status under managed services",
    ],
    outcome: "Recovery capability that is designed, tested and matched to what each system needs.",
    relatedServices: ["backup-disaster-recovery", "data-center-virtualization", "managed-it-services"],
    tone: "green",
    icon: LifeBuoy,
  },
  {
    slug: "ai-automation",
    title: "AI / Automation",
    summary: "Infrastructure ready for AI/ML workloads and automated operations.",
    problem:
      "AI initiatives stall on infrastructure: compute, data pipelines and networks that were never designed for them, and operations that still depend on manual effort.",
    approach: [
      "Assess infrastructure readiness for AI/ML workloads",
      "Design compute, storage and high-performance networking",
      "Automate routine provisioning and operational tasks",
      "Apply intelligent monitoring to infrastructure operations",
    ],
    outcome: "An infrastructure foundation prepared for AI workloads and less dependent on manual operations.",
    relatedServices: ["data-center-virtualization", "cloud-hybrid-it", "managed-it-services"],
    tone: "violet",
    icon: BrainCircuit,
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((solution) => solution.slug === slug);
}
