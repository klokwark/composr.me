"use client";

import ArrowUpRight from "@gravity-ui/icons/ArrowUpRight";
import Bars from "@gravity-ui/icons/Bars";
import Xmark from "@gravity-ui/icons/Xmark";
import Link from "next/link";
import { useRef, useState } from "react";
import { Brand } from "./brand";
import styles from "./site.module.css";

const links = [
  { href: "/#features", text: "Features" },
  { href: "/#studio", text: "Website Studio" },
  { href: "/#workflow", text: "How it works" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          closeMenu();
          toggleRef.current?.focus();
        }
      }}
    >
      <div className={styles.navShell}>
        <Brand />
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {links.map(({ href, text }) => <Link key={href} href={href}>{text}</Link>)}
        </nav>
        <Link className={styles.navCta} href="/#waitlist" onClick={closeMenu}>
          Join the waitlist <ArrowUpRight aria-hidden="true" />
        </Link>
        <button
          className={styles.menuToggle}
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <Xmark aria-hidden="true" /> : <Bars aria-hidden="true" />}
        </button>
        <nav
          id="mobile-navigation"
          className={styles.mobileNav}
          aria-label="Main navigation"
          hidden={!open}
        >
          {links.map(({ href, text }) => (
            <Link key={href} href={href} onClick={closeMenu}>{text}<ArrowUpRight aria-hidden="true" /></Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
