"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const items = [
  { href: "/research/", label: "Research" },
  { href: "/writing/", label: "Writing" },
  { href: "/cv/", label: "CV" },
  { href: "/atlas.html", label: "Model Atlas", hideSm: true },
];

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <Link href="/" className="mark">
          <span className="mark-dot" aria-hidden="true" />
          Ednah Akoth
        </Link>
        <nav className="nav" aria-label="Main">
          {items.map((it) => {
            const active = it.href !== "/atlas.html" && path?.startsWith(it.href.replace(/\/$/, ""));
            const cls = it.hideSm ? "hide-sm" : undefined;
            return it.href.endsWith(".html") ? (
              <a key={it.href} href={it.href} className={cls}>{it.label}</a>
            ) : (
              <Link key={it.href} href={it.href} className={cls} aria-current={active ? "page" : undefined}>
                {it.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
