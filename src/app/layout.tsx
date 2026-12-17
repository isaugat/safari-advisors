import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { isLive, site } from "@/content/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: Accounting, Tax & CFO Services in Nepal`, template: `%s | ${site.name}` },
  description: site.tagline,
  // Only the real domain may appear in search results; staging copies stay out.
  robots: { index: isLive },
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
