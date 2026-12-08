import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import PageMotion from "@/components/page-motion";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { studio } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: studio.title,
    template: `%s — ${studio.name}`,
  },
  description: `${studio.title} composes modern Nigerian homes and sells sofas, chairs, and finishing pieces. Monday to Friday, 8am – 5pm.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${cormorant.variable} motion h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-ink">
        <PageMotion />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div id="content" className="flex flex-1 flex-col">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
