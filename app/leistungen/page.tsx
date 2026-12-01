import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Web & App-Entwicklung aus einer Hand – Web-Design, Full-Stack Development, App-Entwicklung für iOS und Android, Relaunch, SEO und Wartung.",
};

/* ── Leistungs-Icons ── */
const IconMonitor = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </svg>
);
const IconCode = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const IconPhone = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);
const IconChart = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);
const IconGear = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
const IconRefresh = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
);

// Änderung: komplettes Array leistungen
const leistungen = [
  {
    id: "webdesign",
    icon: <IconMonitor />,
    title: "Web-Design",
    desc: "Modernes, conversion-optimiertes Design, das Ihre Marke perfekt repräsentiert – responsiv, barrierefrei, übersichtlich und auf allen Geräten überzeugend.",
    features: [
      "Responsive Design für alle Geräte",
      "UX/UI-Optimierung",
      "Corporate Identity",
      "Barrierefreiheit (WCAG)",
    ],
  },
  {
    id: "fullstack",
    icon: <IconCode />,
    title: "Full-Stack Development",
    desc: "Skalierbare Web-Applikationen vom Frontend bis hin zum Backend – mit modernsten Technologien, sauberem Code sowie maximaler Performance ausgestattet.",
    features: [
      "React, Vue, Next.js",
      "Node.js, Python, PHP",
      "API-Integration & GraphQL",
      "Performance-Optimierung",
    ],
  },
  {
    id: "apps",
    icon: <IconPhone />,
    title: "App-Entwicklung",
    desc: "Plattformübergreifende Apps für iOS und Android mit React Native und Expo – mit einer gemeinsamen Codebasis, schnell umgesetzt und mit nativem Look and Feel.",
    features: [
      "React Native & Expo",
      "iOS & Android aus einer Codebasis",
      "Push-Notifications",
      "Veröffentlichung in den Stores",
    ],
  },
  {
    id: "relaunch",
    icon: <IconRefresh />,
    title: "Relaunch & Redesign",
    desc: "Ihre bestehende Website oder App wird modernisiert – schneller, übersichtlicher und technisch auf dem neuesten Stand, ohne dass Ihre Inhalte verloren gehen.",
    features: [
      "Analyse des Bestands",
      "Modernes Redesign",
      "Performance-Optimierung",
      "Umzug mit SEO-Erhalt",
    ],
  },
  {
    id: "seo",
    icon: <IconChart />,
    title: "SEO & Marketing",
    desc: "Ihre Website wird nur gefunden, wenn sie ranking-optimiert ist. Wir sorgen für Sichtbarkeit – technisch und inhaltlich zeitgemäß.",
    features: [
      "Google Rankings verbessern",
      "Keyword-Optimierung",
      "Technical SEO & Core Web Vitals",
      "Local SEO für regionale Betriebe",
    ],
  },
  {
    id: "wartung",
    icon: <IconGear />,
    title: "Wartung & Support",
    desc: "Damit Ihre Website oder App dauerhaft sicher und aktuell bleibt – mit regelmäßigen Updates, Backups und schneller Hilfe bei Fragen.",
    features: [
      "Updates & Sicherheit",
      "Backups & Monitoring",
      "Laufende Anpassungen",
      "Headless-CMS (Strapi) auf Anfrage",
    ],
  },
];

const prozessSteps = [
  {
    number: "01",
    title: "Erstgespräch",
    text: "Wir hören zu, analysieren Ihre Anforderungen und entwickeln gemeinsam eine klare Vision.",
  },
  {
    number: "02",
    title: "Konzept & Design",
    text: "Auf Basis Ihrer Ziele erstellen wir ein maßgeschneidertes Konzept und erste Design-Entwürfe.",
  },
  {
    number: "03",
    title: "Entwicklung",
    text: "Wir setzen das Projekt mit modernsten Technologien um – transparent, iterativ und qualitätsorientiert.",
  },
  {
    number: "04",
    title: "Launch & Support",
    text: "Nach ausführlichem Testing geht Ihre Website live oder Ihre App in den Store. Wir begleiten Sie auch danach langfristig.",
  },
];

export default function Leistungen() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Was wir bieten
          </div>
          <h1 className={styles.heroTitle}>
            Full-Service Web &{" "}
            <span className={styles.noWrap}>App-Entwicklung</span> <br />
            <span className={styles.heroTitleAccent}>aus einer Hand</span>
          </h1>
          <p className={styles.heroSubtext}>
            Von der ersten Idee bis zum fertigen Produkt – wir bieten alles was
            Ihre digitale Präsenz braucht, um wirklich zu überzeugen.
          </p>
        </div>
      </section>

      <section className={styles.grid}>
        <div className={styles.gridInner}>
          {leistungen.map(({ id, icon, title, desc, features }) => (
            <div key={id} id={id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.cardHead}>
                  <span className={styles.cardIcon}>{icon}</span>
                  <h2 className={styles.cardTitle}>{title}</h2>
                </div>
                <p className={styles.cardDesc}>{desc}</p>
              </div>
              <ul className={styles.cardFeatures}>
                {features.map((f) => (
                  <li key={f} className={styles.cardFeature}>
                    <span className={styles.cardFeatureCheck}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.prozess}>
        <div className={styles.prozessInner}>
          <div className={styles.prozessHeader}>
            <span className={styles.sectionLabel}>Unser Prozess</span>
            <h2 className={styles.sectionTitle}>
              So arbeiten wir{" "}
              <span className={styles.sectionTitleAccent}>zusammen</span>
            </h2>
          </div>
          <div className={styles.prozessGrid}>
            {prozessSteps.map(({ number, title, text }) => (
              <div key={number} className={styles.prozessStep}>
                <div className={styles.prozessNumber}>{number}</div>
                <h3 className={styles.prozessTitle}>{title}</h3>
                <p className={styles.prozessText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Bereit für Ihr nächstes Projekt?</h2>
          <p className={styles.ctaText}>
            Lassen Sie uns in einem kostenlosen Erstgespräch herausfinden,
            welche Leistungen am besten zu Ihren Zielen passen.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/kontakt" className={styles.ctaBtnPrimary}>
              Kostenloses Erstgespräch
            </Link>
            <Link href="/portfolio" className={styles.ctaBtnSecondary}>
              Referenzen ansehen
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
