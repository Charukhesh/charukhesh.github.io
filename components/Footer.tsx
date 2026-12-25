import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__name">Charukhesh B R</div>
        <p className="muted">IIT Madras</p>
        <div className="footer__row">
          <a className="link" href="https://mail.google.com/mail/?view=cm&fs=1&to=ae22b028@smail.iitm.ac.in" target="_blank" rel="noopener noreferrer">
            ae22b028@smail.iitm.ac.in
          </a>
          <div className="links">
            <a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="link" href={profile.links.researchGate} target="_blank" rel="noopener noreferrer">ResearchGate</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
