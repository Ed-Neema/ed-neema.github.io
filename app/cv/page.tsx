import type { Metadata } from "next";
import { education, experience, profile, type Role } from "@/content/profile";

export const metadata: Metadata = { title: "CV" };

function Timeline({ items }: { items: Role[] }) {
  return (
    <div className="timeline">
      {items.map((r) => (
        <div key={r.title + r.when} className="item">
          <div className="when">{r.when}</div>
          <div>
            <h3>{r.title}</h3>
            <div className="org">{r.org}</div>
            <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CV() {
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">CV</p>
        <h1>Experience and education</h1>
        <div className="links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.links.github}>GitHub</a>
          <a href={profile.links.linkedin}>LinkedIn</a>
        </div>
      </header>
      <section className="section" style={{ borderTop: 0, paddingTop: 8 }}>
        <div className="section-head"><h2>Experience</h2></div>
        <Timeline items={experience} />
      </section>
      <section className="section">
        <div className="section-head"><h2>Education</h2></div>
        <Timeline items={education} />
      </section>
    </div>
  );
}
