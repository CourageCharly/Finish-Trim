import type { Metadata } from "next";
import PageWrapper from "@/components/page-wrapper";
import Photo from "@/components/photo";
import { consultation, messageLink } from "@/lib/site";

const rooms = [
  {
    src: "/images/parlor.jpg",
    alt: "Accent chairs in a modern Nigerian lounge",
  },
  {
    src: "/images/dining.jpg",
    alt: "A dining room in a modern Nigerian house",
  },
  {
    src: "/images/bedroom.jpg",
    alt: "A bedroom in a modern Nigerian house",
  },
];

export const metadata: Metadata = {
  title: "Consultation",
  description: `Book a Finish & Trim consultation for ${consultation.fee}. Talk to us opens WhatsApp.`,
};

export default function ConsultationPage() {
  return (
    <main className="bg-ivory pt-16 sm:pt-20">
      <section>
        <PageWrapper className="py-12 sm:py-16 lg:py-24">
          <article className="rise grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">
                Consultation
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
                Tell us about the house.
              </h1>
              <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-muted">
                Book a consultation for {consultation.fee}. Message us on WhatsApp, and we talk through the rooms, the timing, and what the house needs.
              </p>
              <a
                href={messageLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-8"
              >
                Talk to us
              </a>
            </div>
            <Photo
              src="/images/shore.jpg"
              alt="A cream sofa in a modern Nigerian living room"
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
              className="aspect-[4/3] lg:col-span-6"
            />
          </article>
          <div className="rise mt-4 grid grid-cols-3 gap-3 sm:mt-6 sm:gap-4">
          {rooms.map((room) => (
            <Photo
              key={room.src}
              src={room.src}
              alt={room.alt}
              sizes="(min-width: 1024px) 30vw, 33vw"
              className="aspect-[4/3]"
            />
            ))}
          </div>
        </PageWrapper>
      </section>
    </main>
  );
}
