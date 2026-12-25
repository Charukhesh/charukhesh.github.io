"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { profile } from "@/data/profile";

const SECTIONS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/leadership", label: "Leadership" },
  { href: "/publications", label: "Publications & achievements" },
  { href: "/about", label: "About" }
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const current = (href: string) =>
    (href === "/" ? pathname === "/" : pathname.startsWith(href)) ? ("page" as const) : undefined;

  return (
    <header className="nav">
      <div className="container nav__row">
        <Link href="/" className="nav__mark" aria-label="CBR, home">CBR</Link>

        <nav className="nav__links" aria-label="Main">
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} className="item" aria-current={current(s.href)}>{s.label}</Link>
          ))}
        </nav>

        <div className="nav__side">
          <a className="item" href="https://mail.google.com/mail/?view=cm&fs=1&to=ae22b028@smail.iitm.ac.in" target="_blank" rel="noopener noreferrer">Email</a>
          <a className="item" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <button type="button" className="item nav__menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="nav__drop container" aria-label="Menu">
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} className="item" aria-current={current(s.href)} onClick={() => setOpen(false)}>{s.label}</Link>
          ))}
          <a className="item" href="mailto:ae22b028@smail.iitm.ac.in">Email</a>
          <a className="item" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      )}
    </header>
  );
}
