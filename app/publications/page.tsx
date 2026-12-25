import SectionHeading from "@/components/SectionHeading";
import { publications } from "@/data/publications";
import { profile } from "@/data/profile";

export default function PublicationsPage() {
  return (
    <main className="page">
      <div className="container">
        <SectionHeading title="Publications & achievements" note="Research and recognition" />

        <section>
          <h2 style={{ marginBottom: "var(--space-xl)" }}>Publications & conferences</h2>
          {publications.map((pub, i) => (
            <article className="row" key={i}>
              <h3>{pub.title}</h3>
              <div className="stack">
                <p>{pub.authors}</p>
                <p><cite>{pub.venue}</cite></p>
                <p className="muted">{pub.status}</p>
              </div>
            </article>
          ))}
          <a className="link" href={profile.links.researchGate} target="_blank" rel="noopener noreferrer">
            Full profile on ResearchGate
          </a>
        </section>

        <section className="section">
          <h2 style={{ marginBottom: "var(--space-xl)" }}>Key achievements</h2>
          <ul>
            {profile.achievements.map((a, i) => (
              <li className="row" key={i}>
                <p style={{ gridColumn: "1 / -1" }} className="measure">{a}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
