import { Project } from "@/data/projects";

export default function AdvancedItem({ project }: { project: Project }) {
  return (
    <article className="row">
      <div className="stack">
        <h3>{project.title}</h3>
        <p className="muted">{[project.institution, project.advisor].filter(Boolean).join(", ")}</p>
      </div>
      <div className="stack">
        <p>{project.summary}</p>
        {project.result && <p><strong>Outcome:</strong> {project.result}</p>}
        <p className="muted">{project.methods.join(", ")}</p>
        {project.repo.url && (
          <a href={project.repo.url} target="_blank" rel="noopener noreferrer" className="link" aria-label={`GitHub repository for ${project.title}`}>
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}
