import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer, Navbar } from "@/components/layout/site-shell";
import { site } from "@/config/site";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: { default: site.name, template: "%s | Beyonex" },
  description: site.description,
  icons: { icon: { url: "/brand/favicon.svg", type: "image/svg+xml" } },
  metadataBase: site.url ? new URL(site.url) : undefined,
  robots: { index: Boolean(site.url), follow: Boolean(site.url) },
};

export const viewport: Viewport = { themeColor: "#0B1120" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
