"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import PageWrapper from "@/components/page-wrapper";
import { messageLink, nav } from "@/lib/site";
import { cn } from "@/lib";

export default function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;
  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("nav-open", open);
    return () => document.documentElement.classList.remove("nav-open");
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid ? "border-b border-line bg-ivory/95 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <PageWrapper className="flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link href="/" className="outline-none focus-visible:underline" aria-label="finish & Trim, home">
          <Image
            src="/images/logo.svg"
            alt="finish & Trim"
            width={420}
            height={72}
            priority
            className="h-8 w-auto max-w-[52vw] sm:h-9 sm:max-w-[280px]"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "border-0 bg-transparent text-[0.72rem] font-medium uppercase tracking-[0.18em] outline-none transition-colors focus-visible:underline",
                  active ? "text-ink" : "text-stone hover:text-ink",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={messageLink("Hello finish & Trim, I would like to talk about a project.")}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Talk to us
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border-0 bg-transparent text-ink outline-none focus-visible:ring-2 focus-visible:ring-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span className="relative block h-3.5 w-6" aria-hidden="true">
            <span
              className={cn(
                "absolute left-0 h-px w-6 bg-current transition duration-300",
                open ? "top-[7px] rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-[7px] h-px w-6 bg-current transition duration-300",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-px w-6 bg-current transition duration-300",
                open ? "top-[7px] -rotate-45" : "top-3.5",
              )}
            />
          </span>
        </button>
      </PageWrapper>

      {open ? (
        <nav
          id="mobile-nav"
          className="fixed inset-x-0 top-16 z-30 h-[calc(100svh-4rem)] overflow-y-auto bg-ivory sm:top-20 sm:h-[calc(100svh-5rem)] lg:hidden"
          aria-label="Mobile"
        >
          <PageWrapper className="flex h-full flex-col justify-between py-10">
            <div className="flex flex-col justify-center gap-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-2 text-lg font-medium text-ink outline-none focus-visible:underline"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <a
              href={messageLink("Hello finish & Trim, I would like to talk about a project.")}
              className="btn self-start"
              target="_blank"
              rel="noopener noreferrer"
            >
              Talk to us
            </a>
          </PageWrapper>
        </nav>
      ) : null}
    </header>
  );
}
