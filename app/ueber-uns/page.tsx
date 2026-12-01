import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Erfahren Sie mehr über xyliviatec – Ihr Partner für professionelle Web- und App-Entwicklung.",
};

const techStack = [
  {
    title: "Frontend",
    items: [
      "React.js & Next.js",
      "Vue.js & Nuxt.js",
      "HTML, CSS3, JavaScript",
      "Tailwind CSS, Bootstrap",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js, Express & Nest",
      "Python & Django/Flask",
      "PHP & Laravel",
      "REST APIs & GraphQL",
    ],
  },
  {
    title: "App-Entwicklung",
    items: [
      "React Native & Expo",
      "TypeScript",
      "iOS & Android",
      "App Store & Google Play",
    ],
  },
  {
    title: "Datenbanken",
    items: ["MongoDB", "PostgreSQL & MySQL", "Firebase", "Redis"],
  },
];

const whyItems = [
  {
    title: "Individuelle Lösungen",
    text: "Keine Standard-Templates. \nJede Website und jede App wird von Grund auf nach Ihren Anforderungen entwickelt – einzigartig wie Ihr Unternehmen. Ihre Marke steht im Mittelpunkt.",
  },
  {
    title: "Modernste Technologien",
    text: "Wir setzen auf zukunftssichere Technologien und Best Practices – für maximale Performance, Sicherheit und Wartbarkeit. So bleibt Ihre Website oder App auch in Zukunft schnell und erweiterbar.",
  },
  {
    title: "Persönliche Betreuung",
    text: "Von der ersten Idee bis zum Launch und darüber hinaus – Sie haben immer einen direkten Ansprechpartner an Ihrer Seite. Ihre Fragen werden schnell und verständlich beantwortet. So wissen Sie jederzeit, wie der Stand Ihres Projekts ist.",
  },
  {
    title: "Transparente Kommunikation",
    text: "Keine versteckten Kosten, keine Überraschungen. Faire Preise und klare Absprachen von Anfang an. Sie wissen schon vor dem Start, womit Sie rechnen können. Transparente Kommunikation von Anfang an.",
  },
  {
    title: "Langfristiger Support",
    text: "Unsere Zusammenarbeit endet nicht beim Launch. Auf Wunsch begleiten wir Sie mit Wartung, Updates und Support langfristig. So bleibt Ihr Projekt sicher und auf dem neuesten Stand.",
  },
  {
    title: "Schnelle Umsetzung",
    text: "Effiziente Prozesse und klare Strukturen ermöglichen es uns, Ihr Projekt termingerecht und ohne Qualitätsverlust zu liefern. Gemeinsam legen wir vorab einen realistischen Zeitplan fest.",
  },
];

