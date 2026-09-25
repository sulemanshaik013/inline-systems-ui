import type { Tone } from "@/lib/site";

export type Partner = {
  name: string;
  logo?: string;
};

export type PartnerCategory = {
  name: string;
  description: string;
  tone: Tone;
  partners: Partner[];
};

const partner = (name: string, file?: string): Partner => ({
  name,
  logo: file ? `/logos/partners/${file}` : undefined,
});

export const partnerCategories: PartnerCategory[] = [
  {
    name: "Compute & Storage",
    description: "Servers, storage and converged platforms for the data center core.",
    tone: "blue",
    partners: [
      partner("IBM", "ibm.jpg"),
      partner("Hewlett Packard Enterprise", "hpe.jpg"),
      partner("Dell", "dell.jpg"),
      partner("Lenovo", "lenovo.jpg"),
      partner("NetApp", "netapp.jpg"),
      partner("Hitachi"),
    ],
  },
  {
    name: "Virtualization & Platforms",
    description: "Virtualization, hyperconverged, operating system and database platforms.",
    tone: "blue",
    partners: [
      partner("Nutanix", "nutanix.jpg"),
      partner("Red Hat", "redhat.jpg"),
      partner("Omnissa", "omnissa.jpg"),
      partner("VMware"),
      partner("Oracle"),
    ],
  },
  {
    name: "Cloud",
    description: "Public cloud platforms for hybrid and cloud-native workloads.",
    tone: "blue",
    partners: [
      partner("AWS", "aws.jpg"),
      partner("Microsoft Azure", "azure.jpg"),
      partner("Google Cloud", "google-cloud.jpg"),
      partner("IBM Cloud"),
    ],
  },
  {
    name: "Networking",
    description: "Campus, data center and application delivery networking.",
    tone: "blue",
    partners: [
      partner("Cisco", "cisco.jpg"),
      partner("Aruba", "aruba.jpg"),
      partner("Mellanox", "mellanox.jpg"),
      partner("Radware", "radware.jpg"),
    ],
  },
  {
    name: "Security",
    description: "Perimeter, network, access and cloud security.",
    tone: "violet",
    partners: [
      partner("Fortinet", "fortinet.jpg"),
      partner("Palo Alto Networks", "paloalto.jpg"),
      partner("Check Point", "check-point.jpg"),
      partner("Zscaler", "zscaler.jpg"),
      partner("Netskope", "netskope.jpg"),
      partner("Barracuda", "barracuda.jpg"),
    ],
  },
  {
    name: "Data Protection",
    description: "Backup, recovery and business continuity.",
    tone: "green",
    partners: [partner("Veeam", "veeam.jpg"), partner("Commvault", "commvault.jpg")],
  },
  {
    name: "Data Center Facilities",
    description: "Power, racks, cabling and KVM infrastructure.",
    tone: "green",
    partners: [partner("Legrand", "legrand.jpg"), partner("ATEN", "aten.jpg")],
  },
];
