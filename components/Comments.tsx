"use client";
import { useEffect, useRef } from "react";

// Comments live in GitHub Discussions on the site repository, through giscus.
// Same settings as the old site, so existing comment threads still show.
const GISCUS = {
  repo: "Ed-Neema/ed-neema.github.io",
  repoId: "R_kgDOVdOX2A",
  category: "Blog comments",
  categoryId: "DIC_kwDOVdOX2M4DKEyC",
};

const theme = () => {
  let t = document.documentElement.dataset.theme;
  if (!t) t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  return t === "dark" ? "noborder_dark" : "noborder_light";
};

export default function Comments({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = ref.current;
    if (!mount) return;
    mount.innerHTML = "";
    const s = document.createElement("script");
    const attrs: Record<string, string> = {
      src: "https://giscus.app/client.js",
      "data-repo": GISCUS.repo,
      "data-repo-id": GISCUS.repoId,
      "data-category": GISCUS.category,
      "data-category-id": GISCUS.categoryId,
      "data-mapping": "specific",
      "data-term": slug,
      "data-strict": "1",
      "data-reactions-enabled": "1",
      "data-emit-metadata": "0",
      "data-input-position": "top",
      "data-theme": theme(),
      "data-lang": "en",
      "data-loading": "lazy",
      crossorigin: "anonymous",
    };
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
    s.async = true;
    mount.appendChild(s);

    const sync = () => {
      const frame = document.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
      frame?.contentWindow?.postMessage({ giscus: { setConfig: { theme: theme() } } }, "https://giscus.app");
    };
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, [slug]);

  return (
    <section aria-label="Comments" style={{ marginTop: 48 }}>
      <h2 style={{ fontSize: 22 }}>Comments</h2>
      <div ref={ref} />
    </section>
  );
}
