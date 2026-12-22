import Link from "next/link";
import { newsTopics } from "@/content/news-topics";
import type { Locale } from "@/content/founder-site";
import styles from "./TopicCloud.module.css";

/**
 * TopicCloud — v27: the 13 canonical news topic hubs as a link cloud.
 * Used on the newsroom index, archive pagination pages and topic hubs
 * (deep internal linking between every news surface and the hubs).
 */
export default function TopicCloud({
  locale,
  active,
  title,
  counts,
}: {
  locale: Locale;
  active?: string;
  title?: string;
  counts?: Map<string, number>;
}) {
  const fa = locale === "fa";
  const label = fa ? "دسته‌بندی‌های خبری" : "News topics";
  return (
    <nav className={styles.cloud} aria-label={title ?? label}>
      {title ? <span className={styles.title}>{title}</span> : null}
      <div className={styles.chips}>
        {newsTopics.map((topic) => {
          const count = counts?.get(topic.slug);
          return (
            <Link
              key={topic.slug}
              href={`/${locale}/news/topics/${topic.slug}`}
              className={topic.slug === active ? styles.active : undefined}
              aria-current={topic.slug === active ? "page" : undefined}
            >
              {fa ? topic.nameFa : topic.nameEn}
              {typeof count === "number" && count > 0 ? (
                <small aria-hidden="true">{count}</small>
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
