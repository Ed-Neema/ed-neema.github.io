import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page-head">
      <p className="kicker">Not found</p>
      <h1>That page is not here</h1>
      <p className="muted">It may have moved when the site was rebuilt. <Link href="/">Go to the homepage</Link>.</p>
    </div>
  );
}
