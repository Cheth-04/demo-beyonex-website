import Link from "next/link";
import type { Project, Service, Solution } from "@/data/content";
import { Diagram } from "@/components/ui/diagram";
import { icons } from "@/components/ui/icons";
import { ButtonLink, Tags } from "@/components/ui/primitives";
import { FeatureList } from "./shared";

export function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  const Icon = icons[service.icon];

  if (detailed) {
    return (
      <article className="service-detail" id={service.slug}>
        <div>
          <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
          <h2>{service.title}</h2>
          <p>{service.benefit}</p>
        </div>
        <FeatureList items={service.features} />
      </article>
    );
  }

  return (
    <article className="service-card">
      <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
      <h3><Link className="card-link" href={`/services#${service.slug}`}>{service.cardTitle}</Link></h3>
      <p>{service.short}</p>
    </article>
  );
}

export function SolutionCard({ solution }: { solution: Solution }) {
  const Icon = icons[solution.icon];

  return (
    <article className="solution-card" id={solution.slug}>
      <header>
        <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
        <span className="status-label">{solution.status}</span>
      </header>
      <h3>{solution.name}</h3>
      <p>{solution.short}</p>
      <Link className="text-link" href={`/solutions#${solution.slug}`}>Explore {solution.name}</Link>
    </article>
  );
}

export function SolutionDetail({ solution }: { solution: Solution }) {
  return (
    <article className="solution-detail" id={solution.slug}>
      <div className="solution-art"><Diagram kind={solution.visual} /></div>
      <div className="solution-copy">
        <span className="status-label">{solution.status}</span>
        <h2>{solution.name}</h2>
        <p>{solution.description}</p>
        <FeatureList items={solution.features} />
        <ButtonLink href={`/contact?solution=${solution.slug}`} variant="secondary">Enquire about {solution.name}</ButtonLink>
      </div>
    </article>
  );
}

export function ProjectCard({ project, heading: Heading = "h3" }: { project: Project; heading?: "h2" | "h3" }) {
  return (
    <article className="project-card">
      <Diagram kind={project.visual} />
      <div className="project-copy">
        <p className="project-category">{project.category} <span aria-hidden="true">/</span> Technical demonstration</p>
        <Heading><Link className="card-link" href={`/portfolio/${project.slug}`}>{project.title}</Link></Heading>
        <p>{project.summary}</p>
        <Tags items={project.technologies} />
      </div>
    </article>
  );
}
