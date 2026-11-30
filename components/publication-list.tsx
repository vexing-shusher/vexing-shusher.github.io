import type { Publication } from "@/lib/publications";

function badge(type: Publication["type"]) {
  return type === "article" ? "[JOURNAL]" : "[CONF]";
}

export function PublicationList({ publications }: { publications: Publication[] }) {
  const groups: { year: number; items: Publication[] }[] = [];
  for (const paper of publications) {
    const last = groups.at(-1);
    if (!last || last.year !== paper.year) groups.push({ year: paper.year, items: [paper] });
    else last.items.push(paper);
  }

  return (
    <div className="publication-list">
      {groups.map((group) => (
        <section key={group.year} className="year-group">
          <h2>{group.year}</h2>
          <ul className="year-group">
            {group.items.map((paper) => (
              <li key={paper.key} className="paper">
                <p>
                  <span className="ui-badge">{badge(paper.type)}</span>{" "}
                  <a href={paper.href} lang={paper.titleLanguage === "ru" ? "ru" : undefined}>
                    {paper.title}
                  </a>
                  {paper.titleLanguage === "ru" ? " (in Russian)" : null}
                  {paper.firstAuthor ? (
                    <>
                      {" "}
                      <span className="ui-badge ui-badge-accent paper-flag">First author</span>
                    </>
                  ) : null}
                </p>
                <p className="authors">
                  {paper.authors.map((author, index) => (
                    <span key={`${paper.key}-${author.display}`}>
                      {index > 0 ? ", " : null}
                      {author.emphasize ? <strong>{author.display}</strong> : author.display}
                    </span>
                  ))}
                </p>
                <p className="dim">
                  {paper.venue}, {paper.year}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
