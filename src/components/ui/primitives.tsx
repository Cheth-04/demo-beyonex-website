import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`brand${footer ? " brand--footer" : ""}`} href="/" aria-label="Beyonex home">
      <Image src="/brand/logo-icon.svg" width={35} height={29} alt="" />
      <span>Beyonex</span>
    </Link>
  );
}

export function ButtonLink({
  href, children, variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return <Link className={`button button--${variant}`} href={href}>{children}</Link>;
}

export function SectionHeading({
  label, title, description, id,
}: {
  label?: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function PageIntro({
  label, title, description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="intro-description">{description}</p>
    </div>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
