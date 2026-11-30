import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { pageMetadata } from "@/lib/metadata";
import { getProject, getProjects } from "@/lib/projects";

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}/`,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <article className="stack">
      <p>
        <Link href="/projects/">Projects</Link>
      </p>
      <h1>{project.title}</h1>
      <p className="tag-row">
        {project.status === "in-review" ? <Badge tone="accent">IN REVIEW</Badge> : null}
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </p>
      {project.period ? <p className="dim">{project.period}</p> : null}
      <p className="lead">{project.summary}</p>
      <div className="project-body" dangerouslySetInnerHTML={{ __html: project.html }} />
      {project.links.map((link) => (
        <p key={link.href}>
          <a href={link.href}>{link.label}</a>
        </p>
      ))}
    </article>
  );
}
