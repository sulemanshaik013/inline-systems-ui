export type Client = {
  name: string;
  logo: string;
};

const logo = (file: string) => `/logos/clients/${file}`;

export const clients: Client[] = [
  { name: "Titan Company", logo: logo("titan.jpg") },
  { name: "Biocon", logo: logo("biocon.jpg") },
  { name: "Tata Play", logo: logo("tata.jpg") },
  { name: "United Breweries Limited", logo: logo("united-breweries.jpg") },
  { name: "Jana Small Finance Bank", logo: logo("jana.jpg") },
  { name: "Page Industries Limited", logo: logo("page.jpg") },
  { name: "Jockey", logo: logo("jockey.jpg") },
  { name: "Speedo", logo: logo("speedo.jpg") },
  { name: "AEQUS", logo: logo("aequs.jpg") },
  { name: "ACT Fibernet", logo: logo("act.jpg") },
  { name: "LAPP India", logo: logo("lapp.jpg") },
  { name: "Shree Renuka Sugars", logo: logo("srs.jpg") },
  { name: "Medisys", logo: logo("medisys.jpg") },
  { name: "inspiriSYS Solutions", logo: logo("inspiri.jpg") },
  { name: "Centre for e-Governance", logo: logo("ceg.jpg") },
  { name: "Instrumentation Ltd., Palakkad", logo: logo("instrument.jpg") },
  { name: "Virya Electric Powertrains", logo: logo("virya.jpg") },
  { name: "Laundry Mate", logo: logo("laundry.jpg") },
  { name: "VK Building Services", logo: logo("vk.jpg") },
];

export type Credential = {
  name: string;
  image: string;
  width: number;
  height: number;
};

export const credentials: Credential[] = [
  { name: "IBM Registered Business Partner", image: "/logos/credentials/ibm-partner.png", width: 426, height: 176 },
  { name: "Lenovo Business Partner", image: "/logos/credentials/lenovo-partner.png", width: 640, height: 304 },
];
