"use client";

import { useEffect, useRef, useState } from "react";
import PageWrapper from "@/components/page-wrapper";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const count = testimonials.length;
  const item = testimonials[index];

  function show(next: number) {
    setIndex((next + count) % count);
  }

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 6000);
    return () => window.clearInterval(id);
  }, [inView, count, index]);

  return (
    <section ref={sectionRef} className="bg-ivory text-ink">
      <PageWrapper className="pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-28 lg:pt-16">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">Testimonial</p>
        <h2 className="mt-3 max-w-[16ch] font-serif text-4xl text-ink sm:text-5xl">Notes from the houses.</h2>
        <div className="mt-10 flex items-center gap-3 sm:mt-14 sm:gap-6">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => show(index - 1)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-0 bg-sand text-ink outline-none transition-colors hover:bg-ink hover:text-ivory focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Arrow direction="back" />
          </button>
          <figure className="min-h-[16rem] min-w-0 flex-1 border border-line bg-background p-6 sm:min-h-[18rem] sm:p-10 lg:p-14">
            <blockquote className="max-w-[40rem] font-serif text-2xl leading-snug text-ink sm:text-4xl">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-8 text-sm text-stone">
              {item.name}
              <span aria-hidden="true"> · </span>
              {item.place}
            </figcaption>
            <p className="mt-6 text-xs tracking-wide text-stone" aria-live="polite">
              {index + 1} of {count}
            </p>
          </figure>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => show(index + 1)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-0 bg-sand text-ink outline-none transition-colors hover:bg-ink hover:text-ivory focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Arrow direction="front" />
          </button>
        </div>
      </PageWrapper>
    </section>
  );
}

function Arrow({ direction }: { direction: "back" | "front" }) {
  const back = direction === "back";
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d={back ? "M11.5 3.5 6 9l5.5 5.5" : "M6.5 3.5 12 9l-5.5 5.5"}
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}
