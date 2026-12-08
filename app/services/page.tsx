import type { Metadata } from "next";
import InquireBand from "@/components/inquire-band";
import PageWrapper from "@/components/page-wrapper";
import Photo from "@/components/photo";
import Testimonials from "@/components/testimonials";
import { approach, services } from "@/lib/site";

const servicePhotos = [
  {
    src: "/images/shore.jpg",
    alt: "A cream sofa in a modern Nigerian living room",
  },
  {
    src: "/images/parlor.jpg",
    alt: "Accent chairs in a modern Nigerian lounge",
  },
  {
    src: "/images/kitchen.jpg",
    alt: "A walnut and marble kitchen opening to a tropical garden",
  },
  {
    src: "/images/bedroom.jpg",
    alt: "A walnut bed in oat linen in a modern Nigerian bedroom",
  },
];

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential decoration, styling, material direction, and project accompaniment from Finish & Trim.",
};

export default function ServicesPage() {
  return (
    <main className="bg-ivory">
      <section className="relative bg-sand">
        <div className="relative h-[38vh] min-h-[240px] max-h-[340px] sm:h-[58vh] sm:min-h-[420px] sm:max-h-[680px]">
          <Photo
            src="/images/marsh.jpg"
            alt="A sofa and chairs in a modern Nigerian sitting room"
            sizes="100vw"
            priority
            fillParent
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-haven-black/80 via-haven-black/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
            <PageWrapper>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ivory">Services</p>
              <h1 className="mt-3 max-w-[14ch] font-serif text-4xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
                Decoration, carried through.
              </h1>
            </PageWrapper>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="py-16 sm:py-20 lg:py-28">
          <p className="max-w-[40rem] text-lg leading-relaxed text-muted">
            We take rooms from a first conversation to the day the furniture is in place. The work is residential, with enough structure that makers and architects can follow the same palette.
          </p>
          <div className="mt-16 grid gap-16 lg:mt-24 lg:gap-24">
            {services.map((service, index) => {
              const photo = servicePhotos[index];
              const flip = index % 2 === 1;
              return (
                <article key={service.number} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <Photo
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className={`aspect-[4/3] lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
                  />
                  <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                    <p className="text-[0.72rem] tracking-[0.18em] text-stone">{service.number}</p>
                    <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">{service.title}</h2>
                    <p className="mt-4 max-w-[36rem] text-base leading-relaxed text-muted sm:text-lg">{service.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </PageWrapper>
      </section>

      <section className="bg-ink text-ivory">
        <PageWrapper className="py-16 sm:py-20 lg:py-28">
          <div className="max-w-[36rem]">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ivory/70">How a project moves</p>
            <h2 className="mt-3 font-serif text-4xl text-ivory sm:text-5xl">Three steps, then the room.</h2>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-16">
            {approach.map((step) => (
              <article key={step.number} className="border-t border-white/20 pt-6">
                <p className="font-serif text-5xl text-ivory">{step.number}</p>
                <h3 className="mt-4 font-serif text-3xl text-ivory">{step.title}</h3>
                <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-ivory/75">{step.text}</p>
              </article>
            ))}
          </div>
        </PageWrapper>
      </section>

      <Testimonials />
      <InquireBand />
    </main>
  );
}
