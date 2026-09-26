import content from "@/content/case-studies.json";

export type CaseStudy = {
  id: string;
  client: string;
  industry: string;
  engagement: string;
  challenge: string;
  environment: string[];
  approach: string;
  implementation: string;
  outcome: string;
};

export const caseStudies = content.caseStudies as CaseStudy[];
