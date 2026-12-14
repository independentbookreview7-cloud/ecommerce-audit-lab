import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PortfolioVisual } from "@/components/site/PortfolioVisual";
import { SampleBadge } from "@/components/site/SampleBadge";
import { categoryLabel, getProject } from "@/lib/portfolio";

export const Route = createFileRoute("/portfolio/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found — StoreSignal" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.title} — StoreSignal ${loaderData.isSample ? "Sample Project" : "Portfolio"}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectError,
});

function ProjectNotFound() {
  return (
    <div className="container-site py-24 text-center">
      <h1 className="text-4xl font-bold">Project not found</h1>
      <p className="mt-3 text-muted-foreground">This portfolio project does not exist.</p>
      <Link to="/portfolio" className="btn btn-ink mt-6">
        Back to the portfolio
      </Link>
    </div>
  );
}

function ProjectError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-site py-24 text-center">
      <h1 className="text-4xl font-bold">This project didn't load</h1>
      <Link to="/portfolio" className="btn btn-ink mt-6">
        Back to the portfolio
      </Link>
    </div>
  );
}

function ProjectPage() {
  const project = Route.useLoaderData();

  return (
    <>
      <section className="border-b border-border bg-paper">
        <div className="container-site py-12 sm:py-16">
          <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-semibold text-signal-strong">
            <ArrowLeft className="size-4" /> All portfolio projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <SampleBadge isSample={project.isSample} />
            <span className="eyebrow text-muted-foreground">{categoryLabel(project.category)}</span>
          </div>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold sm:text-5xl">{project.title}</h1>
          <p className="mt-3 text-muted-foreground">
            {project.brand} · {project.brandDescription}
          </p>
          {project.isSample ? (
            <p className="mt-6 max-w-3xl rounded-md border border-signal bg-accent p-4 text-sm leading-relaxed">
              This is a demonstration project. {project.brand} is a fictional brand created to show
              how StoreSignal works. It is not a client and no real results are shown.
            </p>
          ) : null}
        </div>
      </section>

      <section className="container-site grid gap-12 py-14 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-10">
          <div>
            <h2 className="eyebrow text-signal-strong">Project overview</h2>
            <p className="mt-3 text-lg leading-relaxed">{project.overview}</p>
          </div>
          <div>
            <h2 className="eyebrow text-signal-strong">The business challenge</h2>
            <p className="mt-3 leading-relaxed">{project.challenge}</p>
          </div>
          <div>
            <h2 className="eyebrow text-signal-strong">Research and work completed</h2>
            <ul className="mt-3">
              {project.work.map((item) => (
                <li key={item} className="border-t border-border py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-signal-strong">Recommendations and improvements</h2>
            <ol className="mt-3">
              {project.recommendations.map((item, i) => (
                <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-t border-border py-3">
                  <span className="font-mono text-sm text-signal-strong">0{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <PortfolioVisual project={project} />
          <p className="mt-3 text-sm text-muted-foreground">
            {project.visual.caption}
            {project.isSample ? " — illustrative mockup for a fictional brand." : ""}
          </p>
        </div>
      </section>

      <CtaBand
        title="Want this kind of work for your Shopify store?"
        text="Tell us about your store and we will talk through what a project could look like."
        primaryLabel="Discuss Your Shopify Project"
      />
    </>
  );
}
