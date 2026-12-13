import Link from "next/link";
import styles from "./site.module.css";

export function Brand() {
  return (
    <Link href="/" className={styles.brand} aria-label="Composr home">
      composr.
    </Link>
  );
}
