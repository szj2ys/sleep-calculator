import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nap Calculator | Perfect Power Nap & Full Cycle Timing",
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
    canonical: "/nap",
  },
  openGraph: {
    title: "Nap Calculator | Perfect Power Nap & Full Cycle Timing",
    description:
      "Calculate the ideal nap duration to wake up refreshed. Choose a quick 15-20 minute power nap or a full 90-minute sleep cycle.",
    url: "/nap",
  },
};

export default function NapLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
