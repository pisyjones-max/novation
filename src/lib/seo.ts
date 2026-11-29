import type { Metadata } from "next";
import { site } from "@/config/site";

type Input = {
  path: string;
  description: string;
  title?: string;
  absoluteTitle?: string;
  noindex?: boolean;
};

/** Полный набор метаданных страницы: canonical + Open Graph + Twitter. */
export function pageMetadata({ path, description, title, absoluteTitle, noindex }: Input): Metadata {
  const fullTitle = absoluteTitle ?? `${title} — ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ru_RU",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
