"use client";
import { useEffect, useState } from "react";
import type { Heading } from "@/lib/content";

// Side table of contents that follows the reader, plus a thin progress bar at
// the top of the page. On narrow screens a folded list shows instead.
export default function Toc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string | null>(headings[0]?.id ?? null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const article = document.querySelector("article.prose") as HTMLElement | null;
      if (article) {
        const r = article.getBoundingClientRect();
        const total = r.height - window.innerHeight * 0.6;
        setProgress(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
      }
      let current = els[0]?.id ?? null;
      for (const el of els) if (el.getBoundingClientRect().top < 140) current = el.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [headings]);

  if (!headings.length) return null;
  return (
    <>
      <div className="progress" style={{ width: `${progress * 100}%` }} aria-hidden="true" />
      <nav className="toc" aria-label="On this page">
        <p>On this page</p>
        <ol>
          {headings.map((h) => (
            <li key={h.id} className={h.level === 3 ? "l3" : undefined}>
              <a href={`#${h.id}`} className={active === h.id ? "active" : undefined}>{h.text}</a>
            </li>
          ))}
        </ol>
        <div className="toc-meter">{Math.round(progress * 100)}% read</div>
      </nav>
    </>
  );
}

export function TocMobile({ headings }: { headings: Heading[] }) {
  if (!headings.length) return null;
  return (
    <details className="toc-mobile">
      <summary>On this page</summary>
      <ol>
        {headings.filter((h) => h.level === 2).map((h) => (
          <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>
        ))}
      </ol>
    </details>
  );
}
