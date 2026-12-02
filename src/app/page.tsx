import Image from "next/image";
import Link from "next/link";
import { Cloud, CodeXml, Workflow } from "lucide-react";
import { ProjectCard, ServiceCard, SolutionCard } from "@/components/sections/cards";
import { ContactCta, Principles, ProcessSteps } from "@/components/sections/shared";
import { ButtonLink, SectionHeading, Tags } from "@/components/ui/primitives";
import { site } from "@/config/site";
import { projects, services, solutions } from "@/data/content";
import { organizationJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: site.name, description: site.description, path: "/" });

const capabilities = [
  { title: "Web & software", icon: CodeXml, tools: ["Next.js", "React", "TypeScript", "Python", "FastAPI"] },
  { title: "Automation & AI", icon: Workflow, tools: ["n8n", "LLM integration", "Qdrant", "Vector embeddings"] },
  { title: "Infrastructure & operations", icon: Cloud, tools: ["Linux", "Docker", "Kubernetes", "Prometheus", "Grafana", "Ceph"] },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd() }} />
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span aria-hidden="true" />{site.tagline}</p>
            <h1>Build smarter.<br /><span>Go beyond.</span></h1>
            <p className="hero-description">{site.description}</p>
            <div className="button-row">
              <ButtonLink href="/contact">Start a Project</ButtonLink>
              <ButtonLink href="/solutions" variant="secondary">Explore Solutions</ButtonLink>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <Image src="/images/hero-geometry.svg" alt="" width={720} height={600} preload />
          </div>
        </div>
      </section>

      <div className="discipline-strip">
        <ul className="container">
          <li><Workflow size={17} aria-hidden="true" />Automation &amp; AI</li>
          <li><CodeXml size={17} aria-hidden="true" />Web &amp; Software</li>
          <li><Cloud size={17} aria-hidden="true" />Cloud &amp; Infrastructure</li>
        </ul>
      </div>

      <section className="container section" aria-labelledby="services-title">
        <div className="section-top">
          <SectionHeading id="services-title" label="Services" title="What we build." description="Tell us where work gets stuck. We’ll help you find a practical place to start." />
          <Link className="text-link" href="/services">View all services</Link>
        </div>
        <div className="service-grid">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </section>

      <section className="surface-band" aria-labelledby="solutions-title">
        <div className="container section">
          <div className="section-top">
            <SectionHeading id="solutions-title" label="Solutions" title="Built around common needs." description="Explore the solutions we’re developing for enquiry management, business knowledge and infrastructure." />
            <Link className="text-link" href="/solutions">View all solutions</Link>
          </div>
          <div className="solution-grid">
            {solutions.map((solution) => <SolutionCard key={solution.slug} solution={solution} />)}
          </div>
        </div>
      </section>

      <section className="container section split-section" aria-labelledby="why-title">
        <SectionHeading id="why-title" label="Why Beyonex" title="Good software starts with how you work." description="As an independent technology brand, we work directly with your team to understand the problem and build a solution you can maintain." />
        <Principles />
      </section>

      <section className="surface-band" aria-labelledby="process-title">
        <div className="container section">
          <SectionHeading id="process-title" label="Our process" title="From first conversation to handover." />
          <ProcessSteps />
        </div>
      </section>

      <section className="container section" aria-labelledby="capabilities-title">
        <SectionHeading id="capabilities-title" label="Technology" title="Tools we work with." />
        <div className="capability-grid">
          {capabilities.map(({ title, icon: Icon, tools }) => (
            <div className="capability" key={title}>
              <Icon size={21} aria-hidden="true" />
              <h3>{title}</h3>
              <Tags items={tools} />
            </div>
          ))}
        </div>
      </section>

      <section className="surface-band" aria-labelledby="projects-title">
        <div className="container section">
          <div className="section-top">
            <SectionHeading id="projects-title" label="Portfolio" title="Engineering in practice." description="Technical demonstrations that show how we approach design and implementation." />
            <Link className="text-link" href="/portfolio">View the portfolio</Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 2).map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
