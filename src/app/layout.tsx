import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "Sleep Calculator | Find Your Perfect Bedtime",
    template: "%s | Sleep Calculator",
  },
  description:
    "Free sleep cycle calculator. Find your optimal bedtime and wake-up time based on 90-minute sleep cycles. Science-backed, simple, free.",
  keywords: [
    "sleep calculator",
    "bedtime calculator",
    "wake up time",
    "sleep cycle",
    "90 minute sleep cycle",
    "optimal sleep",
  ],
  authors: [{ name: "Sleep Calculator" }],
  creator: "Sleep Calculator",
  publisher: "Sleep Calculator",
  metadataBase: new URL("https://sleepcalculator.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sleepcalculator.app",
    siteName: "Sleep Calculator",
    title: "Sleep Calculator | Find Your Perfect Bedtime",
    description:
      "Free sleep cycle calculator. Find your optimal bedtime and wake-up time based on 90-minute sleep cycles.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sleep Calculator - Calculate your optimal bedtime",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sleep Calculator | Find Your Perfect Bedtime",
    description:
      "Free sleep cycle calculator. Find your optimal bedtime based on 90-minute sleep cycles.",
    images: ["/og-image.png"],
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
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Sleep Calculator",
  },
  manifest: "/manifest.json",
};

// JSON-LD WebApplication schema
const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Sleep Calculator",
  description:
    "Free sleep cycle calculator. Find your optimal bedtime and wake-up time based on 90-minute sleep cycles.",
  url: "https://sleepcalculator.app",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Organization",
    name: "Sleep Calculator",
  },
  featureList: [
    "Calculate optimal bedtime based on wake time",
    "Calculate optimal wake time based on bedtime",
    "Nap calculator with power nap and full cycle options",
    "Science-backed 90-minute sleep cycle calculations",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect for Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Apple Touch Icon */}
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/apple-touch-icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon-180x180.png" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webAppSchema),
          }}
        />

        {/* Uncomment after AdSense approval
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        />
        */}
      </head>
      <body className="min-h-screen flex flex-col safe-area-bottom">{children}</body>
    </html>
  );
}
