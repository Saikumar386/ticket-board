"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Browse" },
  { href: "/post", label: "Post a role" },
  { href: "/applications", label: "My applications" },
  { href: "/dashboard", label: "My postings" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-border bg-paper/95 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-mono text-xs px-1.5 py-0.5 rounded border border-ink text-ink group-hover:bg-ink group-hover:text-paper transition-colors">
            #
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Ticket Board
          </span>
        </Link>
        <nav className="hidden sm:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`font-mono text-[13px] px-3 py-1.5 rounded-md transition-colors ${
                  active
                    ? "bg-ink text-paper"
                    : "text-slate hover:text-ink hover:bg-black/5"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/post"
          className="sm:hidden font-mono text-xs px-3 py-1.5 rounded-md bg-ink text-paper"
        >
          Post
        </Link>
      </div>
      <nav className="sm:hidden flex items-center gap-1 px-5 pb-3 overflow-x-auto">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`font-mono text-xs whitespace-nowrap px-3 py-1.5 rounded-md ${
                active ? "bg-ink text-paper" : "text-slate border border-border"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
