import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import {
  OG_IMAGE_PATH,
  OG_SITE_NAME,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/config/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#03040b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: "Dr. Zdravko Mijailović", url: SITE_URL }],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }],
    apple: [{ url: "/favicon.svg" }],
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: OG_SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1700,
        height: 2567,
        alt: OG_SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
  appleWebApp: {
    capable: true,
    title: "Dr. Zdravko Mijailović",
    statusBarStyle: "black-translucent",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "ZEXTtMxTLic61OMgcBqGgWaQJ7muY1W0s1yfWCyk-ms",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="/zdravko1.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/bg-flare.webp"
          type="image/webp"
          fetchPriority="low"
        />
        <link
          rel="preload"
          as="image"
          href="/medical-logo.webp"
          type="image/webp"
          fetchPriority="low"
        />
        <link
          rel="preconnect"
          href="https://ldmsmdcprrxetcpraime.supabase.co"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://ldmsmdcprrxetcpraime.supabase.co" />
        <link rel="preconnect" href="https://challenges.cloudflare.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://challenges.cloudflare.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="antialiased">
        <SeoJsonLd />
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        {children}
      </body>
    </html>
  );
}