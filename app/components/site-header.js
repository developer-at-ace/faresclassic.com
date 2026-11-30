import styles from "./site-chrome.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <a className={styles.brand} href="/" aria-label="FareClassic home">
          <img
            className={styles.brandLogo}
            src="/logo.png"
            alt="FareClassic"
            width="2000"
            height="640"
          />
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/about">About</a>
          <a href="/assistance">Assistance</a>
          <a href="/contact">Contact</a>
          <a href="/faq">FAQ</a>
        </nav>
        <a className={styles.headerCall} href="tel:+18333326557" aria-label="Call FareClassic at +1-833-332-6557">
          <span>Call us</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.8a2 2 0 0 1-.45 2.11L8.07 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.32 1.84.55 2.8.68A2 2 0 0 1 22 16.92Z" />
          </svg>
          <b>+1-833-332-6557</b>
        </a>
      </div>
    </header>
  );
}
