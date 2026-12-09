import type { Metadata } from "next";
import Link from "next/link";
import { currentProjects, pastProjects, type Project } from "@/content/profile";
import { getPapers, getQuestions } from "@/lib/content";

export const metadata: Metadata = { title: "Research" };

function ProjectCard({ p, compact = false }: { p: Project; compact?: boolean }) {
  return (
    <article className={`project${compact ? " compact" : ""}`}>
      <div className="meta"><strong>{p.area}</strong>{p.years}</div>
      <div>
        <h3>{p.title}</h3>
        <dl>
          <div><dt>The problem</dt><dd>{p.problem}</dd></div>
          <div><dt>{compact ? "What I did" : "What I am doing"}</dt><dd>{p.approach}</dd></div>
        </dl>
        {p.status && <div className="status">{p.status}</div>}
        {p.links && (
          <div className="more">
            {p.links.map((l) => l.href.startsWith("/") ? <Link key={l.href} href={l.href}>{l.label}</Link> : <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Research() {
  const papers = getPapers();
  const questions = getQuestions();
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">Research</p>
        <h1>Errors that scores miss, and keeping models in bounds</h1>
        <p className="lede muted">Two threads run through my work: agents that do more than they were asked, and medical language technology that sounds right while changing meaning.</p>
      </header>

      <section className="section" style={{ borderTop: 0, paddingTop: 8 }}>
        <div className="section-head"><h2>Current projects</h2></div>
        <div className="projects">{currentProjects.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
      </section>

      <section className="section" id="publications">
        <div className="section-head"><h2>Publications</h2></div>
        <div className="projects">
          {papers.map((p) => (
            <div key={p.id} className="paper" id={`pub-${p.id}`}>
              <h3>{p.url ? <a href={p.url}>{p.title}</a> : p.title}</h3>
              <div className="muted small">{p.authors} · {[p.venue, p.year, p.status].filter(Boolean).join(" · ")}</div>
              <p>{p.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Earlier work</h2></div>
        <div>{pastProjects.map((p) => <ProjectCard key={p.title} p={p} compact />)}</div>
      </section>

      <section className="section" id="questions">
        <div className="section-head"><h2>Questions I am thinking about</h2></div>
        <p className="muted" style={{ marginTop: -12, marginBottom: 28 }}>Open problems I want to pursue. The list changes as my thinking does.</p>
        <div className="questions">
          {questions.map((g) => (
            <div key={g.theme}>
              <h3>{g.theme}</h3>
              <ul>{g.questions.map((q) => <li key={q}>{q}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
