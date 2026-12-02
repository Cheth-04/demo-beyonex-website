import type { MetadataRoute } from "next";
import { navigation, site } from "@/config/site";
import { projects } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = site.url;
  if (!origin) return [];

  const paths = [
    ...navigation.map(({ href }) => href),
    "/privacy",
    ...projects.map(({ slug }) => `/portfolio/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
