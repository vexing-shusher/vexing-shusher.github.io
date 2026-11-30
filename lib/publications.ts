import fs from "fs";
import path from "path";
import { parseVerbatim } from "@retorquere/bibtex-parser/js";

export type PublicationType = "article" | "inproceedings";

export type PublicationAuthor = {
  display: string;
  emphasize: boolean;
};

export type Publication = {
  key: string;
  type: PublicationType;
  title: string;
  titleLanguage: "ru" | "en";
  authors: PublicationAuthor[];
  venue: string;
  year: number;
  firstAuthor: boolean;
  href: string;
};

const DROP_KEY = "vlasov2021modeling";
const FIRST_AUTHOR = new Set(["davydov2022supervised", "davydov2022monocular"]);
const BIB_PATH = path.join(process.cwd(), "content", "publications.bib");

let cache: Publication[] | null = null;

function isCompactInitials(token: string): boolean {
  const compact = token.replace(/\./g, "");
  return compact.length > 0 && compact.length <= 3 && /^[\p{Lu}]+$/u.test(compact);
}

function initialsOf(token: string): string {
  if (isCompactInitials(token)) {
    return [...token.replace(/\./g, "")].map((letter) => `${letter}.`).join(" ");
  }
  const parts = token.split("-").filter(Boolean);
  if (parts.length > 1) {
    return parts.map((part) => `${[...part][0]}.`).join("-");
  }
  return `${[...token][0]}.`;
}

function isYury(surname: string, given: string): boolean {
  if (surname !== "Davydov" && surname !== "Давыдов") return false;
  const compact = given.replace(/\./g, "").replace(/\s+/g, "").toUpperCase();
  return compact === "YURY" || compact === "YURYA" || compact === "YA" || compact === "Y" || compact === "ЮА";
}

function formatAuthor(raw: string): PublicationAuthor {
  const [surname = "", ...rest] = raw.split(",");
  const family = surname.trim();
  const given = rest.join(",").trim();
  const initials = given
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => initialsOf(token))
    .join(" ");
  return {
    display: `${initials} ${family}`.trim(),
    emphasize: isYury(family, given),
  };
}

function loadPublications(): Publication[] {
  const parsed = parseVerbatim(fs.readFileSync(BIB_PATH, "utf8"));
  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors.map((item) => item.error).join("\n"));
  }
  const source = parsed.entries.filter((entry) => entry.key !== DROP_KEY);
  if (source.length !== 17) {
    throw new Error(`expected 17 publications after exclusion, found ${source.length}`);
  }
  for (const key of FIRST_AUTHOR) {
    if (!source.some((entry) => entry.key === key)) {
      throw new Error(`missing first-author paper ${key}`);
    }
  }
  const publications = source.map((entry) => {
    const title = (entry.fields.title ?? "").trim();
    const venue = (entry.fields.journal || entry.fields.booktitle || "").trim();
    const yearText = (entry.fields.year ?? "").trim();
    if (!title) throw new Error(`${entry.key}: empty title`);
    if (!venue) throw new Error(`${entry.key}: empty venue`);
    if (!/^\d{4}$/.test(yearText)) throw new Error(`${entry.key}: year must be four digits`);
    if (entry.type !== "article" && entry.type !== "inproceedings") {
      throw new Error(`${entry.key}: unsupported type ${entry.type}`);
    }
    const authors = (entry.fields.author ?? "")
      .split(/\s+and\s+/)
      .map((name) => name.trim())
      .filter(Boolean)
      .map(formatAuthor);
    const titleLanguage = /[А-Яа-яЁё]/.test(title) ? "ru" : "en";
    return {
      key: entry.key,
      type: entry.type,
      title,
      titleLanguage,
      authors,
      venue,
      year: Number(yearText),
      firstAuthor: FIRST_AUTHOR.has(entry.key),
      href: `https://scholar.google.com/scholar?q=${encodeURIComponent(title)}`,
    } satisfies Publication;
  });
  return publications
    .map((paper, index) => ({ paper, index }))
    .sort((a, b) => b.paper.year - a.paper.year || a.index - b.index)
    .map((item) => item.paper);
}

export function getPublications(): Publication[] {
  if (!cache) cache = loadPublications();
  return cache;
}
