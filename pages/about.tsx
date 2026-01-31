import Link from "next/link";
import styles from "../styles/about.module.css";
import { FaTools, FaPaintRoller, FaBuilding } from "react-icons/fa";

export default function AboutUs() {
  return (
    <section className={styles.aboutHero}>
      <div className={styles.aboutOverlay}>
        <div style={{ padding: "40px" }}>
          <div className={styles.aboutLeft}>
            <span className={styles.aboutLine}></span>

            <h1 className={styles.aboutTitle}>About Us</h1>

            <p className={styles.aboutDesc}>
              We are a modern e-commerce platform delivering quality products
              with the best customer experience.
            </p>

            <Link href="/products">
              <button className={styles.aboutBtn}>
                Explore Products
              </button>
            </Link>
          </div>

          <div style={{ marginTop: "50px" }}>
            <h3 className={styles.whatTitle}>What We Do</h3>

            <div className={styles.whatBox}>
              <FaTools className={styles.whatIcon} />
              <div>
                <h6>Quality Products</h6>
                <p>We deliver only trusted and tested products.</p>
              </div>
            </div>

            <div className={styles.whatBox}>
              <FaPaintRoller className={styles.whatIcon} />
              <div>
                <h6>Modern Design</h6>
                <p>User-friendly and clean shopping experience.</p>
              </div>
            </div>

            <div className={styles.whatBox}>
              <FaBuilding className={styles.whatIcon} />
              <div>
                <h6>Trusted Brand</h6>
                <p>Thousands of happy customers across India.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
