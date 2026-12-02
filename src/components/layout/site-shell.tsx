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
  const hasContact = site.email || site.socialLinks.length > 0 || site.whatsappHref;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Brand footer />
            <p>{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="footer-nav">
              {navigation.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
            </ul>
          </nav>
          {hasContact && (
            <ul className="footer-contact" aria-label="Contact and profiles">
              {site.email && <li><a href={site.emailHref}>{site.email}</a></li>}
              {site.whatsappHref && <li><a href={site.whatsappHref}>WhatsApp</a></li>}
              {site.socialLinks.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
            </ul>
          )}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Beyonex</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
