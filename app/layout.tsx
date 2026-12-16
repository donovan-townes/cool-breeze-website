import type { Metadata } from "next";
import { SeasonalSnowfall } from "@/components/seasonal-snowfall";
import { featuredRelease, getReleaseDescription } from "@/data/releases";
import { siteContent } from "@/data/site";
import "./globals.css";

const defaultShareImage = `/share/${featuredRelease.slug}`;
const defaultShareImageAlt = `${featuredRelease.title} by ${featuredRelease.artist} — Cool Breeze Records`;
const defaultDescription =
  getReleaseDescription(featuredRelease) ??
  "Explore the latest release and catalog from Cool Breeze Records.";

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
        {siteContent.season.effect === "snowfall" && <SeasonalSnowfall />}
        {children}
      </body>
    </html>
  );
}
