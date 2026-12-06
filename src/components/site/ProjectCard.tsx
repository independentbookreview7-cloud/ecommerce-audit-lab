import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { categoryLabel, type PortfolioProject } from "@/lib/portfolio";
import { PortfolioVisual } from "./PortfolioVisual";
import { SampleBadge } from "./SampleBadge";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lift">
      <div className="border-b border-border bg-paper p-4">
        <PortfolioVisual project={project} compact />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <SampleBadge isSample={project.isSample} />
          <span className="eyebrow text-muted-foreground">{categoryLabel(project.category)}</span>
        </div>
        <h3 className="mt-4 text-xl font-semibold">
          <Link
            to="/portfolio/$slug"
            params={{ slug: project.slug }}
            className="hover:text-signal-strong"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {project.brand} · {project.brandDescription}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed">{project.summary}</p>
        <Link
          to="/portfolio/$slug"
          params={{ slug: project.slug }}
          aria-label={`View project: ${project.title}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-strong"
        >
          View project <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
