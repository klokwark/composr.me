import { WaitlistForm } from "./waitlist-form";
import styles from "./waitlist.module.css";

export function Waitlist() {
  return (
    <section className={styles.waitlist} id="waitlist" aria-labelledby="waitlist-heading">
      <div className={styles.inner}>
        <div className={styles.record} aria-hidden="true"><span /></div>
        <WaitlistForm />
      </div>
    </section>
  );
}
