import type { Metadata } from "next";

export const SITE = "https://vexing-shusher.github.io";

export const SAME_AS = [
  "https://www.linkedin.com/in/yury-davydov",
  "https://github.com/vexing-shusher",
  "https://scholar.google.com/citations?user=T5ZI8X4AAAAJ&hl=en",
  "https://orcid.org/0000-0002-8596-4196",
] as const;

export const INDEXABLE_PATHS = [
  "/",
  "/projects/",
  "/projects/llm-serving/",
  "/projects/voice-tutor/",
  "/projects/recommender/",
  "/projects/realtime-vision/",
  "/projects/clickhouse-ai-cache/",
  "/publications/",
  "/contact/",
] as const;

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  const fullTitle = input.absoluteTitle ? input.title : `Yury Davydov · ${input.title}`;
  const url = new URL(input.path, SITE).toString();
  return {
    title: { absolute: fullTitle },
    description: input.description,
    alternates: input.noindex ? undefined : { canonical: url },
    robots: input.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: fullTitle,
      description: input.description,
      url,
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Yury Davydov" }],
    },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yury Davydov",
  jobTitle: "AI Engineer",
  url: `${SITE}/`,
  sameAs: [...SAME_AS],
};
