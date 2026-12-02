import { ProjectCard } from "@/components/sections/cards";
import { ContactCta } from "@/components/sections/shared";
import { PageIntro } from "@/components/ui/primitives";
import { projects } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Review Beyonex technical demonstrations in applied AI, incident triage, document processing, and infrastructure engineering.";

export const metadata = pageMetadata({ title: "Portfolio", description, path: "/portfolio" });

export default function PortfolioPage() {
  return (
    <>
      <div className="container">
        <PageIntro label="Portfolio" title="Engineering in practice." description="Four technical demonstrations that explore how we design AI applications, automation workflows and infrastructure." />
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} heading="h2" />)}
        </div>
      </div>
      <ContactCta />
    </>
  );
}
