import { PageIntro } from "@/components/site";
export default function NotFound() {
  return (
    <>
      <PageIntro
        label="Page not found"
        title="Let’s get you back on track."
        description="This page is unavailable. Explore our power solutions or contact the team for help."
      />
      <div className="wrap not-found-links">
        <a className="button" href="/products/">
          Explore products ↗
        </a>
        <a className="text-link" href="/contact/">
          Contact us ↗
        </a>
      </div>
    </>
  );
}
