import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://sonic-elite.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sonic Elite — Redefine Your Soundscape",
    template: "%s | Sonic Elite",
  },
  description:
    "Experience audio perfection with Sonic Elite Pro wireless headphones. Featuring Spatial Audio, adaptive ANC, and 60-hour battery life. Premium wireless headphones for the discerning listener.",
  keywords: [
    "wireless headphones",
    "premium audio",
    "noise cancelling headphones",
    "Sonic Elite",
    "spatial audio",
    "high resolution audio",
    "over-ear headphones",
    "ANC headphones",
  ],
  openGraph: {
    title: "Sonic Elite — Redefine Your Soundscape",
    description:
      "Experience audio perfection with Sonic Elite Pro wireless headphones.",
    type: "website",
    siteName: "Sonic Elite",
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sonic Elite — Redefine Your Soundscape",
    description:
      "Experience audio perfection with Sonic Elite Pro wireless headphones.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Sonic Elite Pro",
  description:
    "Premium wireless headphones with Spatial Audio, adaptive ANC, and 60-hour battery life.",
  brand: {
    "@type": "Brand",
    name: "Sonic Audio",
  },
  offers: {
    "@type": "Offer",
    price: "449",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: siteUrl,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "2847",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased`}>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
