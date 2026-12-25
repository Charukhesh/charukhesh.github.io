"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAGES = [
  { href: "/projects", label: "Work" },
  { href: "/publications", label: "Publications" }
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="nav">
      <div className="wrap nav__row">
        <Link href="/" className="nav__mark">
          Charukhesh
        </Link>
        {PAGES.map((page) => (
          <Link key={page.href} href={page.href} aria-current={pathname.startsWith(page.href) ? "page" : undefined}>
            {page.label}
          </Link>
        ))}
        <a className="btn btn--small" href="mailto:ae22b028@smail.iitm.ac.in">
          Email
        </a>
      </div>
    </header>
  );
}
