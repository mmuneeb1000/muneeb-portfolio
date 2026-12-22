import { useState } from "react";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav shell" aria-label="Main navigation">
        <div className="nav-brand">
          <a className="wordmark" href="#top" aria-label="Muneeb, back to top">
            MUNEEB<span>.</span>
          </a>

          <span className="brand-divider">/</span>

          <span className="secondary-brand">WEBDEVSTORE</span>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a
            className="nav-availability"
            href="mailto:webdevstorepk@gmail.com"
            onClick={() => setMenuOpen(false)}
          >
            <span /> Available for work
          </a>
        </div>
      </nav>
    </header>
  );
}
