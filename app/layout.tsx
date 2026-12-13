import "./layers.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/playwrite-us-trad/wght.css";
import { AstryxProvider } from "@/components/astryx-provider";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "composr. | One home for your music",
  description: "An independent artist platform for your website, releases, and shows. Join the Composr waitlist for early access.",
};

export const viewport: Viewport = {
  themeColor: "#FFF4E8",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <AstryxProvider>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <SiteNav />
          {children}
          <SiteFooter />
        </AstryxProvider>
      </body>
    </html>
  );
}
