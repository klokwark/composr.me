import ArrowUp from "@gravity-ui/icons/ArrowUp";
import ArrowUpRight from "@gravity-ui/icons/ArrowUpRight";
import Link from "next/link";
import { Brand } from "./brand";
import styles from "./site.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerMain}>
          <div className={styles.footerIntro}>
            <Brand />
            <p>Give fans somewhere to go when the song ends.</p>
          </div>
          <nav className={styles.footerLinks} aria-label="Explore Composr">
            <h2>For artists</h2>
            <Link href="/#studio">Website Studio</Link>
            <Link href="/#releases">Releases</Link>
            <Link href="/#shows">Shows &amp; tour dates</Link>
          </nav>
          <nav className={styles.footerLinks} aria-label="Get started with Composr">
            <h2>Composr</h2>
            <Link href="/#workflow">How it works</Link>
            <Link href="/#faq">Common questions</Link>
            <Link className={styles.footerCta} href="/#waitlist">
              Join the waitlist <ArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getUTCFullYear()} <a className={styles.copyright} href="https://octofox.xyz/">Octofox</a></span>
          <a className={styles.backToTop} href="#top">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
