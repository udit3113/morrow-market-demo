import type { Metadata, Viewport } from "next";
import { MarketProvider } from "@/components/market-provider";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Morrow Market — Good food. Good days.",
  description:
    "A fresh take on the everyday grocery shop. Discover thoughtfully selected fruits, vegetables and dairy essentials.",
  applicationName: "Morrow Market",
  openGraph: {
    title: "Morrow Market — Good food. Good days.",
    description: "A better kind of grocery run.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f6ef",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <MarketProvider>
          <SiteHeader />
          {children}
        </MarketProvider>
      </body>
    </html>
  );
}
