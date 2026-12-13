import ArrowUpRight from "@gravity-ui/icons/ArrowUpRight";
import CirclePlay from "@gravity-ui/icons/CirclePlay";
import Globe from "@gravity-ui/icons/Globe";
import Image from "next/image";
import styles from "./features.module.css";

const shows = [
  ["06", "Mar", "Berlin", "Silent Green"],
  ["12", "Mar", "Amsterdam", "Paradiso Noord"],
  ["21", "Mar", "Paris", "La Boule Noire"],
];

export function Features() {
  return (
    <section className={styles.features} id="features" aria-labelledby="features-heading">
      <div className="site-container">
        <div className={styles.intro}>
          <h2 id="features-heading">Give your music<br />a <em>home address.</em></h2>
          <p>One artist site for the people who want to hear your work, find a ticket, or find out what comes next.</p>
        </div>

        <article className={styles.studio} id="studio">
          <div className={styles.studioCopy}>
            <span className={styles.category}><Globe aria-hidden="true" /> Website Studio</span>
            <h3>Make the page feel like your music.</h3>
            <p>Start with a layout. Make it yours with artwork, a bio, and the links you want people to find.</p>
            <a href="#workflow" className={styles.textLink}>See an update in action <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <figure className={styles.browser} aria-label="Example artist website for fictional musician Nia Vale">
            <div className={styles.address} aria-hidden="true">
              <Globe /> niavale.composr.me
            </div>
            <div className={styles.artist}>
              <Image
                src="/art/nia-live.webp"
                alt=""
                fill
                sizes="(max-width: 760px) calc(100vw - 72px), 690px"
                className={styles.artistImage}
              />
              <div className={styles.artistText}>
                <span>Soft Signal · New single</span>
                <strong>Nia Vale.</strong>
                <span className={styles.listen}><CirclePlay aria-hidden="true" /> Listen to the release</span>
              </div>
            </div>
          </figure>
        </article>

        <div className={styles.details}>
          <article className={styles.release} id="releases">
            <div className={styles.releaseArt}>
              <Image src="/art/soft-signal.webp" alt="" width={320} height={320} sizes="(max-width: 500px) 140px, 250px" />
            </div>
            <div className={styles.detailCopy}>
              <span className={styles.category}>Release pages</span>
              <h3>Give every release its moment.</h3>
              <p>Send people to one page with the cover, credits, and links to listen wherever they already do.</p>
              <span className={styles.releaseName}><CirclePlay aria-hidden="true" /><strong>Soft Signal</strong> <span>Single · Nia Vale</span></span>
            </div>
          </article>

          <article className={styles.shows} id="shows">
            <div className={styles.detailCopy}>
              <span className={styles.category}>Shows &amp; tour dates</span>
              <h3>Get them to the show.</h3>
              <p>Keep dates, venues, and ticket links together. Change a show once and the site follows.</p>
            </div>
            <ul className={styles.showList} aria-label="Example tour dates">
              {shows.map(([day, month, city, venue]) => (
                <li key={city}>
                  <span className={styles.date}><b>{day}</b> {month}</span>
                  <span className={styles.venue}><strong>{city}</strong><small>{venue}</small></span>
                  <ArrowUpRight aria-hidden="true" />
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
