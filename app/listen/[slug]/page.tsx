import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KitSignup } from "@/components/kit-signup";
import { ReleaseAction } from "@/components/release-action";
import { ReleaseArtwork } from "@/components/release-artwork";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  formatReleaseDate,
  getRelease,
  getReleaseDescription,
  getReleaseStateLabel,
  releases,
} from "@/data/releases";
import { siteContent } from "@/data/site";

type ReleasePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return releases.map((release) => ({ slug: release.slug }));
}

export async function generateMetadata({ params }: ReleasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const release = getRelease(slug);
  if (!release) return {};

  const fullTitle = `${release.title}${release.subtitle ? `: ${release.subtitle}` : ""} — ${release.artist}`;
  const shareImage = `/share/${release.slug}`;
  const shareImageAlt = `${release.title} by ${release.artist} — Cool Breeze Records`;
  const description = getReleaseDescription(release);
  return {
    title: fullTitle,
    description:
      description ??
      `Listen to ${release.title}${release.subtitle ? `: ${release.subtitle}` : ""} by ${release.artist} on Cool Breeze Records.`,
    openGraph: release.artwork
      ? {
          title: fullTitle,
          description:
            description ??
            `Listen to ${release.title} by ${release.artist} on Cool Breeze Records.`,
          url: `/listen/${release.slug}`,
          images: [
            {
              url: shareImage,
              width: 1200,
              height: 630,
              alt: shareImageAlt,
            },
          ],
          type: "music.song",
        }
      : undefined,
    twitter: release.artwork
      ? {
          card: "summary_large_image",
          title: fullTitle,
          description:
            description ??
            `Listen to ${release.title} by ${release.artist} on Cool Breeze Records.`,
          images: [{ url: shareImage, alt: shareImageAlt }],
        }
      : undefined,
  };
}

export default async function ReleasePage({ params }: ReleasePageProps) {
  const { slug } = await params;
  const release = getRelease(slug);
  if (!release) notFound();
  const description = getReleaseDescription(release);

  return (
    <main className="release-page">
      <SiteHeader />
      <section className="release-hero page-width">
        <div className="release-hero-art">
          <ReleaseArtwork release={release} priority />
        </div>
        <div className="release-hero-copy">
          <Link className="back-link" href="/catalog">← Catalog</Link>
          <p className="eyebrow">
            {release.catalogNumber} · {release.releaseType}
          </p>
          <p className="release-artist">{release.artist}</p>
          <h1>{release.title}</h1>
          {release.subtitle && <p className="release-subtitle">{release.subtitle}</p>}
          <p className="release-date-large">
            {getReleaseStateLabel(release)} <span>·</span>{" "}
            {formatReleaseDate(release.releaseDate)}
          </p>
          {description && <p className="release-description">{description}</p>}
          <ReleaseAction release={release} placement="release" />
        </div>
      </section>

      <section className="release-newsletter" id="release-newsletter">
        <div className="release-newsletter-inner page-width">
          <div>
            <p className="eyebrow">Keep listening</p>
            <h2>Hear what moves next.</h2>
            <p>Join the Cool Breeze newsletter for new releases and catalog notes.</p>
          </div>
          <KitSignup
            uid={siteContent.newsletter.websiteUid}
            fallbackUrl={`https://cool-breeze.kit.com/${siteContent.newsletter.websiteUid}`}
          />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
