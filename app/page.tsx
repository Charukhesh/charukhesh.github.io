import Link from "next/link";
import HeroSim from "@/components/HeroSim";
import ResearchMap from "@/components/ResearchMap";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container split">
          <div>
            <div className="hero__id">
              <img src="/photo.jpeg" alt="Charukhesh B R" className="face" width={72} height={72} />
              <img src="/iitmlogo.png" alt="IIT Madras" width={72} height={72} />
            </div>
            <h1>Charukhesh B R</h1>
            <p className="hero__role">AI / ML research engineer at IIT Madras</p>
            <p className="hero__statement">{profile.statement}</p>
            <div className="actions">
              <Link href="/projects" className="btn btn--primary">View projects</Link>
              <a className="btn btn--line" href="https://mail.google.com/mail/?view=cm&fs=1&to=ae22b028@smail.iitm.ac.in" target="_blank" rel="noopener noreferrer">Email</a>
            </div>
            <div className="links hero__news">
              <a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="link" href={profile.links.researchGate} target="_blank" rel="noopener noreferrer">ResearchGate</a>
              <a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
            <p><Link href="/leadership" className="link">Secured 1st Globally at SUAS 2026!</Link></p>
          </div>

          <HeroSim />
        </div>
      </section>

      <section className="section container" style={{ marginBottom: "var(--section-gap-s)" }}>
        <h2>Research map</h2>
        <p className="measure" style={{ marginTop: "var(--space-md)" }}>
          Work spans learned policies for robotic manipulation, language-grounded planning over structured scene representations, and stochastic control / estimation for physical and financial systems operating under uncertainty.
        </p>
        <ResearchMap />
      </section>
    </main>
  );
}
