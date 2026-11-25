import Link from "next/link";
import { selectionAdvice } from "@/lib/selection-advice";
import { SectionLabel } from "./site";
export function SelectionAdvice({ family = "ups" }: { family?: string }) {
  const advice = selectionAdvice[family] || selectionAdvice.ups;
  return (
    <section
      className="selection-advice"
      aria-label="Buying and enquiry advice"
    >
      <div className="advice-copy">
        <SectionLabel>MAKE A MORE INFORMED ENQUIRY</SectionLabel>
        <h2>{advice.title}</h2>
        {advice.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <Link
          prefetch={false}
          href={`/resources/${advice.guide}/`}
          className="text-link"
        >
          Read the selection guide
        </Link>
      </div>
      <div className="advice-checklist">
        <h3>Have these details ready</h3>
        <ul>
          {advice.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
        <p>
          A clearer brief helps the team confirm a suitable configuration,
          current price and the next step.
        </p>
        <Link prefetch={false} href="/contact/" className="button dark">
          Prepare your enquiry
        </Link>
      </div>
    </section>
  );
}
