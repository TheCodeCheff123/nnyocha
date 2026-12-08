import type { Metadata } from "next";
import { site } from "./site";

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Nnyocha: We connect research with funding & support",
};

/** Builds complete per-page metadata so Open Graph/Twitter fields are never lost to shallow merging. */
export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
  noIndex = false,
}: {
  title?: string;
  description: string;
  path: string;
  socialTitle?: string;
  noIndex?: boolean;
}): Metadata {
  const shareTitle = socialTitle ?? (title ? `${title} | ${site.name}` : `${site.name} | Connecting African Research with Funding & Support`);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      url: path,
      title: shareTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      site: site.twitterHandle,
      creator: site.twitterHandle,
      title: shareTitle,
      description,
      images: [ogImage.url],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
