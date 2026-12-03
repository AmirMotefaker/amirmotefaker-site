import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/content/founder-site";
import styles from "./InfoPage.module.css";

/*
 * Shared template for standalone informational pages (privacy, terms,
 * cookies, press kit). Bilingual, RTL-safe, static-export friendly.
 */

export type InfoSection = { headingFa: string; headingEn: string; bodyFa: ReactNode; bodyEn: ReactNode };

export default function InfoPage({
  locale,
  eyebrow,
  title,
  lead,
  sections,
  updatedLabel,
  updatedValue,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  lead: string;
  sections: InfoSection[];
  updatedLabel: string;
  updatedValue: string;
}) {
  const fa = locale === "fa";
  return (
    <main className={styles.page}>
      <section className={`wrap ${styles.hero}`}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1>{title}</h1>
        <p className={styles.lead}>{lead}</p>
      </section>

      <section className={`wrap ${styles.body}`}>
        {sections.map((s, i) => (
          <article key={s.headingEn} className={styles.block} id={`section-${i + 1}`}>
            <h2><span>{fa ? s.headingFa : s.headingEn}</span></h2>
            <div className={styles.prose}>{fa ? s.bodyFa : s.bodyEn}</div>
          </article>
        ))}
      </section>

      <section className={`wrap ${styles.meta}`}>
        <span>{updatedLabel}: <strong>{updatedValue}</strong></span>
        <Link className={styles.back} href={`/${locale}`}>{fa ? "بازگشت به خانه" : "Back to home"}</Link>
      </section>
    </main>
  );
}
