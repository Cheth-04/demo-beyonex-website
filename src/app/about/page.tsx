import Image from "next/image";
import { ContactCta, Principles, ProcessSteps } from "@/components/sections/shared";
import { PageIntro, SectionHeading } from "@/components/ui/primitives";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

const description = "Beyonex is an independent technology solutions brand focused on practical engineering, maintainable software and responsible AI integration.";

export const metadata = pageMetadata({ title: "About", description, path: "/about" });

export default function AboutPage() {
  const founder = site.founder;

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
          <SectionHeading id="working-title" label="How we work" title="Build around the business." description="We help teams at businesses, startups, schools and agencies make everyday work easier. We start by learning what your team does and what needs to change." />
          <Principles />
        </div>
      </section>
      {founder && (
        <section className="container section" aria-labelledby="founder-name">
          <div className="founder-profile">
            {founder.photo && <Image {...founder.photo} className="founder-photo" alt="" sizes="160px" />}
            <div>
              <SectionHeading id="founder-name" label="Founder" title={founder.name} description={founder.background} />
              {founder.expertise && founder.expertise.length > 0 && (
                <ul className="tags" aria-label="Technical expertise">
                  {founder.expertise.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              )}
              {founder.linkedinUrl && <a className="text-link" href={founder.linkedinUrl}>View {founder.name} on LinkedIn</a>}
            </div>
          </div>
        </section>
      )}
      <section className="container section" aria-labelledby="about-process-title">
        <SectionHeading id="about-process-title" label="Our process" title="What a project looks like." />
        <ProcessSteps />
      </section>
      <ContactCta />
    </>
  );
}
