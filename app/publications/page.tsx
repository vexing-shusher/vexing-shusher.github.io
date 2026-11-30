import { PublicationList } from "@/components/publication-list";
import { pageMetadata } from "@/lib/metadata";
import { getPublications } from "@/lib/publications";

const SUMMARY = "17 peer-reviewed papers, 158 citations, h-index 6";

export const metadata = pageMetadata({
  title: "Publications",
  description: SUMMARY,
  path: "/publications/",
});

export default function PublicationsPage() {
  const publications = getPublications();

  return (
    <article className="stack">
      <h1>Publications</h1>
      <p className="measure">This is from my research years: {SUMMARY}. If you only read a couple, start with the ones in Neural Networks (2023) and Sensors (2022, 2024).</p>
      <p className="cv-row">
        <a href="https://scholar.google.com/citations?user=T5ZI8X4AAAAJ&hl=en">Google Scholar</a>
        <a href="https://orcid.org/0000-0002-8596-4196">ORCID</a>
      </p>
      <PublicationList publications={publications} />
    </article>
  );
}
