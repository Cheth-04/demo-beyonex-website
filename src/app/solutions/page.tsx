import { SolutionDetail } from "@/components/sections/cards";
import { PageIntro } from "@/components/ui/primitives";
import { solutions } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Explore Beyonex LeadFlow, Assist and Deploy, three proposed solutions for customer enquiries, business knowledge and application operations.";

export const metadata = pageMetadata({ title: "Solutions", description, path: "/solutions" });

export default function SolutionsPage() {
  return (
    <div className="container inner-page">
      <PageIntro label="Solutions" title="Focused solutions for recurring work." description="We’re developing three ways to help businesses manage enquiries, find answers and run applications. Tell us which idea fits your project and what you need it to do." />
      <div className="detail-stack">
        {solutions.map((solution) => <SolutionDetail key={solution.slug} solution={solution} />)}
      </div>
    </div>
  );
}
