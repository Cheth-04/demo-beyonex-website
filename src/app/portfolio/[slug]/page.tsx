import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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

  return (
    <>
      <div className="container">
        <div className="breadcrumb"><Link className="text-link" href="/portfolio">All demonstrations</Link></div>
        <PageIntro label={`${project.category} / Technical demonstration`} title={project.title} description={project.summary} />
        <article className="case-study">
          <div className="case-art"><Diagram kind={project.visual} /></div>
          <div className="case-copy">
            <section>
              <h2>Design focus</h2>
              <p>{project.focus}</p>
            </section>
            <section>
              <h2>How it works</h2>
              <ol>{project.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </section>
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
