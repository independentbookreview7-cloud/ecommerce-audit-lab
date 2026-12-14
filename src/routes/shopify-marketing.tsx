import { createFileRoute, Link } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";

const TITLE = "Shopify Marketing Strategy — StoreSignal";
const DESCRIPTION =
  "Shopify marketing strategy from StoreSignal: SEO, social media, email, paid advertising research and product promotion for Shopify merchants.";

export const Route = createFileRoute("/shopify-marketing")({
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
  component: MarketingPage,
});

const SERVICE_GROUPS = [
  {
    id: "seo",
    title: "Shopify SEO and Organic Marketing",
    intro: "Help shoppers find your products through search.",
    items: [
      "Shopify store SEO research",
      "Product and collection keyword research",
      "Product page SEO recommendations",
      "Collection page SEO",
      "Meta titles and descriptions",
      "Image alt text recommendations",
      "Internal linking and site structure",
    ],
  },
  {
    id: "social",
    title: "Shopify Social Media Marketing",
    intro: "Turn social media attention into storefront visits.",
    items: [
      "Instagram marketing strategy for Shopify stores",
      "Facebook marketing strategy",
      "TikTok content ideas for product discovery",
      "Social media content planning",
      "Product promotion ideas",
      "Social media storefront traffic strategy",
    ],
  },
  {
    id: "email",
    title: "Shopify Email Marketing",
    intro: "Plan the emails that welcome, remind and bring customers back.",
    items: [
      "Welcome email strategy",
      "Abandoned-cart email recommendations",
      "Promotional email campaigns",
      "Product launch emails",
      "Customer retention campaigns",
    ],
  },
  {
    id: "paid",
    title: "Shopify Paid Advertising Research",
    intro: "Research and planning before you spend on advertising.",
    items: [
      "Facebook and Instagram advertising strategy",
      "Google Shopping and search advertising research",
      "Audience and competitor research",
      "Advertising campaign planning",
      "Product and offer recommendations",
    ],
  },
  {
    id: "promotion",
    title: "Shopify Product and Store Promotion",
    intro: "Position and promote your products through the year.",
    items: [
      "Product launch strategy",
      "Product positioning",
      "Promotional campaign ideas",
      "Seasonal marketing plans",
      "Competitor marketing research",
      "Customer acquisition and retention recommendations",
    ],
  },
] as const;

const PROCESS = [
  "Understand the Shopify store and its products.",
  "Research the target audience and competitors.",
  "Identify marketing opportunities.",
  "Develop a practical marketing strategy.",
  "Recommend improvements and next steps.",
  "Review performance when the required data is available.",
];

function MarketingPage() {
  const demos = PORTFOLIO_PROJECTS.filter((p) => p.isMarketingDemo);

  return (
    <>
      <PageHero
        eyebrow="Shopify Marketing"
        title="Marketing strategy for Shopify merchants"
        intro="StoreSignal helps Shopify merchants attract relevant visitors, improve product discovery and develop a marketing strategy grounded in research on their store, audience and competitors."
      >
        <Link to="/contact" className="btn btn-signal">
          Request a Shopify Consultation
        </Link>
        <a href="#demonstrations" className="btn btn-outline">
          See sample marketing work
        </a>
      </PageHero>

      <section className="container-site py-16 sm:py-20">
        <p className="eyebrow text-signal-strong">Marketing services</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-bold">Five areas of Shopify marketing</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SERVICE_GROUPS.map((group, i) => (
            <article
              key={group.id}
              id={group.id}
              className={`scroll-mt-24 rounded-lg border border-border bg-card p-7 ${i === 4 ? "md:col-span-2" : ""}`}
            >
              <span className="font-mono text-sm text-signal-strong">0{i + 1}</span>
              <h3 className="mt-3 text-2xl font-semibold">{group.title}</h3>
              <p className="mt-2 text-muted-foreground">{group.intro}</p>
              <ul className={`mt-5 grid gap-x-8 gap-y-2 text-sm ${i === 4 ? "sm:grid-cols-2" : ""}`}>
                {group.items.map((item) => (
                  <li key={item} className="border-t border-border py-2">
                    {item}
                  </li>
                ))}
              </ul>
              {group.id === "paid" ? (
                <p className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-md bg-accent p-4 text-sm leading-relaxed">
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    This is a research and strategy service. Advertising budgets and platform fees
                    are paid by you directly to the advertising platforms and are separate from
                    StoreSignal service fees.
                  </span>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="container-site py-16 sm:py-20">
          <p className="eyebrow text-signal">Our process</p>
          <h2 className="mt-4 text-4xl font-bold">The Shopify marketing process</h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-lg bg-ink-foreground/15 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((step, i) => (
              <li key={step} className="bg-ink p-6">
                <span className="font-display text-4xl font-bold text-signal">{i + 1}</span>
                <p className="mt-3 text-lg leading-snug">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="demonstrations" className="scroll-mt-20 bg-paper">
        <div className="container-site py-16 sm:py-20">
          <p className="eyebrow text-signal-strong">Demonstration portfolio</p>
          <h2 className="mt-4 text-4xl font-bold">Sample marketing work</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Every example below is a demonstration using a fictional brand. They show the format
            and thinking behind StoreSignal marketing work, not completed client work.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {demos.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Plan your Shopify marketing"
        text="Tell us about your store, your products and who you want to reach."
        primaryLabel="Request a Shopify Consultation"
      />
    </>
  );
}
