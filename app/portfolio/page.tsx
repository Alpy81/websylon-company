import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";
import PortfolioGrid from "./PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Unsere Demo-Projekte – moderne Websites und plattformübergreifende Apps für verschiedene Branchen.",
};

export default function Portfolio() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Unser Portfolio
          </div>
          <h1 className={styles.heroTitle}>
            Projekte, die{" "}
            <span className={styles.heroTitleAccent}>überzeugen</span>
          </h1>
          <p className={styles.heroSubtext}>
            Ein Überblick unserer Demo-Projekte für Web und Apps – eine große
            Auswahl an Branchen wird von uns abgedeckt. So könnte Ihr digitaler
            Auftritt aussehen!
          </p>
        </div>
      </section>

      {/* ── Grid mit Filter ── */}
      <PortfolioGrid />

      {/* ── CTA ── */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>
            Ihr Projekt könnte das nächste sein
          </h2>
          <p className={styles.ctaText}>
            Lassen Sie uns gemeinsam Ihren digitalen Auftritt auf das nächste
            Level bringen.
          </p>
          <Link href="/kontakt" className={styles.ctaBtn}>
            Jetzt Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </main>
  );
}
