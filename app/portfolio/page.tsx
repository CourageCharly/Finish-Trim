import type { Metadata } from "next";
import InquireBand from "@/components/inquire-band";
import PageWrapper from "@/components/page-wrapper";
import Photo from "@/components/photo";
import ProjectCard from "@/components/project-card";
import Testimonials from "@/components/testimonials";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected modern Nigerian houses by Finish & Trim, from Ikoyi living rooms to Banana Island dining.",
};

export default function PortfolioPage() {
  return (
    <main className="bg-ivory">
      <section className="relative bg-sand">
        <div className="relative h-[42vh] min-h-[260px] max-h-[380px] sm:h-[68vh] sm:min-h-[460px] sm:max-h-[760px]">
          <Photo
            src="/images/kitchen.jpg"
            alt="A walnut and marble kitchen in a modern Nigerian house"
            sizes="100vw"
            priority
            fillParent
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-haven-black/80 via-haven-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
            <PageWrapper>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ivory">Work</p>
              <h1 className="mt-3 max-w-[14ch] font-serif text-4xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
                Selected work.
              </h1>
            </PageWrapper>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="pb-10 pt-14 sm:pb-12 sm:pt-16 lg:pb-16 lg:pt-20">
          <p className="max-w-[40rem] text-lg leading-relaxed text-muted">
            Modern houses in Lagos and Abuja. Each project is a finished interior: sofa, chairs, marble, walnut, and the edit that makes them belong together.
          </p>
          <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-8">
            <ProjectCard project={projects[0]} className="lg:col-span-7" large />
            <div className="grid gap-8 lg:col-span-5">
              <ProjectCard project={projects[1]} />
              <ProjectCard project={projects[2]} />
            </div>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {projects.slice(3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </PageWrapper>
      </section>
      <Testimonials />
      <InquireBand />
    </main>
  );
}
