"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const BLOCKS = "#content main section, #content main header, #content main article, #content .rise, footer";

function isHydrated(node: HTMLElement) {
  return Object.keys(node).some((key) => key.startsWith("__reactFiber$"));
}

export default function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    let alive = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) document.documentElement.classList.add("motion");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px 8% 0px" },
    );

    const bound = new WeakSet<HTMLElement>();

    function bind() {
      if (!alive) return;
      document.querySelectorAll<HTMLElement>(BLOCKS).forEach((node) => {
        // React compares these attributes during hydration. Writing them
        // before the fiber exists makes the server HTML disagree with the client.
        if (bound.has(node) || !isHydrated(node)) return;
        bound.add(node);
        if (reduce) {
          node.classList.add("is-in");
          return;
        }
        const siblings = node.parentElement
          ? Array.from(node.parentElement.children).filter(
              (el) => el.classList.contains("rise") || el.matches("section, header, article"),
            )
          : [];
        const order = Math.max(siblings.indexOf(node), 0);
        node.style.transitionDelay = `${Math.min(order, 5) * 70}ms`;
        io.observe(node);
      });
    }

    let frame = 0;
    let attempts = 0;

    function pump() {
      if (!alive) return;
      bind();
      const pending = Array.from(document.querySelectorAll<HTMLElement>(BLOCKS)).some(
        (node) => !bound.has(node),
      );
      attempts += 1;
      if (pending && attempts < 180) frame = requestAnimationFrame(pump);
    }

    function schedule() {
      cancelAnimationFrame(frame);
      attempts = 0;
      frame = requestAnimationFrame(pump);
    }

    schedule();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
