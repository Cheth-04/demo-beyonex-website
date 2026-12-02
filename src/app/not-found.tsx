import { ButtonLink, PageIntro } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <div className="container inner-page">
      <PageIntro label="Page unavailable" title="We couldn’t find that page." description="Use the navigation to explore Beyonex or return to the homepage." />
      <ButtonLink href="/">Back to home</ButtonLink>
    </div>
  );
}
