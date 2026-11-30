import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";

export type ProjectStatus = "shipped" | "in-review";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  period?: string;
  links: ProjectLink[];
  order: number;
  status: ProjectStatus;
  html: string;
};

const ROOT = path.join(process.cwd(), "content", "projects");
const HEADINGS = ["The problem", "What I did", "How it went"];
/** Shown on the home page, in this order. The projects page lists every project. */
export const FEATURED_SLUGS = ["llm-serving", "voice-tutor", "clickhouse-ai-cache"] as const;
const ALLOWED = new Set<string>([
  "llm-serving",
  "voice-tutor",
  "recommender",
  "realtime-vision",
  "clickhouse-ai-cache",
]);
const CLICKHOUSE_HREF = "https://github.com/ClickHouse/ClickHouse/pull/124076";

let cache: Promise<Project[]> | null = null;

async function renderBody(body: string): Promise<string> {
  const file = await remark()
    .use(remarkRehype)
    .use(rehypeSanitize)
    .use(rehypeStringify)
    .process(body);
  return String(file);
}

function assertHeadings(slug: string, body: string) {
  const found = [...body.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
  if (found.join("\n") !== HEADINGS.join("\n")) {
    throw new Error(
      `${slug}: headings must be exactly ${HEADINGS.join(" → ")}, found ${found.join(" → ") || "none"}`,
    );
  }
}

function loadOne(fileName: string, data: Record<string, unknown>, body: string): Omit<Project, "html"> {
  const slug = String(data.slug ?? "");
  if (slug !== fileName.replace(/\.md$/, "")) {
    throw new Error(`${fileName}: slug must match the filename`);
  }
  if (!ALLOWED.has(slug)) {
    throw new Error(`${fileName}: slug is not in the approved project list`);
  }
  const title = String(data.title ?? "").trim();
  const summary = String(data.summary ?? "").trim();
  if (!title || !summary) {
    throw new Error(`${slug}: title and summary are required`);
  }
  const tags = data.tags;
  if (!Array.isArray(tags) || tags.some((tag) => typeof tag !== "string")) {
    throw new Error(`${slug}: tags must be a list of strings`);
  }
  const order = data.order;
  if (typeof order !== "number" || !Number.isInteger(order)) {
    throw new Error(`${slug}: order must be an integer`);
  }
  const status = data.status;
  if (status !== "shipped" && status !== "in-review") {
    throw new Error(`${slug}: status must be shipped or in-review`);
  }
  if (status === "in-review" && slug !== "clickhouse-ai-cache") {
    throw new Error(`${slug}: only the ClickHouse project may be in review`);
  }
  const period = typeof data.period === "string" ? data.period : undefined;
  const links = Array.isArray(data.links) ? data.links : [];
  const parsedLinks: ProjectLink[] = links.map((link) => {
    const item = link as { label?: string; href?: string };
    return { label: String(item.label ?? ""), href: String(item.href ?? "") };
  });
  if (slug === "clickhouse-ai-cache") {
    if (parsedLinks.length !== 1 || parsedLinks[0].href !== CLICKHOUSE_HREF) {
      throw new Error(`${slug}: link must be the public pull request`);
    }
  } else if (parsedLinks.length > 0) {
    throw new Error(`${slug}: no external link was supplied for this project`);
  }
  assertHeadings(slug, body);
  return {
    title,
    slug,
    summary,
    tags: tags as string[],
    period,
    links: parsedLinks,
    order,
    status,
    };
}

async function loadProjects(): Promise<Project[]> {
  const files = fs.readdirSync(ROOT).filter((name) => name.endsWith(".md"));
  const projects = await Promise.all(
    files.map(async (fileName) => {
      const raw = fs.readFileSync(path.join(ROOT, fileName), "utf8");
      const parsed = matter(raw);
      const project = loadOne(fileName, parsed.data as Record<string, unknown>, parsed.content);
      const html = await renderBody(parsed.content);
      return { ...project, html };
    }),
  );
  const orders = new Set<number>();
  for (const project of projects) {
    if (orders.has(project.order)) {
      throw new Error(`duplicate project order ${project.order}`);
    }
    orders.add(project.order);
  }
  if (projects.length !== ALLOWED.size) {
    throw new Error(`expected ${ALLOWED.size} projects, found ${projects.length}`);
  }
  return projects.sort((a, b) => a.order - b.order);
}

export function getProjects(): Promise<Project[]> {
  if (!cache) cache = loadProjects();
  return cache;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return FEATURED_SLUGS.map((slug) => {
    const project = projects.find((item) => item.slug === slug);
    if (!project) throw new Error(`missing featured project ${slug}`);
    return project;
  });
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}
