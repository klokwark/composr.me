import ArrowLeft from "@gravity-ui/icons/ArrowLeft";
import type { Metadata } from "next";
import Link from "next/link";
import { Mascot } from "@/components/landing/mascot";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found | composr.",
};

export default function NotFound() {
  return (
    <main id="main-content" className={styles.page} tabIndex={-1}>
      <div className={styles.content}>
        <div className={styles.coda}><Mascot /></div>
        <p className="section-label">404 · Page not found</p>
        <h1>Off the record.</h1>
        <p>The page you’re looking for may have moved or been removed.</p>
        <Link className="button button-dark" href="/"><ArrowLeft aria-hidden="true" /> Back to home</Link>
      </div>
    </main>
  );
}
