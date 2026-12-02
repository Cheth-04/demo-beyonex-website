import Link from "next/link";
import { navigation, site } from "@/config/site";
import { Brand, ButtonLink } from "@/components/ui/primitives";
import { Navigation } from "./navigation";

export function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <Navigation items={navigation} />
        <div className="header-cta"><ButtonLink href="/contact" variant="secondary">Start a Project</ButtonLink></div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Brand footer />
            <p>{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="footer-nav">
            {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
          {(site.email || site.socialLinks.length > 0) && (
            <div className="footer-contact">
              {site.email && <a href={site.emailHref}>{site.email}</a>}
              {site.socialLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            </div>
          )}
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} Beyonex</div>
      </div>
    </footer>
  );
}
