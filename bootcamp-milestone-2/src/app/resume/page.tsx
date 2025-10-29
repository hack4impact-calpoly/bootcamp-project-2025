import styles from "./resume.module.css";

export default function ResumePage() {
  return (
    <main className={styles.resumePage}>
      <h1 className={styles.resumeTitle}>Resume Overview</h1>

      <div className={styles.resume}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          <div className={styles.entry}>
            <h3 className={styles.entryTitle}>
              California Polytechnic State University, San Luis Obispo
            </h3>
            <p className={styles.entryInfo}>
              B.S. Software Engineering — Expected Graduation: 2026
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          <div className={styles.entry}>
            <h3 className={styles.entryTitle}>Volunteer Web Dev</h3>
            <p className={styles.entryInfo}>
              Transitioned museum's website from Gatsby to Next.js
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <ul className={styles.skillList}>
            <li>JavaScript / TypeScript</li>
            <li>React / Next.js</li>
            <li>Node.js / Express</li>
            <li>Git / GitHub</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Projects</h2>
          <div className={styles.entry}>
            <h3 className={styles.entryTitle}>Personal Website</h3>
            <p className={styles.entryInfo}>
              A personal portfolio built with Next.js
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Coursework</h2>
          <ul className={styles.courseList}>
            <li>Data Structures and Algorithms</li>
            <li>Software Engineering I & II</li>
            <li>Databases</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
