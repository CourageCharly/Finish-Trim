import type { Metadata } from "next";
import InquireBand from "@/components/inquire-band";
import PageWrapper from "@/components/page-wrapper";
import Photo from "@/components/photo";
import { orderLink, products, shopGroups } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Sofas, chairs, and tables from Finish & Trim. Order on WhatsApp.",
};

export default function ShopPage() {
  return (
    <main className="bg-ivory">
      <section className="relative bg-sand">
        <div className="relative h-[38vh] min-h-[240px] max-h-[340px] sm:h-[58vh] sm:min-h-[420px] sm:max-h-[680px]">
          <Photo
            src="/images/parlor.jpg"
            alt="Accent chairs in a modern Nigerian lounge"
            sizes="100vw"
            priority
            fillParent
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-haven-black/80 via-haven-black/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
            <PageWrapper>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ivory">Shop</p>
              <h1 className="mt-3 max-w-[14ch] font-serif text-4xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
                Pieces for the house.
              </h1>
            </PageWrapper>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="py-12 sm:py-16">
          <p className="max-w-[40rem] text-lg leading-relaxed text-muted">
            Seating and tables for a modern Nigerian house. Order on WhatsApp and we confirm availability.
          </p>
        </PageWrapper>
      </section>

      {shopGroups.map((group) => {
        const items = products.filter((product) => product.group === group.id);
        return (
          <section key={group.id} className="border-t border-line">
            <PageWrapper className="py-14 sm:py-16 lg:py-20">
              <div className="max-w-[36rem]">
                <h2 className="font-serif text-4xl text-ink sm:text-5xl">{group.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{group.text}</p>
              </div>
              <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => (
                  <article key={product.slug} className="rise group flex flex-col">
                    <Photo
                      src={product.image}
                      alt={product.alt}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      imageClassName={product.position}
                      className="aspect-square"
                      zoom
                    />
                    <h3 className="mt-4 font-serif text-3xl text-ink">{product.name}</h3>
                    <p className="mt-2 text-sm tracking-wide text-stone">{product.price}</p>
                    <p className="mt-3 max-w-[36rem] flex-1 text-base leading-relaxed text-muted">
                      {product.detail}
                    </p>
                    <a
                      href={orderLink()}
                      className="btn mt-5 self-start"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Order
                    </a>
                  </article>
                ))}
              </div>
            </PageWrapper>
          </section>
        );
      })}
      <InquireBand />
    </main>
  );
}
