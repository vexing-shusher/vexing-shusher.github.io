import { ProjectCard } from "@/components/project-card";
import { pageMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Projects",
  description: "A few things I've built that ended up in production, written up short.",
  path: "/projects/",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <article className="stack">
      <h1>Projects</h1>
      <p className="measure">A few things I’ve built that ended up in production. Each one is a short write-up: what the problem was, what I did, and how it went.</p>
      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </article>
  );
}
