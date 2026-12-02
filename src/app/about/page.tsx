import Image from "next/image";
import { ContactCta, Principles, ProcessSteps } from "@/components/sections/shared";
import { PageIntro, SectionHeading } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/metadata";

const description = "Beyonex is an independent technology solutions brand focused on practical engineering, maintainable software and responsible AI integration.";

export const metadata = pageMetadata({ title: "About", description, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <div className="container about-intro">
        <PageIntro label="About Beyonex" title="Practical engineering. Direct collaboration." description={description} />
        <div className="about-art" aria-hidden="true">
          <Image src="/images/hero-geometry.svg" width={720} height={600} alt="" loading="eager" />
        </div>
      </div>
      <section className="surface-band" aria-labelledby="working-title">
        <div className="container section split-section">
          <SectionHeading id="working-title" label="How we work" title="Build around the business." description="We work with businesses, startups, educational institutions and digital agencies to design software they can use, operate and extend. We start by learning how your team works and what you need to change." />
          <Principles />
        </div>
      </section>
      <section className="container section" aria-labelledby="about-process-title">
        <SectionHeading id="about-process-title" label="Our process" title="What a project looks like." />
        <ProcessSteps />
      </section>
      <ContactCta />
    </>
  );
}
