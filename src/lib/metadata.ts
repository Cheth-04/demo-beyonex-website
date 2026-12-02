import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const pageUrl = site.url ? new URL(path, site.url).href : undefined;
  const fullTitle = path === "/" ? `${site.name} | ${site.tagline}` : `${title} | ${site.name}`;
  const images = site.url ? [{
    url: new URL(site.socialImage, site.url).href,
    width: 1200,
    height: 630,
    alt: "Beyonex — Technology Beyond Boundaries.",
  }] : undefined;

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: pageUrl ? { canonical: pageUrl } : undefined,
    openGraph: { type: "website", siteName: site.name, title: fullTitle, description, url: pageUrl, images },
    twitter: { card: images ? "summary_large_image" : "summary", title: fullTitle, description, images },
  };
}

export function organizationJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    logo: site.url ? new URL("/brand/logo-light.svg", site.url).href : undefined,
    email: site.email,
    sameAs: site.socialLinks.length ? site.socialLinks.map((link) => link.href) : undefined,
  }).replace(/</g, "\\u003c");
}
