
"use client";

import { useState } from "react";
import Link from "next/link";

const platforms = [
  {
    slug: "instagram",
    name: "Instagram",
    icon: "◎",
    description: "Ndjekës, pëlqime, shikime dhe komente për Instagram.",
    services: [
      ["Ndjekës", "ndjekes"],
      ["Pëlqime", "pelqime"],
      ["Shikime", "shikime"],
      ["Komente", "komente"],
    ],
  },
  {
    slug: "tiktok",
    name: "TikTok",
    icon: "♪",
    description: "Ndjekës, pëlqime, shikime dhe shpërndarje për TikTok.",
    services: [
      ["Ndjekës", "ndjekes"],
      ["Pëlqime", "pelqime"],
      ["Shikime", "shikime"],
      ["Komente", "komente"],
    ],
  },
  {
    slug: "youtube",
    name: "YouTube",
    icon: "▶",
    description: "Abonentë, shikime, pëlqime dhe komente për YouTube.",
    services: [
      ["Abonentë", "abonente"],
      ["Shikime", "shikime"],
      ["Pëlqime", "pelqime"],
      ["Komente", "komente"],
    ],
  },
  {
    slug: "facebook",
    name: "Facebook",
    icon: "f",
    description: "Ndjekës, pëlqime, shikime dhe komente për Facebook.",
    services: [
      ["Ndjekës", "ndjekes"],
      ["Pëlqime", "pelqime"],
      ["Shikime", "shikime"],
      ["Komente", "komente"],
    ],
  },
  {
    slug: "linkedin",
    name: "LinkedIn",
    icon: "in",
    description: "Ndjekës, lidhje dhe pëlqime për LinkedIn.",
    services: [
      ["Ndjekës", "ndjekes"],
      ["Pëlqime", "pelqime"],
      ["Komente", "komente"],
    ],
  },
];

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <main id="home">
      {/* HEADER */}
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" onClick={closeMenu}>
            Fame<span>Seller</span><b>.</b>
          </Link>

          <button
            className="mobile-toggle"
            type="button"
            aria-label="Hap ose mbyll menunë"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

          <nav className={`main-nav ${mobileOpen ? "mobile-open" : ""}`}>
            <Link
              href="/"
              className="active-link"
              onClick={closeMenu}
            >
              Kryefaqja
            </Link>

            <div className="nav-dropdown">
              <Link href="/sherbimet" className="services-nav-link">
                Shërbimet <span className="dropdown-arrow">⌄</span>
              </Link>

              <div className="dropdown-menu">
                {platforms.map((platform) => (
                  <div
                    className="platform-menu-item"
                    key={platform.slug}
                  >
                    <Link
                      href={`/sherbimet?platform=${platform.slug}`}
                      onClick={closeMenu}
                      className="platform-menu-link"
                    >
                      <span>{platform.icon}</span>
                      {platform.name}
                      <span className="submenu-arrow">›</span>
                    </Link>

                    <div className="service-submenu">
                      {platform.services.map(([name, slug]) => (
                        <Link
                          key={slug}
                          href={`/sherbimet?platform=${platform.slug}&service=${slug}`}
                          onClick={closeMenu}
                        >
                          {name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a href="#how-it-works" onClick={closeMenu}>
              Si funksionon
            </a>

            <a href="#help" onClick={closeMenu}>
              Ndihmë
            </a>

            <Link
              className="nav-cta"
              href="/sherbimet"
              onClick={closeMenu}
            >
              Eksploro shërbimet <span>→</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            MIRË SE VINI NË FAMESELLER
          </div>

          <h1>
            Prania jote online,
            <br />
            <span>një hap përpara.</span>
          </h1>

          <p className="hero-description">
            Zgjidh platformën tënde të preferuar, përzgjidh paketën e dëshiruar
            me çmime të arsyeshme në Euro dhe rrit profilin tënd online.
          </p>

          <div className="hero-buttons">
            <Link className="button-primary" href="/sherbimet">
              Shiko shërbimet <span>→</span>
            </Link>
            <a className="button-secondary" href="#how-it-works">
              Mëso më shumë
            </a>
          </div>

          <div className="hero-highlights">
            <div>
              <strong>05</strong>
              <span>Platforma</span>
            </div>
            <div>
              <strong>20+</strong>
              <span>Paketa</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Online</span>
            </div>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-glow" />

          <div className="preview-card">
            <div className="preview-top">
              <span className="brand preview-brand">
                Fame<span>Seller</span><b>.</b>
              </span>
              <span className="preview-status">
                <i /> Online
              </span>
            </div>

            <div className="preview-title">
              <span>PLATFORMA JOTE</span>
              <h2>Zgjidh rrjetin social</h2>
            </div>

            <div className="preview-platforms">
              {platforms.map((platform) => (
                <Link
                  className="preview-platform"
                  href={`/sherbimet?platform=${platform.slug}`}
                  key={platform.slug}
                >
                  <span className={`platform-icon ${platform.slug}`}>
                    {platform.icon}
                  </span>
                  <span className="preview-platform-name">
                    {platform.name}
                  </span>
                  <span className="preview-arrow">↗</span>
                </Link>
              ))}
            </div>

            <div className="preview-footer">
              <span>✦</span> Kliko një platformë për të parë paketat
            </div>
          </div>
        </div>
      </section>

      {/* BENEFIT STRIP */}
      <section className="benefit-strip">
        <span>✦ Zgjidh platformën</span>
        <span>✦ Zgjidh sasinë & paketën</span>
        <span>✦ Porosit në pak sekonda</span>
      </section>

      {/* PLATFORMS SECTION */}
      <section className="services-section section-padding" id="services">
        <div className="section-heading">
          <span className="section-eyebrow">PLATFORMA</span>
          <h2>
            Zgjidh <span>platformën</span> tënde.
          </h2>
          <p>
            Kliko mbi platformën që dëshiron për të zgjedhur shërbimin dhe
            paketën me çmim në Euro.
          </p>
        </div>

        <div className="platform-grid">
          {platforms.map((platform) => (
            <article className="platform-card" key={platform.slug}>
              <div className={`platform-icon large ${platform.slug}`}>
                {platform.icon}
              </div>

              <h3>{platform.name}</h3>
              <p>{platform.description}</p>

              <Link
                href={`/sherbimet?platform=${platform.slug}`}
                className="platform-card-button"
              >
                Zgjidh paketat <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section section-padding" id="how-it-works">
        <div className="section-heading">
          <span className="section-eyebrow">SI FUNKSIONON</span>
          <h2>Tre hapa të thjeshtë.</h2>
          <p>
            Nga zgjedhja e platformës deri te përfundimi i porosisë në pak
            minuta.
          </p>
        </div>

        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01</span>
            <h3>Zgjidh platformën</h3>
            <p>
              Zgjidh Instagram, TikTok, YouTube, Facebook ose LinkedIn.
            </p>
          </article>

          <article className="step-card">
            <span className="step-number">02</span>
            <h3>Zgjidh sasinë</h3>
            <p>
              Zgjidh ndjekës, pëlqime, shikime ose komente dhe paketën që të
              përshtatet.
            </p>
          </article>

          <article className="step-card">
            <span className="step-number">03</span>
            <h3>Përfundo porosinë</h3>
            <p>
              Kliko &ldquo;Bli tani&rdquo; dhe vendos linkun e profilit ose
              postimit në checkout.
            </p>
          </article>
        </div>
      </section>

      {/* HELP / CTA BANNER */}
      <section className="help-section section-padding" id="help">
        <div className="help-content">
          <span className="section-eyebrow">GATI PËR TË FILLUAR?</span>
          <h2>Zgjidh paketën tënde tani</h2>
          <p>
            Shiko të gjitha çmimet dhe paketat tona për Instagram, TikTok,
            YouTube, Facebook dhe LinkedIn.
          </p>
          <Link className="button-primary" href="/sherbimet">
            Shko te Shërbimet <span>→</span>
          </Link>
        </div>
        <div className="help-decoration">✦</div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div className="footer-about">
            <Link className="brand footer-brand" href="/">
              Fame<span>Seller</span><b>.</b>
            </Link>
            <p>
              Platforma jote për rritjen e pranisë në rrjetet sociale me çmime
              transparente.
            </p>
          </div>

          <div className="footer-column">
            <h4>Navigimi</h4>
            <Link href="/">Kryefaqja</Link>
            <Link href="/sherbimet">Shërbimet</Link>
            <a href="#how-it-works">Si funksionon</a>
            <a href="#help">Ndihmë</a>
          </div>

          <div className="footer-column">
            <h4>Platformat</h4>
            {platforms.map((platform) => (
              <Link
                href={`/sherbimet?platform=${platform.slug}`}
                key={platform.slug}
              >
                {platform.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 FameSeller. Të gjitha të drejtat e
rezervuara.
          </span>
          <a href="#home">Kthehu lart ↑</a>
        </div>
      </footer>
    </main>
  );
}
