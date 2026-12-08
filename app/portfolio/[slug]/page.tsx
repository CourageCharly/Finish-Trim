import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import InquireBand from "@/components/inquire-band";
import PageWrapper from "@/components/page-wrapper";
import Photo from "@/components/photo";
import { getNextProjects, getProject, projects } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-sand" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const nextProjects = getNextProjects(project.slug);
  const gallery = project.gallery.slice(0, 3);

  return (
    <main className="bg-ivory pt-16 sm:pt-20">
      <header>
        <PageWrapper className="grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">
              {project.typology} · {project.year}
            </p>
            <h1 className="mt-4 max-w-[12ch] font-serif text-5xl leading-[0.95] text-ink sm:text-7xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base text-stone">{project.location}</p>
          </div>
          <p className="max-w-[36rem] text-lg leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
            {project.summary}
          </p>
        </PageWrapper>
      </header>

      <section className="bg-ivory">
        <PageWrapper>
          <Photo
            src={project.cover.src}
            alt={project.cover.alt}
            sizes="(min-width: 1280px) 1460px, 90vw"
            priority
            className="aspect-[2/1] min-h-[200px] w-full sm:aspect-[16/8] sm:min-h-[280px]"
          />
        </PageWrapper>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone lg:col-span-3">
            The room
          </p>
          <div className="grid gap-8 lg:col-span-8">
            {project.story.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "max-w-[40rem] font-serif text-3xl leading-snug text-ink sm:text-4xl"
                    : "max-w-[40rem] text-lg leading-relaxed text-muted"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </PageWrapper>
      </section>

      {gallery.length > 0 ? (
        <section className="bg-ivory">
          <PageWrapper className="py-12 sm:py-16">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">Gallery</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {gallery.map((image) => (
                <figure
                  key={image.src}
                  tabIndex={0}
                  className="group relative outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <Photo
                    src={image.src}
                    alt={image.alt}
                    sizes="(min-width: 640px) 30vw, 100vw"
                    zoom
                    className="aspect-[3/2]"
                  />
                  <figcaption className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-haven-black/80 via-haven-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                    <span className="max-w-[36rem] text-sm leading-relaxed text-ivory">{project.summary}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </PageWrapper>
        </section>
      ) : null}

      <section className="bg-haven-black text-ivory">
        <PageWrapper className="grid gap-14 py-14 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-7">
            <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ivory/50">Scope</h2>
            <ul className="mt-6 grid sm:grid-cols-2 sm:gap-x-10">
              {project.scope.map((item) => (
                <li key={item} className="border-t border-ivory/20 py-4 text-base leading-snug text-ivory">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ivory/50">Materials</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.materials.map((item) => (
                <li key={item} className="border border-ivory/30 px-4 py-2 text-sm text-ivory">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </PageWrapper>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="py-16 sm:py-20 lg:py-28">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">Next projects</p>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {nextProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}`}
                className="rise group block outline-none"
              >
                <Photo
                  src={item.cover.src}
                  alt={item.cover.alt}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  zoom
                  className="aspect-[3/2]"
                />
                <h2 className="mt-4 font-serif text-3xl text-ink group-focus-visible:underline">{item.title}</h2>
                <p className="mt-2 text-sm text-stone">
                  {item.location} · {item.typology}
                </p>
              </Link>
            ))}
          </div>
        </PageWrapper>
      </section>

      <InquireBand />
    </main>
  );
}
