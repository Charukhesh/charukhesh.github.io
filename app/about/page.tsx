import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";

export default function AboutPage() {
  return (
    <main className="page">
      <div className="container">
        <SectionHeading title="About me" note="Background and skills" />

        <section className="split">
          <div className="stack">
            <h2>{profile.education.institution}</h2>
            <p>{profile.education.degree}</p>
            <p className="muted">{profile.education.period}</p>
          </div>
          <div className="ticks">
            <p className="figure">{profile.education.cgpa}</p>
            <p className="muted">CGPA</p>
          </div>
        </section>

        <section className="section">
          <h2 style={{ marginBottom: "var(--space-xl)" }}>Teaching experience</h2>
          {profile.teaching.map((ta, i) => (
            <article className="row" key={i}>
              <div className="stack">
                <h3>{ta.course}</h3>
                <p className="muted">Teaching assistant, {ta.program}, {ta.professor}. {ta.status}.</p>
              </div>
              <p>{ta.description}</p>
            </article>
          ))}
        </section>

        <section className="section">
          <h2 style={{ marginBottom: "var(--space-xl)" }}>Technical skills</h2>
          <div className="row">
            <h3>Languages</h3>
            <p>{profile.skills.languages.join(", ")}</p>
          </div>
          <div className="row">
            <h3>Frameworks and tools</h3>
            <p>{profile.skills.frameworks.join(", ")}</p>
          </div>
        </section>

        <section className="section">
          <h2 style={{ marginBottom: "var(--space-xl)" }}>Relevant coursework</h2>
          <ul className="courses">
            {profile.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </section>

        <section className="section">
          <h2>Curriculum vitae</h2>
          <p style={{ marginBlock: "var(--space-md)" }}>View or download my full academic and professional timeline.</p>
          <a href="/Charukhesh_CV.pdf" download="Charukhesh_BR_CV.pdf" className="btn btn--primary" style={{ marginBottom: "var(--space-xl)" }}>
            Download PDF
          </a>
          <iframe src="/Charukhesh_CV.pdf" className="cv" title="Charukhesh B R Resume" />
        </section>
      </div>
    </main>
  );
}
