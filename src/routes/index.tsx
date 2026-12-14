import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { ProjectCard } from "@/components/site/ProjectCard";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";
import { CORE_SERVICES } from "@/lib/site";

const TITLE = "StoreSignal — Shopify store audits, optimization and marketing";
const DESCRIPTION =
  "StoreSignal supports Shopify merchants with research, store audits, optimization and marketing strategy. Request a Shopify audit or consultation.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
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
  component: Index,
});

const AUDIT_ROWS: [string, string][] = [
  ["Navigation and collections", "Review"],
  ["Product page content", "Improve"],
  ["Cart and checkout path", "Review"],
  ["Mobile storefront", "Improve"],
  ["On-page SEO basics", "Improve"],
];

const FEATURED = ["fernhollow-tea-store-audit", "kettle-clay-product-page", "tidewater-instagram-content-calendar"];

function Index() {
  const featured = PORTFOLIO_PROJECTS.filter((p) => FEATURED.includes(p.slug));

  return (
    <>
      <section className="border-b border-border">
        <div className="container-site grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-signal-strong">For Shopify merchants</p>
            <h1 className="mt-5 text-5xl leading-[1.02] font-extrabold sm:text-6xl lg:text-7xl">
              See what your Shopify store is telling you.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              StoreSignal reviews your Shopify store, researches your market and gives you a clear,
              prioritised plan for your storefront and your marketing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-signal px-7 py-4 text-base">
                Request a Shopify Audit
              </Link>
              <Link to="/services" className="btn btn-outline px-7 py-4 text-base">
                See our services
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 -z-10 rotate-2 rounded-xl bg-signal/25" aria-hidden="true" />
            <div className="rounded-lg border border-border bg-card p-6 shadow-lift">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-muted-foreground">Store audit — example layout</p>
                <span className="eyebrow rounded-sm bg-signal px-2 py-1 text-signal-foreground">
                  Illustration
                </span>
              </div>
              <ul className="mt-5">
                {AUDIT_ROWS.map(([area, status], i) => (
                  <li
                    key={area}
                    className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-t border-border py-3 text-sm"
                  >
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    <span>{area}</span>
                    <span className="rounded-sm bg-accent px-2 py-0.5 font-mono text-xs">{status}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-end gap-1.5" aria-hidden="true">
                {[30, 45, 38, 60, 52, 75, 90].map((h, i) => (
                  <span
                    key={i}
                    className={`w-full rounded-sm ${i === 6 ? "bg-signal" : "bg-secondary"}`}
                    style={{ height: `${h * 0.6}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-site py-16 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow text-signal-strong">What we do</p>
              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">More Than a Shopify Store Audit</h2>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              An audit shows where your store stands. StoreSignal also supports Shopify merchants
              with research, store optimization and marketing strategy, so the findings turn into a
              plan you can act on.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((service, i) => (
              <article key={service.id} className="flex flex-col rounded-lg border border-border bg-card p-6">
                <span className="font-mono text-sm text-signal-strong">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>
                <Link
                  to={service.to}
                  aria-label={`Learn more about ${service.title}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-strong"
                >
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/portfolio" className="btn btn-ink px-7 py-4 text-base">
              Explore Our Portfolio
            </Link>
            <Link to="/contact" className="btn btn-outline px-7 py-4 text-base">
              Request a Shopify Consultation
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container-site py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-signal-strong">Demonstration portfolio</p>
              <h2 className="mt-4 text-4xl font-bold">How the work looks</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                These are sample projects using fictional brands. They show the kind of Shopify
                work StoreSignal provides, not completed client work.
              </p>
            </div>
            <Link to="/portfolio" className="inline-flex items-center gap-1.5 font-semibold text-signal-strong">
              View all samples <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to look at your Shopify store?"
        text="Tell us about your store and what you would like reviewed. We will reply by email."
        primaryLabel="Request a Shopify Consultation"
      />
    </>
  );
}
