import Link from "next/link";
import PageWrapper from "@/components/page-wrapper";

export default function NotFound() {
  return (
    <main className="bg-ivory pt-16 sm:pt-20">
      <section>
        <PageWrapper className="py-24 sm:py-32">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">404</p>
        <h1 className="mt-4 font-serif text-5xl text-ink sm:text-6xl">This page is not in the house.</h1>
        <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-muted">
          The address may have changed. The work, the shop, and a way to reach us are still here.
        </p>
        <Link href="/" className="btn mt-8">
          Back home
        </Link>
        </PageWrapper>
      </section>
    </main>
  );
}
