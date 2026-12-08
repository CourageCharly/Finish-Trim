import Link from "next/link";
import InquireBand from "@/components/inquire-band";
import PageWrapper from "@/components/page-wrapper";
import Photo from "@/components/photo";
import ProjectCard from "@/components/project-card";
import Testimonials from "@/components/testimonials";
import { products, orderLink } from "@/lib/shop";
import { approach, projects, services } from "@/lib/site";

const featured = [projects[0], projects[1], projects[2]];
const dining = projects.find((project) => project.slug === "lantern-dining") ?? projects[0];

export default function Home() {
  return (
    <main>
      <section className="bg-ivory">
        <PageWrapper className="relative min-h-[68svh] sm:min-h-[100svh]">
          <Photo
            src="/images/shore.jpg"
            alt="A cream sofa in a modern Nigerian living room with marble floors and garden glass"
            sizes="(min-width: 1280px) 1460px, 90vw"
            priority
            fillParent
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/80 via-transparent to-ink/55" />
          <div className="relative flex min-h-[68svh] flex-col justify-end pb-14 pt-28 sm:min-h-[100svh] sm:pb-16">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ivory">
              Interior decoration · Lagos
            </p>
            <h1 className="mt-4 max-w-[12ch] font-serif text-5xl leading-[0.95] text-ivory sm:text-7xl lg:text-8xl">
              A quieter kind of luxury
            </h1>
            <p className="mt-6 max-w-[36rem] text-base leading-relaxed text-ivory/90 sm:text-lg">
              Finish & Trim composes residential interiors with light, material, and proportion. We furnish, style, and stay through installation.
            </p>
          </div>
        </PageWrapper>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-end lg:py-32">
          <h2 className="font-serif text-4xl leading-tight text-ink sm:text-5xl lg:col-span-7 lg:text-6xl">
            The house is already there. The work is deciding how it feels to be in it.
          </h2>
          <p className="max-w-[36rem] text-base leading-relaxed text-muted lg:col-span-5 lg:text-lg">
            We decorate modern Nigerian houses, and we sell the sofa, chairs, and finishing pieces those rooms are built around.
          </p>
        </PageWrapper>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="pb-20 sm:pb-24 lg:pb-32">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">
                Selected work
              </p>
              <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Recent rooms</h2>
            </div>
            <Link
              href="/portfolio"
              className="hidden text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink outline-none focus-visible:underline sm:inline"
            >
              All projects
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
            <ProjectCard project={featured[0]} className="lg:col-span-7" large />
            <div className="grid gap-8 lg:col-span-5">
              <ProjectCard project={featured[1]} />
              <ProjectCard project={featured[2]} />
            </div>
          </div>

          <Link
            href="/portfolio"
            className="btn mt-10 sm:hidden"
          >
            All projects
          </Link>
        </PageWrapper>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="relative min-h-[44vh] sm:min-h-[70vh]">
          <Photo
            src="/images/dining.jpg"
            alt="Upholstered dining chairs around a walnut table in a modern Nigerian dining room"
            sizes="(min-width: 1280px) 1460px, 90vw"
            fillParent
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
          <div className="relative flex min-h-[44vh] flex-col justify-end py-12 sm:min-h-[70vh]">
            <h2 className="font-serif text-3xl text-ivory sm:text-4xl">{dining.title}</h2>
            <p className="mt-1 text-sm text-ivory/85">
              {dining.location} · {dining.typology}
            </p>
          </div>
        </PageWrapper>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="py-20 sm:py-24 lg:py-32">
          <div className="max-w-[36rem]">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">
              Services
            </p>
            <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">What we take on</h2>
          </div>
          <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.number} className="border-t border-line pt-6">
                <p className="text-[0.72rem] tracking-[0.18em] text-stone">{service.number}</p>
                <h3 className="mt-3 font-serif text-3xl text-ink">{service.title}</h3>
                <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-muted">{service.text}</p>
              </article>
            ))}
          </div>
          <Link href="/services" className="btn mt-12">
            View services
          </Link>
        </PageWrapper>
      </section>

      <section className="bg-sand">
        <PageWrapper className="grid gap-12 py-20 sm:py-24 lg:grid-cols-3 lg:py-28">
          {approach.map((step) => (
            <article key={step.number}>
              <p className="text-[0.72rem] tracking-[0.18em] text-stone">{step.number}</p>
              <h2 className="mt-3 font-serif text-3xl text-ink">{step.title}</h2>
              <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-muted">{step.text}</p>
            </article>
          ))}
        </PageWrapper>
      </section>

      <section className="bg-ivory">
        <PageWrapper className="pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-32 lg:pb-16">
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-[36rem]">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">Shop</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
                Pieces you can take home.
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden text-[0.72rem] font-medium uppercase tracking-[0.18em] outline-none focus-visible:underline sm:inline"
            >
              All pieces
            </Link>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {products.slice(0, 3).map((product) => (
              <article key={product.slug} className="rise">
                <Photo
                  src={product.image}
                  alt={product.alt}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  imageClassName={product.position}
                  className="aspect-square"
                />
                <h3 className="mt-4 font-serif text-2xl text-ink">{product.name}</h3>
                <p className="mt-1 text-sm text-stone">{product.price}</p>
                <a href={orderLink()} className="btn mt-4" target="_blank" rel="noopener noreferrer">
                  Order
                </a>
              </article>
            ))}
          </div>
          <Link href="/shop" className="btn mt-10 sm:hidden">
            All pieces
          </Link>
        </PageWrapper>
      </section>

      <Testimonials />
      <InquireBand />
    </main>
  );
}


