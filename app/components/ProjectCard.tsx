import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "../data/project";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#0c2133]/10 bg-white shadow-[0_16px_45px_rgba(12,33,51,0.06)] sm:rounded-[28px]">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.name}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#cbd8df]"
      >
        <ProjectVisual project={project} sizes="(min-width: 768px) 50vw, 100vw" />
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
        <h3 className="text-3xl font-medium leading-[1.03] tracking-[-0.05em] sm:text-4xl">
          {project.name}
        </h3>
        <p className="mt-5 text-sm leading-7 text-[#536675]">{project.summary}</p>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="rounded-full border border-[#0c2133]/14 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#536675]"
            >
              {service}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-9">
          <Link
            href={`/projects/${project.slug}`}
            className="group/link inline-flex items-center gap-3 border-b border-[#0c2133] pb-1.5 text-sm font-semibold"
          >
            {project.kind === "product" ? "View product" : "View project"}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </Link>
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#536675] transition-colors hover:text-[#0c2133]"
            >
              Live website
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
