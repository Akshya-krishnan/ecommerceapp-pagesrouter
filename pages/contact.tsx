import styles from "../styles/contact.module.css";

export default function Contact() {
  return (
    <section className={styles.contactHero}>
      <div className={styles.contactOverlay}>
        <div style={{ padding: "40px" }}>
          <span className={styles.contactLine}></span>

          <h1 className={styles.contactTitle}>Contact Us</h1>

          <p className={styles.contactDesc}>
            Feel free to reach out to us for any queries or support.
          </p>

          <div className={styles.contactDetails}>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📍</span>
              <span>Kerala, India</span>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📞</span>
              <span>+91 98765 43210</span>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>✉️</span>
              <span>support@shop.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
