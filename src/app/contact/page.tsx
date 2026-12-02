import { Mail } from "lucide-react";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { PageIntro } from "@/components/ui/primitives";
import { site } from "@/config/site";
import { services, solutions } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Tell Beyonex about your project and prepare an email enquiry about automation, AI, software, or infrastructure.";
export const metadata = pageMetadata({ title: "Contact", description, path: "/contact" });

const serviceOptions = [
  ...services.map(({ slug, title }) => ({ value: slug, label: title })),
  ...solutions.map(({ slug, name }) => ({ value: slug, label: name })),
  { value: "other", label: "Other / not sure yet" },
];

type ContactPageProps = { searchParams: Promise<{ service?: string | string[]; solution?: string | string[] }> };

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service, solution } = await searchParams;
  const initialService = services.find(({ slug }) => slug === service)?.slug
    ?? solutions.find(({ slug }) => slug === solution)?.slug
    ?? "";

  return (
    <div className="container inner-page contact-layout">
      <div className="contact-copy">
        <PageIntro label="Contact" title="Let’s talk about your project." description="Tell us what you want to build, what you need it to do and when you’d like to get started." />
        <div className="contact-note">
          <span className="icon-tile"><Mail size={20} aria-hidden="true" /></span>
          <div>
            <h2>Email enquiry</h2>
            <p id="draft-guidance">
              {site.email
                ? "Prepare a draft here, then open it and send it yourself from your email app."
                : "You can preview and copy a draft. The project enquiry email address is pending configuration."}
            </p>
            {site.email && <a className="text-link" href={site.emailHref}>{site.email}</a>}
          </div>
        </div>
      </div>
      <EnquiryForm key={initialService} emailHref={site.emailHref} serviceOptions={serviceOptions} initialService={initialService} />
    </div>
  );
}
