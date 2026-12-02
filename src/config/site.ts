function getSiteUrl(value: string | undefined) {
  if (!value?.trim()) return undefined;

  const url = new URL(value.trim());
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username || url.password || url.pathname !== "/" || url.search || url.hash
  ) {
    throw new Error("SITE_URL must be an HTTP or HTTPS origin without a path, credentials, or query.");
  }
  return url.origin;
}

function getContactEmail(value: string | undefined) {
  const email = value?.trim();
  if (email && !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)) {
    throw new Error("CONTACT_EMAIL must be a single email address.");
  }
  return email || undefined;
}

function getProfileUrl(value: string | undefined, setting: string, domain: string) {
  if (!value?.trim()) return undefined;

  const url = new URL(value.trim());
  if (
    url.protocol !== "https:" || url.hostname.replace(/^www\./, "") !== domain ||
    url.username || url.password || url.port || url.pathname === "/"
  ) {
    throw new Error(`${setting} must be an HTTPS profile URL on ${domain}.`);
  }
  return url.href;
}

function getWhatsAppHref(value: string | undefined) {
  const number = value?.trim().replace(/^\+/, "");
  if (!number) return undefined;
  if (!/^[1-9]\d{7,14}$/.test(number)) {
    throw new Error("WHATSAPP_NUMBER must include the country code and use international digits without spaces.");
  }
  return `https://wa.me/${number}`;
}

type FounderProfile = {
  name?: string;
  background?: string;
  expertise?: readonly string[];
  photo?: { src: `/images/${string}`; width: number; height: number };
  linkedinUrl?: string;
};

// Populate these fields only with approved public information.
const founder: FounderProfile = {};

const email = getContactEmail(process.env.CONTACT_EMAIL);
const linkedIn = getProfileUrl(process.env.LINKEDIN_URL, "LINKEDIN_URL", "linkedin.com");
const github = getProfileUrl(process.env.GITHUB_ORG_URL, "GITHUB_ORG_URL", "github.com");

export const site = {
  name: "Beyonex",
  tagline: "Technology Beyond Boundaries.",
  description: "We build websites, software and AI tools for small businesses and startups. Spend less time on routine work, capture enquiries and help customers find answers.",
  url: getSiteUrl(process.env.SITE_URL),
  email,
  emailHref: email ? `mailto:${email.split("@").map(encodeURIComponent).join("@")}` : undefined,
  socialLinks: [
    ...(linkedIn ? [{ label: "LinkedIn", href: linkedIn }] : []),
    ...(github ? [{ label: "GitHub", href: github }] : []),
  ],
  whatsappHref: getWhatsAppHref(process.env.WHATSAPP_NUMBER),
  founder: founder.name?.trim() ? {
    ...founder,
    name: founder.name.trim(),
    linkedinUrl: getProfileUrl(founder.linkedinUrl, "Founder LinkedIn", "linkedin.com"),
  } : undefined,
  socialImage: "/brand/social-share.png",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
