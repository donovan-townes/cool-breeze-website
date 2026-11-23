import type { Metadata } from "next";
import { SeasonalFallingLeaves } from "@/components/seasonal-falling-leaves";
import { featuredRelease } from "@/data/releases";
import { siteContent } from "@/data/site";
import "./globals.css";

const defaultShareImage = `/share/${featuredRelease.slug}`;
const defaultShareImageAlt = `${featuredRelease.title} by ${featuredRelease.artist} — Cool Breeze Records`;
const defaultDescription =
  "Fall Breeze 2026 is out now at Cool Breeze Records. Listen or buy the latest Z8phyR release, explore the catalog, and find label updates.";

export const metadata: Metadata = {
  metadataBase: new URL("https://coolbreezerecords.com"),
  title: {
    default: "Cool Breeze Records",
    template: "%s — Cool Breeze Records",
  },
  description: defaultDescription,
  applicationName: "Cool Breeze Records",
  icons: {
    icon: "/brand/cool-breeze-mark.png",
    apple: "/brand/cool-breeze-mark.png",
  },
  openGraph: {
    title: "Cool Breeze Records",
    description: defaultDescription,
    url: "https://coolbreezerecords.com",
    siteName: "Cool Breeze Records",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: defaultShareImage,
        width: 1200,
        height: 630,
        alt: defaultShareImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cool Breeze Records",
    description: defaultDescription,
    images: [
      {
        url: defaultShareImage,
        alt: defaultShareImageAlt,
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {siteContent.season.effect === "falling-leaves" && <SeasonalFallingLeaves />}
        {children}
      </body>
    </html>
  );
}
