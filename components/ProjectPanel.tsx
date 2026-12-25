import Link from "next/link";
import ProjectVisual from "./ProjectVisual";
import { Project } from "@/data/projects";

export default function ProjectPanel({ project }: { project: Project }) {
  return (
    <article className="project" id={project.slug}>
      <div className="split">
        <div className="stack">
          <h2>{project.title}</h2>
          <p className="muted">
            {[project.institution, project.advisor].filter(Boolean).join(", ")}. {project.category.join(", ")}.
          </p>
          <p>{project.summary}</p>
          {project.result && (
            <p><strong>Outcome:</strong> {project.result}</p>
          )}
          <p className="muted">{project.methods.join(", ")}</p>
          <div className="actions">
            {project.hasCaseStudy && (
              <Link href={`/projects/${project.slug}`} className="btn btn--line">Read case study</Link>
            )}
            {project.repo.url && (
              <a href={project.repo.url} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
            )}
          </div>
        </div>

        <div className="project__visual ticks">
          <div className="frame">
            {project.image ? (
              <img src={project.image} alt={project.title} />
            ) : (
              <ProjectVisual slug={project.slug} />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
