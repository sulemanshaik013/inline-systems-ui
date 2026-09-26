export type Role = {
  title: string;
  location: string;
  experience: string;
  summary: string;
  requirements?: string[];
};

export const openRoles: Role[] = [
  {
    title: "Inside Sales Representative",
    location: "Bengaluru",
    experience: "2-5 years",
    summary: "Engage enterprise prospects and support the sales cycle for infrastructure solutions.",
  },
  {
    title: "Business Development Executive",
    location: "Bengaluru",
    experience: "Freshers or 2-5 years",
    summary: "MBA (Marketing / Business Management) - freshers or candidates with 2-5 years of experience.",
    requirements: [
      "Knowledge of cybersecurity and cloud technologies",
      "Excellent communication, presentation and negotiation skills",
      "Strong organizational and analytical abilities",
      "Proficient in MS Office, CRM tools and basic IT concepts",
    ],
  },
];
