import Image from "next/image";
import Link from "next/link";
import PageWrapper from "@/components/page-wrapper";
import { messageLink, nav, studio } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="bg-haven-black text-ivory">
      <PageWrapper className="grid gap-10 py-12 sm:py-14 lg:grid-cols-12 lg:gap-x-8 lg:py-16">
        <Image
          src="/images/logo.png"
          alt="Haven Interior Decor"
          width={860}
          height={290}
          className="h-11 w-auto max-w-[180px] brightness-0 invert sm:h-12 lg:col-span-4"
        />
        <nav className="lg:col-span-3 lg:col-start-6" aria-label="Footer">
          <ul className="grid gap-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-base text-ivory outline-none transition-colors hover:text-ivory/70 focus-visible:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid gap-2 text-sm leading-relaxed lg:col-span-4 lg:col-start-9">
          {studio.phones.map((phone) => (
            <li key={phone.href}>
              <a className="outline-none hover:text-ivory/70 focus-visible:underline" href={phone.href}>
                {phone.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="outline-none hover:text-ivory/70 focus-visible:underline"
              href={messageLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp
            </a>
          </li>
          <li>
            <a className="outline-none hover:text-ivory/70 focus-visible:underline" href={`mailto:${studio.email}`}>
              {studio.email}
            </a>
          </li>
          <li className="text-ivory/75">{studio.hours}</li>
        </ul>
      </PageWrapper>
      <PageWrapper className="border-t border-ivory/15 py-4">
        <p className="text-xs tracking-wide text-ivory/60">
          <span className="text-ivory/45">© 2026 Haven Interior Decor</span>
          <span className="mx-2 text-ivory/30" aria-hidden="true">
            ·
          </span>
          Rooms composed for the life already being lived.
        </p>
      </PageWrapper>
    </footer>
  );
}
