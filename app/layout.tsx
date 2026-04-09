import type React from "react";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Providers } from "./providers";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Art Heights Real Estate - Luxury Properties in Dubai",
  description:
    "Experience personalized service and exceptional results with Art Heights Real Estate Dubai. Discover exclusive properties in Palm Jumeirah, Dubai Marina, Downtown Dubai, and Emirates Hills.",
  keywords:
    "Dubai real estate, luxury properties Dubai, Palm Jumeirah villas, Dubai Marina apartments, Downtown Dubai penthouses, Emirates Hills villas, Dubai property investment",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${montserrat.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body
        className="font-sans min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
