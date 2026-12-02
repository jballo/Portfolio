import "server-only";
import { GITHUB_LOGIN, getRecentContributions } from "@/lib/contributions";
import styles from "./retro.module.css";

const WEEK_COUNT = 12;

const levelClass = [
  styles.level0,
  styles.level1,
  styles.level2,
  styles.level3,
  styles.level4,
];

export default async function ContributionNote() {
  const contributions = await getRecentContributions(WEEK_COUNT);
  if (!contributions) return null;

  const { weeks, total } = contributions;
  const label = `GitHub contributions for ${GITHUB_LOGIN}: ${total} in the last ${WEEK_COUNT} weeks`;

  return (
    <>
      <div className={styles.noteShadowClip} aria-hidden="true">
        <div className={styles.noteShadow} />
      </div>
      <a
        href={`https://github.com/${GITHUB_LOGIN}`}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        className={styles.note}
      >
        <span className={styles.noteHead} aria-hidden="true">
          <span className={styles.noteTitle}>github</span>
          <span>last {WEEK_COUNT} weeks</span>
        </span>
        <span className={styles.noteGrid} aria-hidden="true">
          {weeks.map((week, weekIndex) => (
            <span key={weekIndex} className={styles.noteWeek}>
              {week.map((day, dayIndex) => (
                <span
                  key={dayIndex}
                  className={day ? levelClass[day.level] : styles.noteBlank}
                />
              ))}
            </span>
          ))}
        </span>
        <span className={styles.noteFoot} aria-hidden="true">
          @{GITHUB_LOGIN} →
        </span>
      </a>
    </>
  );
}
