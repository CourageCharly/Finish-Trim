import PageWrapper from "@/components/page-wrapper";
import Photo from "@/components/photo";
import { consultation, messageLink } from "@/lib/site";

export default function InquireBand() {
  return (
    <section className="bg-sand">
      <PageWrapper className="grid items-center gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-6">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">
            Consultation
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
            Tell us about the house.
          </h2>
          <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-muted">
            Book a consultation for {consultation.fee}. Message us on WhatsApp, and we talk through the rooms, the timing, and what the house needs.
          </p>
          <a
            href={messageLink()}
            className="btn mt-8"
            target="_blank"
            rel="noopener noreferrer"
          >
            Talk to us
          </a>
        </div>
        <Photo
          src="/images/parlor.jpg"
          alt="Accent chairs in a modern Nigerian lounge"
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/3] lg:col-span-6"
        />
      </PageWrapper>
    </section>
  );
}
