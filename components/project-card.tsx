import Link from "next/link";
import Photo from "@/components/photo";
import type { projects } from "@/lib/site";
import { cn } from "@/lib";

type Project = (typeof projects)[number];

export default function ProjectCard({
  project,
  className,
  large,
}: {
  project: Project;
  className?: string;
  large?: boolean;
}) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={cn("rise group block outline-none", className)}>
      <Photo
        src={project.cover.src}
        alt={project.cover.alt}
        sizes={large ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
        zoom
        className={large ? "aspect-[4/5] sm:aspect-[5/4]" : "aspect-[3/2]"}
      />
      <div className="pt-4">
        <h3 className="font-serif text-2xl text-ink group-focus-visible:underline">{project.title}</h3>
        <p className="mt-1 text-sm text-stone">
          {project.location} · {project.typology}
        </p>
      </div>
    </Link>
  );
}
