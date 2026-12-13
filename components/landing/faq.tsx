"use client";

import Plus from "@gravity-ui/icons/Plus";
import { useAnimate, useReducedMotion } from "framer-motion";
import { useRef, type MouseEvent } from "react";
import styles from "./faq.module.css";

const questions = [
  {
    question: "Can I keep my distributor?",
    answer: "Yes. Keep releasing music through the distributor you already use. Composr gives fans a place to find your music, videos, and listening links.",
  },
  {
    question: "Who is Composr for?",
    answer: "Independent artists, bands, producers, and DJs who want an artist site with their releases and upcoming shows in one place.",
  },
  {
    question: "Can I bring my own domain?",
    answer: "Artist sites are planned to have a Composr subdomain. Connecting a domain you own is also planned for a paid plan.",
  },
  {
    question: "When can I try it?",
    answer: "Composr is in development. Join the waitlist and we’ll email you when early access opens.",
  },
];

function Question({ question, answer }: (typeof questions)[number]) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [panelRef, animate] = useAnimate<HTMLDivElement>();
  const reduced = useReducedMotion();
  const running = useRef<ReturnType<typeof animate> | null>(null);
  const targetIsOpen = useRef(false);

  function toggle(event: MouseEvent<HTMLElement>) {
    const details = detailsRef.current;
    const panel = panelRef.current;
    if (!details || !panel) return;

    event.preventDefault();
    const previous = running.current;
    const shouldOpen = !(previous ? targetIsOpen.current : details.open);
    const startHeight = panel.getBoundingClientRect().height;
    const startOpacity = details.open ? Number(getComputedStyle(panel).opacity) : 0;
    targetIsOpen.current = shouldOpen;
    running.current = null;
    previous?.stop();

    if (reduced) {
      details.open = shouldOpen;
      panel.style.removeProperty("height");
      panel.style.removeProperty("opacity");
      return;
    }

    if (shouldOpen) details.open = true;
    const animation = animate(panel, {
      height: [startHeight, shouldOpen ? panel.scrollHeight : 0],
      opacity: [startOpacity, shouldOpen ? 1 : 0],
    }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
    running.current = animation;

    void animation.then(() => {
      if (running.current !== animation) return;
      running.current = null;
      details.open = shouldOpen;
      panel.style.removeProperty("height");
      panel.style.removeProperty("opacity");
    });
  }

  return (
    <details ref={detailsRef}>
      <summary onClick={toggle}>{question}<span className={styles.plus}><Plus aria-hidden="true" /></span></summary>
      <div className={styles.answer} ref={panelRef}><p>{answer}</p></div>
    </details>
  );
}

export function Faq() {
  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-heading">
      <div className={`site-container ${styles.inner}`}>
        <div className={styles.heading}>
          <p className="section-label">FAQ</p>
          <h2 id="faq-heading">Before you<br />hit publish.</h2>
        </div>
        <div className={styles.questions}>
          {questions.map(({ question, answer }) => <Question key={question} question={question} answer={answer} />)}
        </div>
      </div>
    </section>
  );
}
