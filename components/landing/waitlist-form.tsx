"use client";

import ArrowUpRight from "@gravity-ui/icons/ArrowUpRight";
import Check from "@gravity-ui/icons/Check";
import { useActionState } from "react";
import { joinWaitlist } from "@/app/waitlist-action";
import styles from "./waitlist.module.css";

export function WaitlistForm() {
  const [state, action, pending] = useActionState(joinWaitlist, { status: "idle" }, "/#waitlist");
  const error = state.status === "error" ? state : null;

  if (state.status === "success") {
    return (
      <div className={styles.pass} role="status">
        <span className={styles.check}><Check aria-hidden="true" /></span>
        <h2 id="waitlist-heading">You’re on the list.</h2>
        <p className={styles.description}>We’ll email you when early access opens.</p>
      </div>
    );
  }

  return (
    <form className={styles.pass} action={action} aria-busy={pending}>
      <p className="section-label">Early access</p>
      <h2 id="waitlist-heading">Get in before<br />the doors open.</h2>
      <p className={styles.description}>Building a site for your next release? Be among the first artists to try Composr.</p>
      <label htmlFor="waitlist-email">Email address</label>
      <div className={styles.fields}>
        <input
          id="waitlist-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={error?.email}
          maxLength={254}
          required
          aria-invalid={error?.invalid || undefined}
          aria-describedby={error ? "waitlist-help waitlist-error" : "waitlist-help"}
        />
        <button type="submit" className={`button ${styles.join}`} disabled={pending}>
          {pending ? "Joining…" : "Join the waitlist"} <ArrowUpRight aria-hidden="true" />
        </button>
      </div>
      <div hidden>
        <label htmlFor="waitlist-website">Leave this blank</label>
        <input id="waitlist-website" name="website" type="text" autoComplete="off" tabIndex={-1} />
      </div>
      {error && <p className={styles.error} id="waitlist-error" role="alert">{error.message}</p>}
      <p className={styles.help} id="waitlist-help">We’ll use your email for updates about early access.</p>
    </form>
  );
}
