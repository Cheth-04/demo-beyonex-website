import Link from "next/link";
import { PageIntro } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/metadata";

const description = "Learn how Beyonex handles website visits and project enquiry drafts.";

export const metadata = pageMetadata({ title: "Privacy", description, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <div className="container inner-page">
      <PageIntro label="Beyonex" title="Privacy" description={description} />
      <div className="privacy-copy">
        <section>
          <h2>Project enquiries</h2>
          <p>
            The enquiry form uses the details you enter to prepare an email draft in your browser. Preparing the draft keeps those details on your device. You can review the draft, copy it to your clipboard or open it in your email app when an enquiry address is configured.
          </p>
          <p>
            Your email app handles the message when you choose to open the draft and send it. If you contact Beyonex by email or WhatsApp, we use the information you share to respond to your enquiry. Those services handle messages under their own privacy policies.
          </p>
        </section>
        <section>
          <h2>Website visits</h2>
          <p>
            This website runs without analytics or advertising trackers. Depending on the hosting provider, routine server logs may record information such as the requested page, time and IP address. External sites you choose to visit have their own privacy policies.
          </p>
        </section>
        <section>
          <h2>Questions</h2>
          <p>For privacy questions, see the available options on the <Link className="privacy-link" href="/contact">contact page</Link>.</p>
        </section>
      </div>
    </div>
  );
}
