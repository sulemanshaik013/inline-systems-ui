import content from "@/content/company.json";

export type Leader = {
  name: string;
  title: string;
  bio?: string;
  photo?: string;
};

export type Certification = {
  name: string;
  detail?: string;
};

type CompanyContent = {
  mission: string;
  vision: string;
  leadership: Leader[];
  certifications: Certification[];
};

export const company = content as CompanyContent;
