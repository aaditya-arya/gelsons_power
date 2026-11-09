import type { Metadata } from "next";
import { PageIntro } from "@/components/site";
export const metadata: Metadata = {
  title: "Website Privacy",
  description:
    "How this Gelsons Power Solutions website handles the requirement planner and external links.",
  alternates: { canonical: "/privacy/" },
};
export default function Privacy() {
  return (
    <>
      <PageIntro
        label="Privacy"
        title="A straightforward browsing experience."
        description="How this website handles your information."
      />
      <article className="article-body">
        <section>
          <h2>The requirement planner</h2>
          <p>
            The call brief tool processes your entries in your browser. It does
            not submit them to Gelsons Power Solutions or save them in a website
            database. Copying a brief puts it on your device’s clipboard.
          </p>
        </section>
        <section>
          <h2>Calls and maps</h2>
          <p>
            Call links open your device’s dialler. Google Maps links open
            Google’s service, which has its own privacy terms. Details you share
            during a call are handled directly by the business.
          </p>
        </section>
        <section>
          <h2>Website operation</h2>
          <p>
            The website does not include advertising trackers or analytics
            scripts. Hosting providers may process technical request information
            to deliver and secure the website.
          </p>
        </section>
        <section>
          <h2>Questions</h2>
          <p>
            For questions about information shared with Gelsons Power Solutions,
            call 079 4279 4168.
          </p>
        </section>
      </article>
    </>
  );
}
