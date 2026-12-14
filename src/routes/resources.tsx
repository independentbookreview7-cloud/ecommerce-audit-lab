import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";

const TITLE = "Shopify Resources and Checklists — StoreSignal";
const DESCRIPTION =
  "Short, practical checklists for Shopify store owners: store self-review, product pages, Shopify SEO basics and preparing for paid advertising.";

export const Route = createFileRoute("/resources")({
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
  component: ResourcesPage,
});

const GUIDES = [
  {
    title: "Shopify store self-review checklist",
    intro: "Five checks to run on your own storefront before requesting an audit.",
    items: [
      "Open your store on a phone and try to find a specific product without using search.",
      "Check that shipping costs and delivery times are visible before the cart.",
      "Read your homepage as a stranger: is it clear what you sell and who it is for?",
      "Add a product to the cart and note every step to reach checkout.",
      "Check that your returns policy and contact details are easy to find.",
    ],
  },
  {
    title: "Shopify product page essentials",
    intro: "What a shopper needs to see before they are ready to buy.",
    items: [
      "Several photos, including scale and the product in use.",
      "A description that leads with what the product is for.",
      "Size, materials, ingredients or specifications in a short list.",
      "Delivery and returns information near the add-to-cart button.",
      "Clear variant names and prices for every option.",
    ],
  },
  {
    title: "Shopify SEO basics",
    intro: "Foundations to have in place on any Shopify store.",
    items: [
      "Give every product and collection a unique meta title and description.",
      "Use descriptive product titles that say what the product is.",
      "Write a short, useful description for each collection.",
      "Add descriptive alt text to product images.",
      "Link related collections and products to each other.",
    ],
  },
  {
    title: "Before you spend on advertising",
    intro: "Questions to answer before starting paid advertising for a Shopify store.",
    items: [
      "Which product or collection are you promoting, and why that one?",
      "Who is the advert for, and where do they spend time online?",
      "Does the page the advert leads to answer a new visitor's questions?",
      "What budget have you set aside for the advertising platforms themselves?",
      "How will you tell whether the campaign worked?",
    ],
  },
];

function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Practical checklists for Shopify store owners"
        intro="Short guides you can work through on your own store. They are general guidance, not a substitute for a review of your specific store."
      />

      <section className="container-site grid gap-6 py-16 md:grid-cols-2">
        {GUIDES.map((guide, i) => (
          <article key={guide.title} className="rounded-lg border border-border bg-card p-7">
            <span className="font-mono text-sm text-signal-strong">Checklist 0{i + 1}</span>
            <h2 className="mt-3 text-2xl font-semibold">{guide.title}</h2>
            <p className="mt-2 text-muted-foreground">{guide.intro}</p>
            <ol className="mt-5">
              {guide.items.map((item, n) => (
                <li
                  key={item}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border-t border-border py-3 text-sm leading-relaxed"
                >
                  <span className="font-mono text-muted-foreground">{n + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </section>

      <section className="bg-paper">
        <div className="container-site flex flex-wrap items-center justify-between gap-4 py-10">
          <p className="max-w-2xl text-lg">
            Want to see how these ideas look as finished work? Browse the demonstration portfolio.
          </p>
          <Link to="/portfolio" className="btn btn-ink">
            Explore Our Portfolio
          </Link>
        </div>
      </section>

      <CtaBand
        title="Prefer a second pair of eyes?"
        text="Request a Shopify store audit and receive a prioritised list of findings."
        primaryLabel="Request a Shopify Consultation"
      />
    </>
  );
}
