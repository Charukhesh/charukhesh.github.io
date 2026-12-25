import { publications } from "@/data/publications";
import { profile } from "@/data/profile";

export const metadata = { title: "Publications | Charukhesh B R" };

export default function PublicationsPage() {
  return (
    <main className="page">
      <div className="narrow">
        <h1>Publications</h1>
        <div className="rows">
          {publications.map((pub, i) => (
            <article key={i}>
              <h3>{pub.title}</h3>
              <p style={{ marginTop: 8 }}>{pub.authors}</p>
              <p>
                <cite>{pub.venue}</cite>
              </p>
              {pub.status && <p className="meta">{pub.status}</p>}
            </article>
          ))}
        </div>
        <a className="more" href={profile.links.googleScholar} target="_blank" rel="noopener noreferrer">
          Google Scholar profile
        </a>
      </div>
    </main>
  );
}
