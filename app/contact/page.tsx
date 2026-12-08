import type { Metadata } from "next";
import PageWrapper from "@/components/page-wrapper";
import Photo from "@/components/photo";
import { messageLink, studio } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a message to Haven Interior Decor about a residential decoration project.",
};

export default function ContactPage() {
  return (
    <main className="bg-ivory">
      <section className="relative bg-sand">
        <div className="relative h-[68vh] min-h-[460px] max-h-[760px]">
          <Photo
            src="/images/shore-2.jpg"
            alt="A modern Nigerian living room seen from the garden"
            sizes="100vw"
            priority
            fillParent
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-haven-black/80 via-haven-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
            <PageWrapper>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ivory">Contact</p>
              <h1 className="mt-3 max-w-[14ch] font-serif text-4xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
                Send a message.
              </h1>
            </PageWrapper>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="grid gap-10 py-14 sm:py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
          <div className="rise border-t border-line pt-6">
            <h2 className="text-[0.72rem] uppercase tracking-[0.18em] text-stone">Phone</h2>
            <div className="mt-3 grid gap-1 text-base text-ink">
              {studio.phones.map((phone) => (
                <a key={phone.href} className="outline-none focus-visible:underline" href={phone.href}>
                  {phone.label}
                </a>
              ))}
            </div>
          </div>
          <div className="rise border-t border-line pt-6">
            <h2 className="text-[0.72rem] uppercase tracking-[0.18em] text-stone">Email</h2>
            <a
              className="mt-3 inline-block text-base text-ink outline-none focus-visible:underline"
              href={`mailto:${studio.email}`}
            >
              {studio.email}
            </a>
          </div>
          <div className="rise border-t border-line pt-6">
            <h2 className="text-[0.72rem] uppercase tracking-[0.18em] text-stone">Location</h2>
            <p className="mt-3 text-base text-ink">{studio.location}</p>
          </div>
          <div className="rise border-t border-line pt-6">
            <h2 className="text-[0.72rem] uppercase tracking-[0.18em] text-stone">Hours</h2>
            <p className="mt-3 max-w-[36rem] text-base text-ink">{studio.hours}</p>
          </div>
        </PageWrapper>
      </section>

      <section className="bg-sand">
        <PageWrapper className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-start lg:gap-16 lg:py-24">
          <div className="lg:col-span-5">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">Message</p>
            <a
              href={messageLink("Hello Haven, I would like to talk about a project.")}
              className="btn mt-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              Send a message
            </a>
            <h2 className="mt-8 font-serif text-4xl leading-tight text-ink sm:text-5xl">Write about the house.</h2>
            <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-muted">
              Send a WhatsApp message about the rooms, the timing, and whether you need decoration, materials, or someone through installation.
            </p>
            <p className="mt-4 max-w-[36rem] text-base leading-relaxed text-muted">
              To book a time,{" "}
              <a
                href={messageLink("Hello Haven, I would like to book a consultation.")}
                className="text-ink outline-none focus-visible:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                talk to us
              </a>
              .
            </p>
          </div>
          <div className="overflow-hidden border border-line bg-ivory lg:col-span-7">
            <iframe
              title="Map of Ajah, Lagos"
              src="https://maps.google.com/maps?q=Ajah,%20Lagos,%20Nigeria&z=14&output=embed"
              className="h-[320px] w-full border-0 sm:h-[420px] lg:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </PageWrapper>
      </section>
    </main>
  );
}
