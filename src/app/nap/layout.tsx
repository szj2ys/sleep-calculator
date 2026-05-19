import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nap Calculator — Power Nap Timing",
  description:
    "Calculate the ideal nap duration to wake up refreshed. Choose a quick 15-20 minute power nap or a full 90-minute sleep cycle. Based on sleep science.",
  keywords: [
    "nap calculator",
    "power nap",
    "nap timing",
    "sleep cycle nap",
    "optimal nap duration",
    "20 minute nap",
    "90 minute nap",
  ],
  alternates: {
    canonical: "https://sleepcalculator.app/nap",
  },
  openGraph: {
    title: "Nap Calculator — Power Nap Timing",
    description:
      "Calculate the ideal nap duration to wake up refreshed. Choose a quick 15-20 minute power nap or a full 90-minute sleep cycle.",
    url: "https://sleepcalculator.app/nap",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nap Calculator — Power Nap Timing",
    description:
      "Calculate the ideal nap duration to wake up refreshed. Choose a quick 15-20 minute power nap or a full 90-minute sleep cycle.",
  },
};

export default function NapLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
