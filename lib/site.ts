export const site = {
  name: "Inline Systems",
  legalName: "Inline Systems India Pvt Ltd",
  url: "https://www.inlinesystems.co.in",
  foundingYear: "2020",
  tagline: "Infrastructure that powers what's next.",
  description:
    "Inline Systems designs, integrates and manages enterprise infrastructure across cloud, data center, networking, cybersecurity and managed IT services.",
  contact: {
    email: "connectus@inlinesystems.co.in",
    phone: "+91 80 4375 1677",
    phoneHref: "tel:+918043751677",
    addressLines: [
      "174/I, 2nd Floor, South Wing, 2nd Main Road",
      "Hosur Rd, B-Block, AECS Layout, Singasandra",
      "Bengaluru, Karnataka 560068, India",
    ],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=174%2FI%2C+2nd+Main+Road%2C+AECS+Layout%2C+Singasandra%2C+Bengaluru+560068",
  },
} as const;

export type Tone = "blue" | "violet" | "green";
