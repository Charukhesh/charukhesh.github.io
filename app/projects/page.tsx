import Link from "next/link";
import { flagshipProjects } from "@/data/projects";
import { profile } from "@/data/profile";

export const metadata = { title: "Work | Charukhesh B R" };

/* A sample of the work, not the whole list. */
const SELECTED = [
  "flow-latent-mpc",
  "llm-scene-planner",
  "risk-aware-stochastic-mpc",
  "adaptive-kalman-rls",
  "thesis-tail-risk",
  "hres-optimization"
];

export default function WorkPage() {
  const projects = SELECTED.map((slug) => flagshipProjects.find((p) => p.slug === slug)!);

  return (
    <main className="page">
      <div className="narrow">
        <h1>Work</h1>
        <div className="rows">
          {projects.map((project) => (
            <article className="row" key={project.slug}>
              <div>
                <h3>{project.title}</h3>
                <p className="meta">{[project.institution, project.advisor].filter(Boolean).join(", ")}</p>
              </div>
              <div>
                <p>{project.summary}</p>
                <div className="actions" style={{ marginTop: 4 }}>
                  {project.hasCaseStudy && (
                    <Link href={`/projects/${project.slug}`} className="more" aria-label={`Read more about ${project.title}`}>
                      Read more
                    </Link>
                  )}
                  {project.repo.url && (
                    <a href={project.repo.url} target="_blank" rel="noopener noreferrer" className="more" aria-label={`Code for ${project.title}`}>
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <a className="more" href={profile.links.github} target="_blank" rel="noopener noreferrer">
          Other projects are on GitHub
        </a>
      </div>
    </main>
  );
}
