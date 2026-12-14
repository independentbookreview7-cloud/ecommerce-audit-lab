import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { CORE_SERVICES } from "@/lib/site";

const TITLE = "Shopify Services — StoreSignal";
const DESCRIPTION =
  "Shopify store audits, store optimization, Shopify marketing strategy, and store and product research for Shopify merchants.";

export const Route = createFileRoute("/services")({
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
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Shopify services built around research"
        intro="Four services that work on their own or together: understand your store, improve it, market it, and research what comes next."
      >
        <Link to="/contact" className="btn btn-signal">
          Request a Shopify Audit
        </Link>
        <Link to="/portfolio" className="btn btn-outline">
          Explore Our Portfolio
        </Link>
      </PageHero>

      <section className="container-site py-16 sm:py-20">
        <div className="divide-y divide-border border-y border-border">
          {CORE_SERVICES.map((service, i) => (
            <article
              key={service.id}
              id={service.id}
              className="grid scroll-mt-24 gap-6 py-10 md:grid-cols-[auto_1fr_1fr] md:gap-10"
            >
              <span className="font-mono text-sm text-signal-strong">0{i + 1}</span>
              <div>
                <h2 className="text-3xl font-bold">{service.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{service.summary}</p>
                {service.id === "marketing" ? (
                  <Link to="/shopify-marketing" className="btn btn-ink mt-6">
                    See Shopify Marketing in detail
                  </Link>
                ) : (
                  <Link to="/contact" className="btn btn-outline mt-6">
                    Ask about this service
                  </Link>
                )}
              </div>
              <ul className="space-y-3">
                {service.points.map((point) => (
                  <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
                    <Check className="mt-0.5 size-4 text-signal-strong" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        text="Describe your Shopify store and what you are trying to achieve, and we will suggest where to start."
        primaryLabel="Request a Shopify Consultation"
      />
    </>
  );
}
