import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Comments from "@/components/Comments";
import Toc, { TocMobile } from "@/components/Toc";
import { formatDate, getPapers, getPost, getPosts } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { meta, html, headings, minutes } = post;

  const all = getPosts();
  const i = all.findIndex((p) => p.slug === slug);
  const newer = all[i - 1];
  const older = all[i + 1];
  const papers = getPapers();
  const related = (meta.related ?? [])
    .map((r) => {
      const paper = papers.find((p) => p.id === r.paper);
      const section = paper?.sections?.find((s) => s.id === r.section);
      return paper && section ? { paper, section } : null;
    })
    .filter(Boolean) as { paper: (typeof papers)[number]; section: { id: string; title: string; page: number } }[];

  return (
    <div className="article-wrap">
      <div>
        <header className="article-head">
          <Link href="/writing/" className="back">← All writing</Link>
          <h1>{meta.title}</h1>
          <p className="summary">{meta.summary}</p>
          <div className="article-meta">
            <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            <span>{minutes} min read</span>
          </div>
          <div className="tags">{meta.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </header>

        {related.map((r) => (
          <div key={r.section.id} className="related">
            Related: <a href={`/research/#pub-${r.paper.id}`}>{r.section.title}</a>, in <em>{r.paper.title}</em> (page {r.section.page}).
          </div>
        ))}

        <TocMobile headings={headings} />
        <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        <Comments slug={slug} />

        <nav className="post-foot" aria-label="More posts">
          {older ? <Link href={`/writing/${older.slug}/`}>← {older.title}</Link> : <span />}
          {newer ? <Link href={`/writing/${newer.slug}/`}>{newer.title} →</Link> : <span />}
        </nav>
      </div>
      <Toc headings={headings} />
    </div>
  );
}
