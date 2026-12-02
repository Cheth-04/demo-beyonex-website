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
      <div className="container services-page">
        <PageIntro label="Services" title="Technology that makes work easier." description="Get help with the work that slows your team down, from answering customer questions to keeping applications running." />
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
