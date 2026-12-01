import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

export function Navbar() {
  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Link href="/" aria-label="DataIntelligency Home">
          <BrandMark />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <Link href="/#captures" className="nav-link">
            Search walkthrough
          </Link>
          <Link href="/#anatomy" className="nav-link">
            Why it matters
          </Link>
          <Link href="/#deliverable" className="nav-link">
            Account dossier
          </Link>
          <Link href="/#faq" className="nav-link">
            FAQ
          </Link>
        </nav>

        <Link href="/#request-dossier" className="nav-portal-btn">
          <span>Request a dossier</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </header>
  );
}
