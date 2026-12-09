import type { Metadata } from "next";
import PostList from "@/components/PostList";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = { title: "Writing" };

export default function Writing() {
  const posts = getPosts().map(({ slug, title, summary, tags }) => ({ slug, title, summary, tags }));
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">Writing</p>
        <h1>Notes, experiments and close readings</h1>
        <p className="lede muted">Longer pieces on agent safety, evaluation and AI policy. Each one says what I wanted to find out, how I went about it, and what I found.</p>
      </header>
      <section style={{ paddingBottom: 40 }}>
        <PostList posts={posts} filter />
      </section>
    </div>
  );
}
