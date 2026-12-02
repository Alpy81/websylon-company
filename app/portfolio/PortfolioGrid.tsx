"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

type Kategorie = "alle" | "web" | "app";

type Projekt = {
  kategorie: "web" | "app";
  type: "fertig" | "soon";
  image?: string;
  icon?: string;
  tag: string;
  title: string;
  text: string;
  href?: string;
};

const projekte: Projekt[] = [
  /* ── Websites ── */
  {
    kategorie: "web",
    type: "fertig",
    image: "/images/demo-fitness.png",
    tag: "Fitness & Sport",
    title: "Fitness Club",
    text: "Energiegeladenes Design mit Kursplan, Mitglieder-Login und modernem Buchungssystem.",
    href: "https://fitness-club-demo.vercel.app",
  },
  {
    kategorie: "web",
    type: "fertig",
    image: "/images/demo-steuerkanzlei.jpg",
    tag: "Recht & Finanzen",
    title: "Steuerkanzlei",
    text: "Seriöser Auftritt für Steuerberater mit moderner Terminbuchungs-Funktion und Kontaktformular.",
    href: "https://tax-office-demo.vercel.app",
  },
  {
    kategorie: "web",
    type: "fertig",
    image: "/images/demo-sperrzone24.png",
    tag: "Dienstleistungen",
    title: "Sperrzone24",
    text: "Professioneller Auftritt für die Branche in der Verkehrssicherheit mit modernem Design und Terminbuchung.",
    href: "https://sperrzone24.de",
  },
  {
    kategorie: "web",
    type: "fertig",
    image: "/images/demo-thai-massage.jpg",
    tag: "Beauty & Wellness",
    title: "Thai Massage Salon",
    text: "Elegantes Design mit Galerie und Online-Buchung für Premium-Massagesalon.",
    href: "https://thai-massage-salon-demo.vercel.app",
  },
  {
    kategorie: "web",
    type: "fertig",
    image: "/images/demo-personalvermittler.png",
    tag: "Start-up",
    title: "Personalvermittler",
    text: "Zeitgemäße Website mit Bewerbungsformular und Terminbuchungs-Funktion.",
    href: "https://hr-recruiting-demo.vercel.app",
  },
  {
    kategorie: "web",
    type: "soon",
    icon: "⚕️",
    tag: "Gesundheitswesen",
    title: "Arztpraxis",
    text: "DSGVO-konforme Website einer Arztpraxis mit Online-Terminbuchung.",
  },

  /* ── Apps (Platzhalter) ── */
  {
    kategorie: "app",
    type: "soon",
    icon: "📱",
    tag: "Mobile App",
    title: "App-Demo 1",
    text: "Hier entsteht eine Demo-App für iOS und Android.",
  },
  {
    kategorie: "app",
    type: "soon",
    icon: "📱",
    tag: "Mobile App",
    title: "App-Demo 2",
    text: "Hier entsteht eine Demo-App für iOS und Android.",
  },
  {
    kategorie: "app",
    type: "soon",
    icon: "📱",
    tag: "Mobile App",
    title: "App-Demo 3",
    text: "Hier entsteht eine Demo-App für iOS und Android.",
  },
  {
    kategorie: "app",
    type: "soon",
    icon: "📱",
    tag: "Mobile App",
    title: "App-Demo 4",
    text: "Hier entsteht eine Demo-App für iOS und Android.",
  },
  {
    kategorie: "app",
    type: "soon",
    icon: "📱",
    tag: "Mobile App",
    title: "App-Demo 5",
    text: "Hier entsteht eine Demo-App für iOS und Android.",
  },
  {
    kategorie: "app",
    type: "soon",
    icon: "📱",
    tag: "Mobile App",
    title: "App-Demo 6",
    text: "Hier entsteht eine Demo-App für iOS und Android.",
  },
];

const filterOptionen: { value: Kategorie; label: string }[] = [
  { value: "alle", label: "Alle" },
  { value: "web", label: "Websites" },
  { value: "app", label: "Apps" },
];

export default function PortfolioGrid() {
  const [aktiv, setAktiv] = useState<Kategorie>("alle");

  const sichtbar =
    aktiv === "alle" ? projekte : projekte.filter((p) => p.kategorie === aktiv);

  return (
    <section className={styles.grid}>
      {/* ── Filter ── */}
      <div
        className={styles.filterBar}
        role="group"
        aria-label="Projekte filtern"
      >
        {filterOptionen.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`${styles.filterBtn} ${
              aktiv === value ? styles["filterBtn--active"] : ""
            }`}
            aria-pressed={aktiv === value}
            onClick={() => setAktiv(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── Karten ── */}
      <div className={styles.gridInner}>
        {sichtbar.map((p) => {
          if (p.type === "fertig") {
            return (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
              >
                <div className={styles.imageWrapper}>
                  <Image
                    src={p.image!}
                    alt={p.title}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.tag}>{p.tag}</span>
                  <h2 className={styles.cardTitle}>{p.title}</h2>
                  <p className={styles.cardText}>{p.text}</p>
                  <span className={styles.cardBtn}>Demo ansehen →</span>
                </div>
              </a>
            );
          }
          return (
            <div key={p.title} className={styles.cardSoon}>
              <div className={styles.soonImageWrapper}>
                <span>{p.icon}</span>
              </div>
              <div className={styles.soonContent}>
                <span className={styles.soonBadge}>Demnächst</span>
                <h2 className={styles.soonTitle}>{p.title}</h2>
                <p className={styles.soonText}>{p.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
