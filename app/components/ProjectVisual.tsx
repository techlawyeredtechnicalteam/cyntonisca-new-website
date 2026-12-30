import Image from "next/image";
import type { Project } from "../data/project";

type ProjectVisualProps = {
  project: Project;
  sizes: string;
  priority?: boolean;
};

/** Fills its positioned parent with the project screenshot, or a branded cover when there isn't one. */
export default function ProjectVisual({ project, sizes, priority = false }: ProjectVisualProps) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.imageAlt ?? project.name}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        style={{ objectPosition: project.imagePosition ?? "top" }}
      />
    );
  }

  const { logo, icon: Icon } = project;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[#0c2133] bg-[radial-gradient(circle_at_top_right,rgba(169,200,220,0.28),transparent_60%)] p-8 text-center text-white">
      {logo ? (
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          className="h-auto max-h-[48%] w-auto max-w-[80%] rounded-lg object-contain"
        />
      ) : (
        Icon && <Icon aria-hidden="true" className="h-14 w-14 text-[#a9c8dc]" strokeWidth={1.2} />
      )}
      <span aria-hidden="true" className="max-w-[24ch] text-xl font-medium leading-tight tracking-[-0.03em] sm:text-2xl">
        {project.coverText ?? project.name}
      </span>
    </div>
  );
}
