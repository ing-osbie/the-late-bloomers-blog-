import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Late Bloomers Network — Media, Events, Talent & Social Impact",
  description:
    "A registered corporate network operating across media, events, talent management, creative services and impact-driven initiatives like Bloom Care Foundation. Led by CEO & Founder Master Andy Kofi Kaiser.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="font-sans h-full antialiased scroll-smooth">
      <head>
        <link rel="preload" as="image" href="/images/hero-banner-hd.webp" type="image/webp" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900 selection:bg-[#d7f5ec] selection:text-[#0d5947]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
