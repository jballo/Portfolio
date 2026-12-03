import type { ReactNode } from "react";
import ContributionNote from "./ContributionNote";
import ResumeLink from "./ResumeLink";
import ScreenNav from "./ScreenNav";
import ScreenScroller from "./ScreenScroller";
import { contactLinks } from "./links";
import styles from "./retro.module.css";

const GROOVE_COUNT = 5;
const MACHINE_NAME = "Jonathan";

function ContactKeys() {
  return (
    <>
      {contactLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className={styles.key}
          {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {link.label}
        </a>
      ))}
    </>
  );
}

export default function RetroShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <a href="#screen" className={styles.skip}>
        Skip to content
      </a>

      <div className={styles.sky} aria-hidden="true">
        <div className={`${styles.skyRow} ${styles.stars}`} />
        <div className={`${styles.skyRow} ${styles.far}`} />
        <div className={`${styles.skyRow} ${styles.near}`} />
        <div className={styles.skyLabel}>
          <span className={styles.badge} />
          <span className={`${styles.name} font-serif`}>{MACHINE_NAME}</span>
        </div>
      </div>

      <div className={styles.computer}>
        <div className={styles.front}>
          <div className={styles.recess}>
            <div className={styles.tube}>
              <div className={styles.crt}>
                <ScreenScroller className={styles.scroller}>
                  <div className={styles.page}>
                    <ScreenNav />
                    <main className="mt-8 md:mt-10">{children}</main>
                  </div>
                </ScreenScroller>
                <div className={styles.glass} aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className={styles.band}>
            {Array.from({ length: GROOVE_COUNT }, (_, index) => (
              <div key={index} className={styles.groove} aria-hidden="true" />
            ))}
            <div className={styles.drive}>
              <div className={styles.slot} aria-hidden="true" />
              <ResumeLink className={styles.disk}>
                <span className={styles.diskLabel}>Résumé.pdf ↓</span>
              </ResumeLink>
            </div>
          </div>

          <div className={styles.strip}>
            <span className={styles.badge} aria-hidden="true" />
            <nav aria-label="Contact" className={styles.keys}>
              <ContactKeys />
            </nav>
            <span className={styles.spacer} />
            <p className={`${styles.name} font-serif`}>{MACHINE_NAME}</p>
          </div>

          <div className={styles.base} aria-hidden="true" />
        </div>
        <ContributionNote />
      </div>

      <nav aria-label="Résumé and contact" className={styles.bar}>
        <ResumeLink className={`${styles.key} ${styles.resumeKey}`}>
          Résumé ↓
        </ResumeLink>
        <ContactKeys />
      </nav>
    </div>
  );
}
