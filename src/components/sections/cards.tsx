import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectScreenshot, Service, Solution } from "@/data/content";
import { Diagram } from "@/components/ui/diagram";
import { icons } from "@/components/ui/icons";
import { ButtonLink, Tags } from "@/components/ui/primitives";
import { FeatureList } from "./shared";

const serviceDetails = [
  { key: "problems", title: "Problems we help solve" },
  { key: "useCases", title: "Practical use cases" },
  { key: "deliverables", title: "Typical deliverables" },
] as const;

export function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  const Icon = icons[service.icon];

  if (detailed) {
    return (
      <article className="service-detail" id={service.slug}>
        <header className="service-detail-intro">
          <div className="service-detail-title">
            <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
            <h2>{service.title}</h2>
          </div>
          <p>{service.benefit}</p>
        </header>
        <div className="service-detail-grid">
          {serviceDetails.map(({ key, title }) => (
            <div key={key}>
              <h3>{title}</h3>
              <ul>{service[key].map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
        <ButtonLink href={`/contact?service=${service.slug}`} variant="secondary">{service.enquiryLabel}</ButtonLink>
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

export function ProjectImage({ screenshot, inCard = false }: { screenshot: ProjectScreenshot; inCard?: boolean }) {
  const { src, width, height, alt } = screenshot;
  return (
    <Image
      className="project-image"
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes={inCard ? "(max-width: 640px) 100vw, (max-width: 1296px) 50vw, 590px" : "(max-width: 1296px) 100vw, 1200px"}
    />
  );
}

export function ProjectCard({ project, heading: Heading = "h3" }: { project: Project; heading?: "h2" | "h3" }) {
  const screenshot = project.screenshots?.[0];
  return (
    <article className="project-card">
      {screenshot ? <ProjectImage screenshot={screenshot} inCard /> : <Diagram kind={project.visual} />}
      <div className="project-copy">
        <p className="project-category">{project.category} <span aria-hidden="true">/</span> Technical demonstration</p>
        <Heading>{project.title}</Heading>
        <p>{project.summary}</p>
        <Tags items={project.technologies} />
        <Link className="text-link card-link" href={`/portfolio/${project.slug}`}>
          View Project<span className="sr-only"> — {project.title}</span>
        </Link>
      </div>
    </article>
  );
}