export default function UeberUns() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Wer wir sind
          </div>
          <h1 className={styles.heroTitle}>
            Ihr Partner für digitale{" "}
            <span className={styles.heroTitleAccent}>Exzellenz</span>
          </h1>
          <p className={styles.heroSubtext}>
            Xyliviatec steht für professionelle Web- und App-Entwicklung mit
            einem klaren Fokus: Ihre Vision zum Leben erwecken.
          </p>
        </div>
      </section>

      {/* ── Wer wir sind ── */}
      <section className={styles.intro}>
        <div className={styles.introInner}>
          <div className={styles.introText}>
            <h2 className={styles.sectionTitle}>
              Technologie trifft{" "}
              <span className={styles.heroTitleAccent}>Leidenschaft</span>
            </h2>
            <p className={styles.sectionText}>
              <strong>XYLIVIATEC</strong> verbindet Technik mit Leidenschaft:
              Aus Ihrer Idee entsteht eine digitale Lösung, die nicht nur
              technisch überzeugt, sondern echten Mehrwert schafft – ob als
              Website oder als App. Dabei richten wir uns konsequent nach Ihren
              individuellen Vorstellungen. So entsteht ein digitaler Auftritt,
              der zu Ihrer Marke passt und Ihre Kunden überzeugt. Dabei legen
              wir Wert auf klare Absprachen, saubere Umsetzung und Ergebnisse,
              auf die Sie sich verlassen können. Ihr Erfolg ist unser Antrieb –
              von der ersten Idee bis zum fertigen Ergebnis. Lassen Sie uns
              gemeinsam herausfinden, was für Ihr Vorhaben möglich ist.
            </p>
          </div>

          <div className={styles.highlights}>
            <div className={styles.highlightBox}>
              <div className={styles.highlightHead}>
                <h3 className={styles.highlightTitle}>Langjährige Expertise</h3>
              </div>
              <p className={styles.highlightText}>
                Wir bringen eine langjährige Erfahrung in der IT mit – von
                klassischer Webentwicklung bis zur plattformübergreifenden
                App-Entwicklung mit modernsten Technologien.
              </p>
            </div>
            <div className={styles.highlightBox}>
              <div className={styles.highlightHead}>
                <h3 className={styles.highlightTitle}>
                  Innovation mit Präzision
                </h3>
              </div>
              <p className={styles.highlightText}>
                Web- und App-Entwicklung ist nicht nur unser Beruf – es ist
                unsere Passion. Wir setzen Ihre Wünsche mit Hingabe und
                technischer Exzellenz um.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className={styles.mission}>
        <div className={styles.missionInner}>
          <span className={styles.sectionLabel}>Unsere Mission</span>

          <h2 className={styles.missionQuote}>
            Jedes Unternehmen verdient eine{" "}
            <span className={styles.missionQuoteAccent}>einzigartige</span>{" "}
            Online-Präsenz
          </h2>
          <p className={styles.missionText}>
            Wir glauben, dass jedes Unternehmen – vom Start-up über den
            Mittelstand bis hin zum Großunternehmen – eine einzigartige
            Online-Präsenz verdient. Unsere Mission ist es, individuelle Web-
            und App-Lösungen zu entwickeln, die Ihre Marke stärken und Ihr
            Geschäft voranbringen.
          </p>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className={styles.tech}>
        <div className={styles.techInner}>
          <div className={styles.techHeader}>
            <span className={styles.sectionLabel}>Technologie-Stack</span>
            <h2 className={styles.sectionTitle}>
              Die Technologien hinter Ihrem{" "}
              <span className={styles.heroTitleAccent}>Erfolg</span>
            </h2>
            <p className={styles.techIntro}>
              Als Kunde müssen Sie kein Entwickler sein – aber Sie sollten
              wissen, dass wir ausschließlich auf bewährte, zukunftssichere
              Technologien setzen. Das bedeutet für Sie: schnelle Ladezeiten,
              sichere Systeme, wartbare Lösungen und keine Abhängigkeit von
              veralteten Tools.
            </p>
          </div>
          <div className={styles.techGrid}>
            {techStack.map(({ title, items }) => (
              <div key={title} className={styles.techCard}>
                <span className={styles.techCardTitle}>{title}</span>
                <ul className={styles.techList}>
                  {items.map((item) => (
                    <li key={item} className={styles.techItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Warum xyliviatec ── */}
      <section className={styles.why}>
        <div className={styles.whyInner}>
          <div className={styles.whyHeader}>
            <span className={styles.sectionLabel}>Warum xyliviatec</span>
            <h2 className={styles.sectionTitle}>Was uns unterscheidet</h2>
          </div>
          <div className={styles.whyGrid}>
            {whyItems.map((item, i) => (
              <div key={item.title} className={styles.whyCard}>
                <h3 className={styles.whyCardTitle}>
                  <span className={styles.whyNumber} aria-hidden="true">
                    0{i + 1}
                  </span>
                  {item.title}
                </h3>
                <p className={styles.whyCardText}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <span className={styles.ctaLabel}>Jetzt starten</span>
          <h2 className={styles.ctaTitle}>
            Bereit für Ihr{" "}
            <span className={styles.ctaTitleAccent}>nächstes Projekt?</span>
          </h2>
          <p className={styles.ctaText}>
            Lassen Sie uns gemeinsam Ihre digitale Vision verwirklichen –
            persönlich, transparent und mit technischer Exzellenz.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/kontakt" className={styles.ctaBtn}>
              Jetzt Kontakt aufnehmen
            </Link>
            <Link href="/leistungen" className={styles.ctaBtnSecondary}>
              Leistungen entdecken
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
