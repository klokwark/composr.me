"use client";

import ArrowRight from "@gravity-ui/icons/ArrowRight";
import Calendar from "@gravity-ui/icons/Calendar";
import Check from "@gravity-ui/icons/Check";
import LinkIcon from "@gravity-ui/icons/Link";
import MusicNote from "@gravity-ui/icons/MusicNote";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import styles from "./workflow.module.css";

const examples = [
  {
    label: "Tour dates",
    icon: Calendar,
    cover: "nia-vale.webp",
    heading: "The Berlin show just moved.",
    prompt: "Change the date in Nia’s show list and watch her public site update.",
    action: "Move the show to 13 March",
    before: { title: "Berlin · 6 March", detail: "Silent Green" },
    after: { title: "Berlin · 13 March", detail: "Silent Green · Date updated" },
    location: "niavale.composr.me/shows",
  },
  {
    label: "Releases",
    icon: MusicNote,
    cover: "soft-signal.webp",
    heading: "The single is ready to drop.",
    prompt: "Publish the release and see how it appears on Nia’s site.",
    action: "Publish Soft Signal",
    before: { title: "Soft Signal", detail: "New single coming soon" },
    after: { title: "Soft Signal is out now", detail: "Artwork, credits, and listening links" },
    location: "niavale.composr.me/music",
  },
  {
    label: "Artist site",
    icon: LinkIcon,
    cover: "nia-live.webp",
    heading: "It’s time to announce a show.",
    prompt: "Change the featured link on Nia’s homepage. Her profile address stays the same.",
    action: "Feature the Berlin show",
    before: { title: "Listen to Soft Signal", detail: "Featured on Nia’s homepage" },
    after: { title: "See Nia Vale in Berlin", detail: "Featured on Nia’s homepage" },
    location: "niavale.composr.me",
  },
];

export function Workflow() {
  const [selection, setSelection] = useState({ index: 0, applied: false });
  const reduced = useReducedMotion();
  const example = examples[selection.index];
  const preview = selection.applied ? example.after : example.before;
  const QuickIcon = example.icon;
  const transition = { duration: reduced ? 0 : 0.19 };

  function setApplied(applied: boolean) {
    setSelection((current) => current.index === selection.index ? { ...current, applied } : current);
  }

  return (
    <section className={styles.workflow} id="workflow" aria-labelledby="workflow-heading">
      <div className="site-container">
        <div className={styles.heading}>
          <div>
            <p className="section-label">Try a demo</p>
            <h2 id="workflow-heading">Edit it here.<br />See it change there.</h2>
          </div>
          <p>Ever changed a show date in three places and missed a fourth? Try an update for Nia Vale, our fictional artist.</p>
        </div>

        <div className={styles.demo}>
          <div className={styles.switcher} role="group" aria-label="Choose a demo">
            {examples.map(({ label, icon: Icon }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={selection.index === index}
                onClick={() => setSelection((current) => current.index === index ? current : { index, applied: false })}
              >
                {selection.index === index && (
                  <motion.span
                    className={styles.selected}
                    layoutId={reduced ? undefined : "artist-demo-selection"}
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                <span className={styles.option}><Icon aria-hidden="true" /> {label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              className={styles.scenario}
              key={example.label}
              initial={{ opacity: 0, y: reduced ? 0 : 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -5 }}
              transition={transition}
            >
              <div className={styles.editor}>
                <span className={styles.context}><QuickIcon aria-hidden="true" /> In the artist editor</span>
                <h3>{example.heading}</h3>
                <p>{example.prompt}</p>
                <div className={styles.controls}>
                  <button
                    className="button button-dark"
                    type="button"
                    disabled={selection.applied}
                    onClick={() => setApplied(true)}
                  >
                    {selection.applied ? "Update published" : example.action}
                    {selection.applied ? <Check aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
                  </button>
                  {selection.applied && (
                    <button className={styles.reset} type="button" onClick={() => setApplied(false)}>
                      Reset demo
                    </button>
                  )}
                </div>
              </div>

              <figure className={styles.preview} aria-label="Example artist site">
                <Image src={`/art/${example.cover}`} alt="" fill sizes="(max-width: 700px) 90vw, 550px" />
                <figcaption className={styles.previewContent}>
                  <span className={styles.location}><LinkIcon aria-hidden="true" /> {example.location}</span>
                  <div className={styles.live} aria-live="polite" aria-atomic="true">
                    <AnimatePresence initial={false} mode="wait">
                      <motion.div
                        key={preview.title}
                        initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduced ? 0 : -6 }}
                        transition={transition}
                      >
                        <strong>{preview.title}</strong>
                        <span>{preview.detail}</span>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </figcaption>
              </figure>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
