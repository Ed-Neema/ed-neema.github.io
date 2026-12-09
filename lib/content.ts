// Reads everything the site shows from content/: posts, papers, open questions.
// Edit those files, not this one.
import fs from "node:fs";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import type { Root, Element } from "hast";

const DIR = path.join(process.cwd(), "content");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  status: string;
  tags: string[];
  summary: string;
  related?: { paper: string; section: string }[];
};

export type Heading = { id: string; text: string; level: 2 | 3 };

export type Paper = {
  id: string;
  title: string;
  authors: string;
  venue?: string;
  year?: string;
  status?: string;
  url?: string;
  summary: string;
  sections?: { id: string; title: string; page: number }[];
};

export type QuestionGroup = { theme: string; questions: string[] };

const readJson = <T,>(name: string): T => JSON.parse(fs.readFileSync(path.join(DIR, name), "utf8"));

export function getPosts(): PostMeta[] {
  return readJson<PostMeta[]>("posts.json")
    .filter((p) => p.status === "published" && fs.existsSync(path.join(DIR, "posts", `${p.slug}.md`)))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const getPapers = () => readJson<Paper[]>("publications.json");
export const getQuestions = () => readJson<QuestionGroup[]>("questions.json");

export async function getPost(slug: string) {
  const meta = getPosts().find((p) => p.slug === slug);
  if (!meta) return null;
  const md = fs.readFileSync(path.join(DIR, "posts", `${slug}.md`), "utf8");
  const headings: Heading[] = [];

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(() => (tree: Root) => {
      visit(tree, "element", (node: Element) => {
        if ((node.tagName === "h2" || node.tagName === "h3") && node.properties?.id) {
          headings.push({ id: String(node.properties.id), text: toString(node), level: node.tagName === "h2" ? 2 : 3 });
        }
        // Wide tables scroll on small screens instead of breaking the layout.
        if (node.tagName === "table") {
          node.properties = { ...node.properties, className: ["table"] };
        }
      });
    })
    .use(rehypeStringify)
    .process(md);

  const words = md.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return { meta, html: String(file), headings, minutes: Math.max(1, Math.round(words / 230)) };
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
