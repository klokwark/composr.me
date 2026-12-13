"use client";

import ArrowDown from "@gravity-ui/icons/ArrowDown";
import ArrowUpRight from "@gravity-ui/icons/ArrowUpRight";
import { useMotionValueEvent, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Mascot } from "./mascot";
import styles from "./hero.module.css";

const frames = [
  { image: "nia-live.webp", x: 6, y: 33, depth: -110, travel: 960, angle: -17, size: 25, focus: 68, front: true },
  { image: "soft-signal.webp", x: 94, y: 33, depth: -160, travel: 1010, angle: 17, size: 24, focus: 50, front: true },
  { image: "ether.svg", x: 27, y: 11, depth: -440, travel: 1330, angle: -11, size: 20, focus: 45 },
  { image: "prism.svg", x: 73, y: 11, depth: -570, travel: 1430, angle: 11, size: 23, focus: 53 },
  { image: "flux.svg", x: 8, y: 75, depth: -340, travel: 1160, angle: 16, size: 25, focus: 57 },
  { image: "nia-vale.webp", x: 92, y: 75, depth: -420, travel: 1210, angle: -16, size: 28, focus: 64 },
  { image: "chroma-x.svg", x: 28, y: 96, depth: -670, travel: 1390, angle: 10, size: 24, focus: 48 },
  { image: "nebula.svg", x: 72, y: 97, depth: -820, travel: 1530, angle: -10, size: 25, focus: 70 },
];

const rings = [-1720, -1240, -800, -350];
type CSSVariables = CSSProperties & Record<`--${string}`, string | number>;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [mascotVisible, setMascotVisible] = useState(true);
  const tunnelProgress = useSpring(0, { stiffness: 232, damping: 32, restDelta: 0.001 });

  useMotionValueEvent(tunnelProgress, "change", (progress) => {
    const stage = stageRef.current;
    if (!stage) return;

    stage.style.setProperty("--progress", String(Math.min(1, Math.max(0, progress))));
    const inTunnel = progress > 0.84;
    if (inTunnel !== stage.hasAttribute("data-in-tunnel")) {
      stage.toggleAttribute("data-in-tunnel", inTunnel);
      setMascotVisible(!inTunnel);
    }
  });

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    section.setAttribute("data-tunnel-ready", "");
    stage.style.setProperty("--progress", "0");
    let frame = 0;
    let lastProgress: number | undefined;
    const draw = () => {
      frame = 0;
      const travel = stage.offsetHeight * 0.68;
      const progress = motion.matches || travel <= 0
        ? 0
        : Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel));
      if (progress === lastProgress) return;
      if (lastProgress === undefined || progress === 0 || progress === 1) {
        tunnelProgress.jump(progress);
      } else {
        tunnelProgress.set(progress);
      }
      lastProgress = progress;
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
      section.removeAttribute("data-tunnel-ready");
    };
  }, [tunnelProgress]);

  return (
    <section className={styles.hero} ref={sectionRef} aria-labelledby="hero-heading">
      <div className={styles.stage} ref={stageRef} data-hero-stage>
        <div className={styles.grain} aria-hidden="true" />
        <div className={styles.wash} aria-hidden="true" />
        <div className={styles.perspective} aria-hidden="true">
          <div className={styles.vanishingPoint} />
          <div className={styles.space}>
            {rings.map((depth) => (
              <span className={styles.ring} key={depth} style={{ "--depth": depth } as CSSVariables} />
            ))}
            {frames.map(({ image, x, y, depth, travel, angle, size, focus, front }) => {
              const style: CSSVariables = {
                "--x": `${x - 50}cqw`,
                "--y": `${y - 50}cqh`,
                "--depth": depth,
                "--travel": travel,
                "--angle": `${angle}deg`,
                "--card-width": `${size}cqw`,
                "--focus": `${focus}%`,
              };
              return (
                <div className={styles.frame} key={`${image}-${x}`} style={style} data-front={!!front}>
                  <Image
                    src={`/art/${image}`}
                    alt=""
                    fill
                    sizes="(max-width: 720px) 150px, (max-width: 1200px) 23vw, 350px"
                    loading={front ? "eager" : "lazy"}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles.veil} aria-hidden="true" />

        <div className={styles.lead}>
          <div className={styles.coda}><Mascot animated={mascotVisible} /></div>
          <p className={styles.eyebrow}>For independent artists</p>
          <h1 id="hero-heading">Stop making fans<br /><em>hunt for your music.</em></h1>
          <p className={styles.description}>
            Put your music, shows, and artist site behind one link. Update it once and get back to making things.
          </p>
          <div className={styles.actions}>
            <a className="button button-dark" href="#waitlist">Join the waitlist <ArrowUpRight aria-hidden="true" /></a>
            <a className={`button ${styles.explore}`} href="#features">See what’s inside <ArrowDown aria-hidden="true" /></a>
          </div>
        </div>

        <span className={styles.scrollCue} aria-hidden="true"><ArrowDown /> Scroll to explore</span>
      </div>
    </section>
  );
}
