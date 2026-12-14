import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from "@/lib/portfolio";

const TITLE = "Shopify Portfolio — StoreSignal Demonstration Projects";
const DESCRIPTION =
  "Demonstration portfolio of Shopify store audits, optimization, design, product pages, SEO, marketing campaigns and research from StoreSignal.";

export const Route = createFileRoute("/portfolio/")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const category = search["category"];
    return typeof category === "string" ? { category } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

const chip =
  "rounded-full border px-4 py-2 text-sm font-medium transition-colors";
const chipOn = "border-ink bg-ink text-ink-foreground";
const chipOff = "border-border bg-card hover:border-foreground";

function PortfolioPage() {
  const { category } = Route.useSearch();
  const active = PORTFOLIO_CATEGORIES.find((c) => c.slug === category);
  const projects = active
    ? PORTFOLIO_PROJECTS.filter((p) => p.category === active.slug)
    : PORTFOLIO_PROJECTS;
  const hasSamples = PORTFOLIO_PROJECTS.some((p) => p.isSample);

  return (
    <>
      <PageHero
        eyebrow={hasSamples ? "Demonstration Portfolio" : "Portfolio"}
        title="Shopify work, shown in detail"
        intro="Examples of the Shopify audits, optimization plans, marketing strategy and research StoreSignal provides."
      >
        <Link to="/contact" className="btn btn-signal px-7 py-4 text-base">
          Discuss Your Shopify Project
        </Link>
      </PageHero>

      <section className="container-site py-12 sm:py-16">
        {hasSamples ? (
          <p className="rounded-md border border-signal bg-accent p-4 text-sm leading-relaxed">
            <strong>About these examples:</strong> projects labelled "Sample Project" are
            demonstrations created by StoreSignal using fictional brands. They are not client work
            and show no real results. Any resemblance to a real business is coincidental.
          </p>
        ) : null}

        <nav aria-label="Portfolio categories" className="mt-8 flex flex-wrap gap-2">
          <Link to="/portfolio" search={{}} className={`${chip} ${active ? chipOff : chipOn}`}>
            All projects
          </Link>
          {PORTFOLIO_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/portfolio"
              search={{ category: c.slug }}
              aria-current={active?.slug === c.slug ? "page" : undefined}
              className={`${chip} ${active?.slug === c.slug ? chipOn : chipOff}`}
            >
              {c.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <CtaBand
        title="Have a Shopify project in mind?"
        text="Tell us about your store and what you would like to improve, research or promote."
        primaryLabel="Discuss Your Shopify Project"
      />
    </>
  );
}
