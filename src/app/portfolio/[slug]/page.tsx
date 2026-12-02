import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectImage } from "@/components/sections/cards";
import { ContactCta } from "@/components/sections/shared";
import { Diagram } from "@/components/ui/diagram";
import { PageIntro, Tags } from "@/components/ui/primitives";
import { projects } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return pageMetadata({ title: project.title, description: project.summary, path: `/portfolio/${slug}` });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const mediaLinks = [
    { title: "Watch demo video", href: project.demoVideoUrl },
    { title: "View GitHub repository", href: project.githubRepositoryUrl },
    { title: "Open live demo", href: project.liveDemoUrl },
  ];
  const implementation = project.implementationDetails?.length ? project.implementationDetails : undefined;
  const verifiedResults = project.verifiedResults;

  return (
    <>
      <div className="container">
        <div className="breadcrumb"><Link className="text-link" href="/portfolio">All demonstrations</Link></div>
        <PageIntro label={`${project.category} / Technical demonstration`} title={project.title} description={project.summary} />
        <article className="case-study">
          <div className="case-art">
            {project.screenshots?.length
              ? project.screenshots.map((screenshot) => (
                <figure key={screenshot.src}>
                  <ProjectImage screenshot={screenshot} />
                  {screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}
                </figure>
              ))
              : <Diagram kind={project.visual} />}
          </div>
          <div className="case-copy">
            {mediaLinks.some(({ href }) => href) && (
              <div className="button-row">
                {mediaLinks.map(({ title, href }) => href && <a key={title} className="button button--secondary" href={href}>{title}</a>)}
              </div>
            )}
            {project.problemStatement && (
              <section>
                <h2>Problem</h2>
                <p>{project.problemStatement}</p>
              </section>
            )}
            <section>
              <h2>{project.solutionOverview ? "Solution overview" : "Design focus"}</h2>
              <p>{project.solutionOverview || project.focus}</p>
            </section>
            <section>
              <h2>{implementation ? "Implementation details" : "How it works"}</h2>
              <ol>{(implementation ?? project.steps).map((step) => <li key={step}>{step}</li>)}</ol>
            </section>
            {verifiedResults && verifiedResults.length > 0 && (
              <section>
                <h2>Verified results</h2>
                <ul>{verifiedResults.map((result) => <li key={result}>{result}</li>)}</ul>
              </section>
            )}
            <section>
              <h2>Technologies</h2>
              <Tags items={project.technologies} />
            </section>
          </div>
        </article>
      </div>
      <ContactCta title="Working on a similar problem?" />
    </>
  );
}
