import type { LucideIcon } from "lucide-react";
import { Activity, ArchiveRestore, Cloud, Database, Network, RefreshCcw, Server, ShieldCheck } from "lucide-react";
import type { Tone } from "@/lib/site";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  capabilities: string[];
  value: string[];
  technologies: string[];
  tone: Tone;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "cloud-hybrid-it",
    title: "Cloud & Hybrid IT",
    summary: "Public, private and hybrid cloud environments designed to work as one estate.",
    overview:
      "We help enterprises decide what runs where, then build the landing zones, connectivity and operating model that let on-premise and cloud workloads run as a single, governed environment.",
    capabilities: [
      "Cloud readiness and workload assessments",
      "Hybrid architecture across on-premise and public cloud",
      "Workload migration planning and execution",
      "Private cloud and hyperconverged platforms",
      "Ongoing cloud operations under managed services",
    ],
    value: [
      "Place each workload where it performs and costs best",
      "Keep governance consistent across environments",
      "Scale capacity without re-architecting the core",
    ],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "IBM Cloud", "Nutanix", "Red Hat"],
    tone: "blue",
    icon: Cloud,
  },
  {
    slug: "data-center-virtualization",
    title: "Data Center & Virtualization",
    summary: "Compute, storage and virtualization platforms engineered for the core of the business.",
    overview:
      "From server and storage refresh to full virtualization platforms, we design and integrate the data center layer that business applications depend on, with the resilience and headroom to grow.",
    capabilities: [
      "Server and storage design, supply and integration",
      "Virtualization and hyperconverged infrastructure",
      "Operating system platforms including AIX and SUSE",
      "Data center power, rack and KVM infrastructure",
      "Consolidation and modernization programmes",
    ],
    value: [
      "Consolidate sprawl into fewer, better-utilized platforms",
      "Build a resilient foundation for critical applications",
      "Modernize without disrupting running workloads",
    ],
    technologies: ["IBM", "HPE", "Dell", "Lenovo", "NetApp", "Hitachi", "VMware", "Nutanix"],
    tone: "blue",
    icon: Server,
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    summary: "Layered protection, assessments and VAPT across networks, users and workloads.",
    overview:
      "Security is designed into the infrastructure rather than added afterwards. We assess exposure, close gaps and deploy layered controls across the perimeter, network, endpoints and cloud access.",
    capabilities: [
      "Vulnerability assessment and penetration testing (VAPT)",
      "Security audits, assessments and gap analysis",
      "Next-generation firewall and perimeter security",
      "Secure access for users, branches and cloud applications",
      "Networking and security management",
    ],
    value: [
      "Understand real exposure before it is exploited",
      "Reduce risk with controls matched to the environment",
      "Support audit and compliance obligations",
    ],
    technologies: ["Fortinet", "Palo Alto Networks", "Check Point", "Zscaler", "Netskope", "Barracuda", "Radware"],
    tone: "violet",
    icon: ShieldCheck,
  },
  {
    slug: "enterprise-networking",
    title: "Enterprise Networking",
    summary: "Campus, branch and data center networks built for performance and visibility.",
    overview:
      "We design and implement the networks that connect people, sites, data centers and clouds, with the segmentation, performance and visibility modern applications need.",
    capabilities: [
      "Network design and implementation",
      "Campus, branch and wireless networking",
      "Data center switching and high-performance fabrics",
      "Application delivery and load balancing",
      "Network operations under managed services",
    ],
    value: [
      "Reliable connectivity for every site and user",
      "Segmentation that supports security policy",
      "Visibility that shortens troubleshooting",
    ],
    technologies: ["Cisco", "Aruba", "Fortinet", "Mellanox", "Radware"],
    tone: "blue",
    icon: Network,
  },
  {
    slug: "database-services",
    title: "Database Services",
    summary: "Database administration, upgrades and migrations for business-critical data.",
    overview:
      "We run, upgrade and migrate the databases behind core business applications, planning each change around data integrity and the operating windows the business can accept.",
    capabilities: [
      "Database administration and health checks",
      "Version upgrades and platform migrations",
      "Performance review and tuning",
      "Support for SAP and enterprise application landscapes",
      "Database administration and migration support",
    ],
    value: [
      "Protect the integrity of business-critical data",
      "Plan migrations around acceptable downtime",
      "Keep platforms supported and current",
    ],
    technologies: ["IBM", "Red Hat", "SUSE", "SAP"],
    tone: "blue",
    icon: Database,
  },
  {
    slug: "backup-disaster-recovery",
    title: "Backup & Disaster Recovery",
    summary: "Data protection and recovery designed around how the business actually operates.",
    overview:
      "We design backup, replication and recovery around the recovery objectives of each application, then test that recovery works before it is needed.",
    capabilities: [
      "Backup architecture and data protection design",
      "Disaster recovery planning and DR site design",
      "Replication and business continuity solutions",
      "Recovery testing and runbooks",
      "Backup monitoring under managed services",
    ],
    value: [
      "Recover critical systems within agreed objectives",
      "Protect against data loss and ransomware impact",
      "Evidence recoverability for audits",
    ],
    technologies: ["Veeam", "Commvault", "NetApp", "IBM"],
    tone: "green",
    icon: ArchiveRestore,
  },
  {
    slug: "managed-it-services",
    title: "Managed IT Services",
    summary: "24×7 infrastructure management through NOC, remote and onsite hybrid support.",
    overview:
      "Our multi-vendor certified engineers operate infrastructure around the clock through NOC, Remote Infrastructure Management (RIM) and onsite hybrid support, with proactive, SLA-driven operations.",
    capabilities: [
      "Infrastructure management",
      "Remote Infrastructure Management (RIM)",
      "Onsite engineering and application support",
      "Networking and security management",
      "Database administration and migration support",
    ],
    value: [
      "Proactive monitoring and quick resolution",
      "SLA-driven operations with measurable service levels",
      "Cost optimization across the estate",
    ],
    technologies: ["Multi-vendor", "Cisco", "Fortinet", "VMware", "Microsoft Azure", "AWS"],
    tone: "green",
    icon: Activity,
  },
  {
    slug: "amc-renewals",
    title: "AMC & Renewals",
    summary: "Annual maintenance, support contracts and renewals managed on your behalf.",
    overview:
      "We track and manage hardware and software support contracts, warranties and subscriptions so critical platforms stay covered and renewals are planned rather than rushed.",
    capabilities: [
      "Annual maintenance contracts (AMC)",
      "Warranty and OEM support renewals",
      "Software subscription and license renewals",
      "Lifecycle and end-of-support planning",
    ],
    value: [
      "Avoid lapses in critical support coverage",
      "Plan renewals and refresh cycles ahead of time",
      "Consolidate contracts under one partner",
    ],
    technologies: ["IBM", "HPE", "Dell", "Lenovo", "Cisco", "NetApp"],
    tone: "green",
    icon: RefreshCcw,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
