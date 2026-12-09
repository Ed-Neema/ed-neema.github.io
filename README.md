# ed-neema.github.io

Personal site of Ednah Akoth, built with Next.js and published to GitHub Pages as a static site.

## Where things live

- `content/profile.ts`: your bio, interests, current and earlier projects, experience and education. Edit the text directly.
- `content/posts.json`: the list of blog posts. `content/posts/` holds one Markdown file per post.
- `content/publications.json`: papers.
- `content/questions.json`: the open questions on the Research page.
- `app/globals.css`: colours and type. The palette is the first block of the file.
- `public/`: files served as they are, including the Model Atlas (`atlas.html` and its scripts) and its data.

## Publishing a post

1. Write the post in Markdown and save it as `content/posts/your-post-name.md`. Use `##` for sections and `###` for subsections: these build the table of contents beside the post.
2. Add an entry to `content/posts.json` with `"slug": "your-post-name"`, a `title`, a `date` (`YYYY-MM-DD`, used only to order posts; it is not shown), a short `summary`, a few `tags`, and `"status": "published"`.
3. Commit to `main`. The **Deploy site** workflow builds and publishes in a minute or two.

Only posts marked `published` appear. Figures can be written as inline `<svg>` inside the Markdown; use the colour variables (`var(--ink)`, `var(--mute)`, `var(--brown)`, `var(--rule)`, `var(--surface)`) so they follow light and dark mode.

## Working on the site locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to out/
```

## Deployment

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes `out/` to GitHub Pages. In the repository's **Settings > Pages**, the source must be set to **GitHub Actions** (one time).

`.github/workflows/atlas-data.yml` refreshes the Model Atlas data every week; the deploy workflow then rebuilds the site.

Old post links (`post.html?p=slug`) redirect to the new addresses.
