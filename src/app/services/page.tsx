import Link from "next/link";
import { ServiceCard } from "@/components/sections/cards";
import { ContactCta } from "@/components/sections/shared";
import { PageIntro } from "@/components/ui/primitives";
import { services } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Beyonex provides business automation, AI integration, website development, custom software and cloud infrastructure services.";

export const metadata = pageMetadata({ title: "Services", description, path: "/services" });

export default function ServicesPage() {
  return (
    <>
      <div className="container">
        <PageIntro label="Services" title="Engineering for the work that matters." description="From a single workflow to a custom application, we build and integrate technology around the way your business operates." />
        <nav className="page-index" aria-label="Service categories">
          {services.map(({ slug, title }) => <Link key={slug} href={`#${slug}`}>{title}</Link>)}
        </nav>
        <div className="detail-stack">
          {services.map((service) => <ServiceCard key={service.slug} service={service} detailed />)}
        </div>
      </div>
      <ContactCta />
    </>
  );
}
