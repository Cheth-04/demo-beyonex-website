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

const email = getContactEmail(process.env.CONTACT_EMAIL);

export const site = {
  name: "Beyonex",
  tagline: "Technology Beyond Boundaries.",
  description: "Beyonex builds intelligent digital solutions that help businesses automate operations, improve efficiency and scale with confidence.",
  url: getSiteUrl(process.env.SITE_URL),
  email,
  emailHref: email ? `mailto:${email.split("@").map(encodeURIComponent).join("@")}` : undefined,
  socialLinks: [] as { label: string; href: string }[],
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
