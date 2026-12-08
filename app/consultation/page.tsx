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
  description: `Book a finish & Trim consultation for ${consultation.fee}. Talk to us opens WhatsApp.`,
};

export default function ConsultationPage() {
  return (
    <main className="bg-ivory pt-16 sm:pt-20">
      <section>
        <PageWrapper className="py-12 sm:py-16 lg:py-24">
          <article className="rise grid overflow-hidden border border-line lg:grid-cols-2">
          <Photo
            src="/images/shore.jpg"
            alt="A cream sofa in a modern Nigerian living room"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            className="aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]"
          />
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-10 lg:p-14">
            <div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">
                Consultation
              </p>
              <h1 className="mt-4 font-serif text-5xl leading-[0.98] text-ink sm:text-6xl">
                Book a consultation
              </h1>
              <p className="mt-6 max-w-[36rem] text-base leading-relaxed text-muted sm:text-lg">
                A conversation about the house. Message us on WhatsApp, and we talk through the rooms and what you want to change.
              </p>
              <p className="mt-10 text-[0.72rem] uppercase tracking-[0.18em] text-stone">
                Consultation fee
              </p>
              <p className="mt-2 font-serif text-5xl text-ink">{consultation.fee}</p>
            </div>
            <a
              href={messageLink("Hello finish & Trim, I would like to book a consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn self-start"
            >
              Talk to us
            </a>
            </div>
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
