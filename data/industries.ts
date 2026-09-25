import type { LucideIcon } from "lucide-react";
import { Clapperboard, Code, Factory, GraduationCap, HeartPulse, Landmark, ShoppingBag } from "lucide-react";

export type Industry = {
  slug: string;
  name: string;
  summary: string;
  context: string;
  priorities: { title: string; detail: string }[];
  relatedServices: string[];
  icon: LucideIcon;
};

export const industries: Industry[] = [
  {
    slug: "bfsi",
    name: "BFSI",
    summary: "Regulated, always-on infrastructure for banking, financial services and insurance.",
    context:
      "Financial institutions run transaction systems that cannot stop, across branch networks that must be secured, under regulators who expect evidence rather than assurances.",
    priorities: [
      { title: "Continuous availability", detail: "Redundant core platforms and tested disaster recovery for transaction systems." },
      { title: "Audit-ready security", detail: "Assessments, VAPT and gap analysis that support regulatory reviews." },
      { title: "Secure branch connectivity", detail: "Segmented, monitored networks connecting branches to the core." },
    ],
    relatedServices: ["cybersecurity", "backup-disaster-recovery", "enterprise-networking"],
    icon: Landmark,
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Reliable, secure platforms for clinical systems, life sciences and patient data.",
    context:
      "Hospitals and life sciences organizations depend on clinical and research systems that must stay available while protecting sensitive patient and research data.",
    priorities: [
      { title: "Protected sensitive data", detail: "Access control, encryption and backup for patient and research records." },
      { title: "Clinical uptime", detail: "Resilient infrastructure for systems used around the clock." },
      { title: "Research compute", detail: "Storage and compute capacity for data-intensive life sciences workloads." },
    ],
    relatedServices: ["cybersecurity", "backup-disaster-recovery", "data-center-virtualization"],
    icon: HeartPulse,
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary: "Connected plants, ERP platforms and the networks that link the shop floor to the enterprise.",
    context:
      "Manufacturers connect plants, warehouses and ERP systems, where an infrastructure outage stops production and operational technology creates new security exposure.",
    priorities: [
      { title: "Plant connectivity", detail: "Resilient networks and wireless across plants and warehouses." },
      { title: "ERP platform stability", detail: "Reliable compute and database platforms for SAP and ERP landscapes." },
      { title: "Industrial security", detail: "Segmentation between enterprise IT and industrial automation networks." },
    ],
    relatedServices: ["enterprise-networking", "database-services", "cybersecurity"],
    icon: Factory,
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    summary: "Infrastructure that scales for peak demand across stores, warehouses and digital channels.",
    context:
      "Retailers operate stores, warehouses and online channels that share inventory and customer data, with demand peaks that the infrastructure must absorb.",
    priorities: [
      { title: "Elastic capacity", detail: "Hybrid cloud capacity that scales for seasonal and campaign peaks." },
      { title: "Store connectivity", detail: "Secure, centrally managed networks for distributed locations." },
      { title: "Payment security", detail: "Controls that protect customer and payment data." },
    ],
    relatedServices: ["cloud-hybrid-it", "enterprise-networking", "cybersecurity"],
    icon: ShoppingBag,
  },
  {
    slug: "it-software",
    name: "IT & Software",
    summary: "Fast, automated platforms for development, testing and product delivery.",
    context:
      "Software and IT services companies need environments that engineering teams can provision quickly, on platforms that stay secure as they scale.",
    priorities: [
      { title: "Self-service environments", detail: "Virtualized and cloud platforms engineering teams can consume on demand." },
      { title: "Automation", detail: "Automated provisioning and routine operations." },
      { title: "Secure development estate", detail: "Access control and protection for source code and build systems." },
    ],
    relatedServices: ["cloud-hybrid-it", "data-center-virtualization", "managed-it-services"],
    icon: Code,
  },
  {
    slug: "education",
    name: "Education",
    summary: "Campus networks and digital learning platforms for institutions and e-learning providers.",
    context:
      "Institutions and e-learning providers serve large user populations across campuses and remote learners, usually with lean IT teams.",
    priorities: [
      { title: "Campus-wide wireless", detail: "High-density connectivity across classrooms, hostels and labs." },
      { title: "Learning platforms", detail: "Reliable hosting for learning management and e-learning systems." },
      { title: "Managed operations", detail: "Remote and onsite support that extends small IT teams." },
    ],
    relatedServices: ["enterprise-networking", "cloud-hybrid-it", "managed-it-services"],
    icon: GraduationCap,
  },
  {
    slug: "media-entertainment",
    name: "Media & Entertainment",
    summary: "High-throughput storage and networks for content production and distribution.",
    context:
      "Media organizations move and store large content files through production and distribution workflows, where throughput and protection of content assets matter.",
    priorities: [
      { title: "High-throughput storage", detail: "Storage platforms sized for large media files and archives." },
      { title: "Fast internal networks", detail: "High-bandwidth fabrics for production workflows." },
      { title: "Content protection", detail: "Backup and access control for valuable content assets." },
    ],
    relatedServices: ["data-center-virtualization", "enterprise-networking", "backup-disaster-recovery"],
    icon: Clapperboard,
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
