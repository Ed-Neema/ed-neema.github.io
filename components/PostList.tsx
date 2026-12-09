"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/content";

export default function PostList({ posts, dates, filter = false }: { posts: PostMeta[]; dates: Record<string, string>; filter?: boolean }) {
  const tags = useMemo(() => {
    const count: Record<string, number> = {};
    posts.forEach((p) => p.tags.forEach((t) => (count[t] = (count[t] || 0) + 1)));
    return Object.keys(count).sort((a, b) => count[b] - count[a]);
  }, [posts]);
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;

  return (
    <>
      {filter && tags.length > 1 && (
        <div className="filter" role="group" aria-label="Filter by topic">
          <button aria-pressed={tag === null} onClick={() => setTag(null)}>All</button>
          {tags.map((t) => (
            <button key={t} aria-pressed={tag === t} onClick={() => setTag(tag === t ? null : t)}>{t}</button>
          ))}
        </div>
      )}
      <ul className="post-list">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link href={`/writing/${p.slug}/`} className="post-row">
              <time dateTime={p.date}>{dates[p.slug]}</time>
              <div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                {filter && (
                  <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
