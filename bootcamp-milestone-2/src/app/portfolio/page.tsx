import styles from "./portfolio.module.css";
import Link from "next/link";

export default function PortfolioPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.portfolio}>Portfolio</h1>

      <div className={styles.project}>
        <p>This website!</p>
        <div className={styles.projectDetails}>
          <p>This is a basic personal website template</p>
          <Link href={`/`} className={styles.homeLink}>
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}
