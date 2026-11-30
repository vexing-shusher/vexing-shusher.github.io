import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { pageMetadata, personJsonLd } from "@/lib/metadata";
import { getFeaturedProjects } from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Yury Davydov",
  description:
    "I'm an AI engineer in Bangkok. I build LLM features, recommenders and real-time vision systems, and I'm open to new roles.",
  path: "/",
  absoluteTitle: true,
});

export default async function ProfilePage() {
  const featured = await getFeaturedProjects();

  return (
    <article className="stack">
      <div className="identity">
        {profile.portrait ? (
          <Image
            className="portrait"
            src={profile.portrait}
            alt="Portrait of Yury Davydov"
            width={192}
            height={190}
            priority
          />
        ) : null}
        <div>
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
        </div>
      </div>
      {profile.intro.map((sentence) => (
        <p key={sentence} className="measure">
          {sentence}
        </p>
      ))}
      <dl className="readout">
        <div>
          <dt>Location</dt>
          <dd>{profile.location}</dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>{profile.focus}</dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>{profile.tools}</dd>
        </div>
      </dl>
      <p className="cv-row">
        <a className={buttonVariants()} href="/cv/Yury_Davydov_AI_Engineer.pdf">
          CV: AI Engineer
        </a>
        <a className={buttonVariants()} href="/cv/Yury_Davydov_Full_Stack.pdf">
          CV: Software Engineer (Full-Stack)
        </a>
      </p>
      <section>
        <h2 className="section-label">Things I’ve built</h2>
        <div className="card-grid card-grid-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <p className="see-all">
          <Link href="/projects/">See all projects →</Link>
        </p>
      </section>
      <div className="history">
        <section>
          <h2 className="section-label">Where I’ve worked</h2>
          <ol className="timeline">
            {profile.experience.map((job) => (
              <li key={`${job.organization}-${job.start}`}>
                <div className="entry-head">
                  <h3 className="entry-title">
                    {job.title} <span className="entry-sep">·</span> {job.organization}
                  </h3>
                  <span className="entry-dates">{job.displayRange}</span>
                </div>
                <p className="entry-desc">{job.context}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="section-label">Where I studied</h2>
          <ul className="education">
            {profile.education.map((item) => (
              <li key={item.institution}>
                <div className="entry-head">
                  <h3 className="entry-title">
                    {item.degree} {item.field}
                  </h3>
                  <span className="entry-dates">{item.years}</span>
                </div>
                <p className="entry-desc">{item.institution}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
    </article>
  );
}
