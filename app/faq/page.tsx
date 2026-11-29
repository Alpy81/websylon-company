"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const faqs = [
  {
    question: "Was kostet eine Website oder App?",
    answer:
      "Die Investition hängt stark von Ihren individuellen Anforderungen ab: Umfang, gewünschte Funktionen, Design-Komplexität und technische Features spielen eine Rolle. Nach einem kostenlosen Erstgespräch analysieren wir Ihre Bedürfnisse und erstellen ein transparentes, maßgeschneidertes Angebot – ohne versteckte Kosten.",
  },
  {
    question: "Entwickeln Sie auch Apps für iOS und Android?",
    answer:
      "Ja. Wir entwickeln plattformübergreifende Apps mit React Native und Expo – mit einer gemeinsamen Codebasis für iOS und Android. Das spart in der Regel Zeit und Kosten gegenüber zwei getrennten Entwicklungen. Auf Wunsch unterstützen wir Sie auch bei der Veröffentlichung im App Store und bei Google Play.",
  },
  {
    question: "Wie lange dauert die Entwicklung?",
    answer:
      "Standard-Websites dauern in der Regel 2–3 Wochen von Konzept bis Launch, kleinere Websites können in 1–2 Wochen fertig sein. Individuelle Web-Anwendungen und Apps benötigen je nach Umfang mehrere Wochen bis Monate. Nach dem Erstgespräch erhalten Sie von uns einen realistischen Zeitplan.",
  },
  {
    question: "Bieten Sie auch Wartung und Support an?",
    answer:
      "Ja. Wir bieten Wartung und Support nach individueller Absprache an, abgestimmt auf die Größe Ihres Projekts. Dazu gehören regelmäßige Updates, Backups, technischer Support und kleinere Anpassungen. Für größere Änderungen erstellen wir ein individuelles Angebot.",
  },
  {
    question: "Kann ich meine Website später selbst bearbeiten?",
    answer:
      "Ja, das ist möglich. Auf Wunsch binden wir ein benutzerfreundliches Content-Management-System an, zum Beispiel ein Headless-CMS wie Strapi. Damit können Sie Texte, Bilder und Inhalte selbst ändern – ohne Programmierkenntnisse. Wir zeigen Ihnen, wie das System funktioniert.",
  },
  {
    question: "Was ist mit SEO und Google-Rankings?",
    answer:
      "Unsere Websites werden technisch SEO-optimiert aufgebaut: schnelle Ladezeiten, mobilfreundlich, sauberer Code und strukturierte Daten. Für gezieltes SEO bieten wir zusätzlich Keyword-Recherche, Content-Optimierung und lokales SEO an. Eine bestimmte Platzierung bei Google kann allerdings niemand garantieren – wir schaffen die beste Grundlage dafür.",
  },
  {
    question: "Arbeiten Sie auch mit bestehenden Websites oder Apps?",
    answer:
      "Ja. Wir können Ihre bestehende Website oder App modernisieren, erweitern oder komplett neu aufsetzen. Nach einer Analyse sagen wir Ihnen ehrlich, ob eine Überarbeitung oder ein Neustart sinnvoller ist. Inhalte und Daten können wir in der Regel übernehmen.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <main>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Häufige Fragen
          </div>
          <h1 className={styles.heroTitle}>
            Fragen & <span className={styles.heroTitleAccent}>Antworten</span>
          </h1>
          <p className={styles.heroSubtext}>
            Alles was Sie über unsere Dienstleistungen wissen müssen –
            transparent und ehrlich beantwortet.
          </p>
        </div>
      </section>

      {/* ── FAQ Liste ── */}
      <section className={styles.faqSection}>
        <div className={styles.faqInner}>
          {faqs.map((faq, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.question} onClick={() => toggle(i)}>
                <span className={styles.questionText}>{faq.question}</span>
                <span
                  className={`${styles.icon} ${
                    openIndex === i ? styles["icon--open"] : ""
                  }`}
                >
                  +
                </span>
              </div>
              <div
                className={`${styles.answer} ${
                  openIndex === i ? styles["answer--open"] : ""
                }`}
              >
                <p className={styles.answerText}>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Noch weitere Fragen?</h2>
          <p className={styles.ctaText}>
            Kontaktieren Sie uns direkt – wir antworten innerhalb von 24 Stunden
            und beraten Sie kostenlos und unverbindlich.
          </p>
          <Link href="/kontakt" className={styles.ctaBtn}>
            Jetzt Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </main>
  );
}
