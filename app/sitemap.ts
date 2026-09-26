import type { MetadataRoute } from "next";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const staticPaths = [
  "/",
  "/about/",
  "/services/",
  "/solutions/",
  "/industries/",
  "/partners/",
  "/case-studies/",
  "/insights/",
  "/careers/",
  "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...services.map((service) => `/services/${service.slug}/`),
    ...solutions.map((solution) => `/solutions/${solution.slug}/`),
    ...industries.map((industry) => `/industries/${industry.slug}/`),
  ];

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
