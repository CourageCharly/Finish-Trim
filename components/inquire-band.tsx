import PageWrapper from "@/components/page-wrapper";
import { consultation, messageLink } from "@/lib/site";

export default function InquireBand() {
  return (
    <section className="bg-sand">
      <PageWrapper className="flex flex-col items-start gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <div className="max-w-[40rem]">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">
            Consultation
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
            Tell us about the house.
          </h2>
          <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-muted">
            Book a consultation for {consultation.fee}. Message us on WhatsApp, and we talk through the rooms, the timing, and what the house needs.
          </p>
        </div>
        <a
          href={messageLink("Hello finish & Trim, I would like to talk about a project.")}
          className="btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Talk to us
        </a>
      </PageWrapper>
    </section>
  );
}
