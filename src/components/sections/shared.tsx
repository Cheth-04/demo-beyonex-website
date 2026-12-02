import { Check, ChevronRight } from "lucide-react";
import { principles, process } from "@/data/content";
import { icons } from "@/components/ui/icons";
import { ButtonLink, SectionHeading } from "@/components/ui/primitives";

export function ProcessSteps() {
  return (
    <ol className="process-steps">
      {process.map(({ title, detail }, index) => (
        <li key={title}>
          <div className="step-index" aria-hidden="true">
            <span>{String(index + 1).padStart(2, "0")}</span>
            {index < process.length - 1 && <ChevronRight size={15} />}
          </div>
          <h3>{title}</h3>
          <p>{detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function Principles() {
  return (
    <ul className="principles">
      {principles.map(({ title, detail, icon }) => {
        const Icon = icons[icon];
        return (
          <li key={title}>
            <span className="icon-tile"><Icon aria-hidden="true" size={20} /></span>
            <div><h3>{title}</h3><p>{detail}</p></div>
          </li>
        );
      })}
    </ul>
  );
}

export function FeatureList({ items }: { items: readonly string[] }) {
  return (
    <ul className="feature-list">
      {items.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
    </ul>
  );
}

export function ContactCta({
  title = "What would you like to build?",
  description = "Share what you need to improve or create, and we can work out where to begin.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="container section" aria-labelledby="contact-cta-title">
      <div className="contact-cta">
        <SectionHeading id="contact-cta-title" title={title} description={description} />
        <ButtonLink href="/contact">Start a Project</ButtonLink>
      </div>
    </section>
  );
}
