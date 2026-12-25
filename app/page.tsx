import Link from "next/link";
import Story from "@/components/home/Story";
import DroneStory from "@/components/home/DroneStory";
import WorldModels from "@/components/home/WorldModels";
import { profile } from "@/data/profile";
import "./home.css";

export default function HomePage() {
  return (
    <main>
      <Story />
      <DroneStory />

      <section className="wrap section lower" aria-labelledby="energy-title">
        <h2 id="energy-title">Energy systems</h2>
        <p className="lead">
          My master’s thesis is on controlling energy systems whose risk keeps changing. I also worked with Hero Future
          Energies on sizing solar, wind and battery plants.
        </p>
        <Link className="more" href="/projects/hres-optimization">
          Sizing study
        </Link>
      </section>

      <WorldModels />

      <section className="wrap section lower" aria-labelledby="contact-title">
        <h2 id="contact-title">Get in touch</h2>
        <p className="lead">
          I want to work more on this. If you’d like to discuss it or collaborate with me, please contact me below.
        </p>
        <p className="actions">
          <a className="btn" href="mailto:ae22b028@smail.iitm.ac.in">
            ae22b028@smail.iitm.ac.in
          </a>
          <a className="more" href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="more" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
      </section>
    </main>
  );
}
