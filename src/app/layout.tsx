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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export const metadata: Metadata = {
  title: "Sleep Calculator | Optimal Bedtime & Wake Time",
  description:
    "Calculate the best time to go to bed or wake up based on 90-minute sleep cycles. Wake up refreshed with science-backed sleep recommendations.",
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
    title: "Sleep Calculator | Optimal Bedtime & Wake Time",
    description:
      "Calculate the best time to go to bed or wake up based on 90-minute sleep cycles. Wake up refreshed with science-backed sleep recommendations.",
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
    title: "Sleep Calculator | Optimal Bedtime & Wake Time",
    description:
      "Calculate the best time to go to bed or wake up based on 90-minute sleep cycles.",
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
        {/* Uncomment after AdSense approval
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        />
        */}
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
