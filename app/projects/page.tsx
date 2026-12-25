import ProjectPanel from "@/components/ProjectPanel";
import AdvancedProjectsToggle from "@/components/AdvancedProjectsToggle";
import { flagshipProjects, advancedProjects } from "@/data/projects";
import SectionHeading from "@/components/SectionHeading";

export default function ProjectsPage() {
  return (
    <main className="page">
      <div className="container">
        <SectionHeading title="Selected research & technical projects" note={`${flagshipProjects.length} projects`} />
        {flagshipProjects.map((p) => (
          <ProjectPanel key={p.slug} project={p} />
        ))}

        <section className="section">
          <h2>Systems & algorithms</h2>
          <p className="measure" style={{ marginBlock: "var(--space-md) var(--space-xl)" }}>
            Supporting work spanning computer vision, sequence modeling, estimation, control and quantitative systems, implemented end-to-end rather than notebook-only.
          </p>
          <AdvancedProjectsToggle projects={advancedProjects} />
        </section>
      </div>
    </main>
  );
}
