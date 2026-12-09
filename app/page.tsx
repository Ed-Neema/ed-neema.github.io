import Link from "next/link";
import NetworkCanvas from "@/components/NetworkCanvas";
import PostList from "@/components/PostList";
import { currentProjects, profile } from "@/content/profile";
import { formatDate, getPapers, getPosts } from "@/lib/content";

export default function Home() {
  const posts = getPosts().slice(0, 3);
  const dates = Object.fromEntries(posts.map((p) => [p.slug, formatDate(p.date)]));
  const paper = getPapers()[0];

  return (
    <>
      <div className="wrap">
        <section className="hero">
          <div>
            <p className="kicker">{profile.role}</p>
            <h1>{profile.name}</h1>
            <p className="lede">{profile.tagline}</p>
            <ul className="chips" aria-label="Interests">
              {profile.interests.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <div className="links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.links.github}>GitHub</a>
              <a href={profile.links.linkedin}>LinkedIn</a>
              <span className="muted">{profile.place}</span>
            </div>
          </div>
          <div className="hero-art">
            <NetworkCanvas />
          </div>
        </section>
      </div>

      <section className="section">
        <div className="wrap two-col">
          <h2 style={{ margin: 0, fontSize: 24 }}>About</h2>
          <div className="prose-serif">
            {profile.bio.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What I am working on</h2>
            <Link href="/research/">All research</Link>
          </div>
          <div className="projects">
            {currentProjects.map((p) => (
              <article key={p.title} className="project">
                <div className="meta"><strong>{p.area}</strong>{p.years}</div>
                <div>
                  <h3>{p.title}</h3>
                  <p style={{ margin: 0, fontFamily: "var(--serif)", fontSize: 16.5 }}>{p.problem}</p>
                  {p.links && (
                    <div className="more">
                      {p.links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Latest writing</h2>
            <Link href="/writing/">All posts</Link>
          </div>
          <PostList posts={posts} dates={dates} />
        </div>
      </section>

      {paper && (
        <section className="section">
          <div className="wrap two-col">
            <h2 style={{ margin: 0, fontSize: 24 }}>Latest paper</h2>
            <div className="paper">
              <h3>{paper.url ? <a href={paper.url}>{paper.title}</a> : paper.title}</h3>
              <div className="muted small">{paper.authors} · {paper.status ?? paper.venue}</div>
              <p>{paper.summary}</p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
