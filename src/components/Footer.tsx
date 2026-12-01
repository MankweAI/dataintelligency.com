import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">
              <BrandMark />
            </div>
            <p className="footer-sub">
              Part-number search evidence for ecommerce agencies serving
              truck-parts distributors. Email us at{" "}
              <a
                href="mailto:briefings@dataintelligency.com"
                style={{ color: "#fbbf24" }}
              >
                briefings@dataintelligency.com
              </a>
              .
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer">
            <Link href="/#captures">Search walkthrough</Link>
            <Link href="/#anatomy">Why it matters</Link>
            <Link href="/#deliverable">Account dossier</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Engagement Terms</Link>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {year} DataIntelligency</span>
        </div>
      </div>
    </footer>
  );
}
