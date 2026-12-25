"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type PackageItem = {
  amount: number;
  price: number;
  popular?: boolean;
};

type ServiceOption = {
  slug: string;
  label: string;
  packages: PackageItem[];
};

type PlatformOption = {
  slug: string;
  name: string;
  icon: string;
  services: ServiceOption[];
};

const catalog: PlatformOption[] = [
  {
    slug: "instagram",
    name: "Instagram",
    icon: "◎",
    services: [
      {
        slug: "ndjekes",
        label: "Ndjekës (Followers)",
        packages: [
          { amount: 100, price: 1.99 },
          { amount: 500, price: 6.99 },
          { amount: 1000, price: 11.99, popular: true },
          { amount: 5000, price: 44.99 },
        ],
      },
      {
        slug: "pelqime",
        label: "Pëlqime (Likes)",
        packages: [
          { amount: 100, price: 0.99 },
          { amount: 500, price: 3.49 },
          { amount: 1000, price: 5.99, popular: true },
          { amount: 5000, price: 22.99 },
        ],
      },
      {
        slug: "shikime",
        label: "Shikime (Views)",
        packages: [
          { amount: 500, price: 0.99 },
          { amount: 2500, price: 2.99 },
          { amount: 10000, price: 7.99, popular: true },
          { amount: 50000, price: 29.99 },
        ],
      },
      {
        slug: "komente",
        label: "Komente (Comments)",
        packages: [
          { amount: 10, price: 1.99 },
          { amount: 25, price: 3.99 },
          { amount: 50, price: 6.99, popular: true },
          { amount: 100, price: 12.99 },
        ],
      },
    ],
  },
  {
    slug: "tiktok",
    name: "TikTok",
    icon: "♪",
    services: [
      {
        slug: "ndjekes",
        label: "Ndjekës (Followers)",
        packages: [
          { amount: 100, price: 1.99 },
          { amount: 500, price: 7.49 },
          { amount: 1000, price: 12.99, popular: true },
          { amount: 5000, price: 49.99 },
        ],
      },
      {
        slug: "pelqime",
        label: "Pëlqime (Likes)",
        packages: [
          { amount: 100, price: 0.99 },
          { amount: 500, price: 3.49 },
          { amount: 1000, price: 5.99, popular: true },
          { amount: 5000, price: 21.99 },
        ],
      },
      {
        slug: "shikime",
        label: "Shikime (Views)",
        packages: [
          { amount: 1000, price: 0.99 },
          { amount: 5000, price: 2.99 },
          { amount: 25000, price: 8.99, popular: true },
          { amount: 100000, price: 24.99 },
        ],
      },
      {
        slug: "komente",
        label: "Komente (Comments)",
        packages: [
          { amount: 10, price: 1.99 },
          { amount: 25, price: 3.99 },
          { amount: 50, price: 6.99, popular: true },
          { amount: 100, price: 12.99 },
        ],
      },
    ],
  },
  {
    slug: "facebook",
    name: "Facebook",
    icon: "f",
    services: [
      {
        slug: "ndjekes",
        label: "Ndjekës (Followers)",
        packages: [
          { amount: 100, price: 2.49 },
          { amount: 500, price: 8.99 },
          { amount: 1000, price: 14.99, popular: true },
          { amount: 5000, price: 54.99 },
        ],
      },
      {
        slug: "pelqime",
        label: "Pëlqime (Likes)",
        packages: [
          { amount: 100, price: 1.49 },
          { amount: 500, price: 4.99 },
          { amount: 1000, price: 8.99, popular: true },
          { amount: 5000, price: 32.99 },
        ],
      },
      {
        slug: "shikime",
        label: "Shikime (Views)",
        packages: [
          { amount: 500, price: 1.29 },
          { amount: 2500, price: 4.49 },
          { amount: 10000, price: 11.99, popular: true },
          { amount: 50000, price: 39.99 },
        ],
      },
      {
        slug: "komente",
        label: "Komente (Comments)",
        packages: [
          { amount: 10, price: 2.49 },
          { amount: 25, price: 4.99 },
          { amount: 50, price: 8.99, popular: true },
          { amount: 100, price: 15.99 },
        ],
      },
    ],
  },
  {
    slug: "linkedin",
    name: "LinkedIn",
    icon: "in",
    services: [
      {
        slug: "ndjekes",
        label: "Ndjekës (Followers)",
        packages: [
          { amount: 100, price: 3.99 },
          { amount: 500, price: 14.99 },
          { amount: 1000, price: 24.99, popular: true },
          { amount: 2500, price: 54.99 },
        ],
      },
      {
        slug: "pelqime",
        label: "Pëlqime (Likes)",
        packages: [
          { amount: 50, price: 2.49 },
          { amount: 250, price: 8.99 },
          { amount: 500, price: 15.99, popular: true },
          { amount: 1000, price: 27.99 },
        ],
      },
      {
        slug: "komente",
        label: "Komente (Comments)",
        packages: [
          { amount: 10, price: 3.99 },
          { amount: 25, price: 7.99 },
          { amount: 50, price: 13.99, popular: true },
          { amount: 100, price: 24.99 },
        ],
      },
    ],
  },
  {
    slug: "youtube",
    name: "YouTube",
    icon: "▶",
    services: [
      {
        slug: "abonente",
        label: "Abonentë (Subscribers)",
        packages: [
          { amount: 100, price: 3.99 },
          { amount: 500, price: 15.99 },
          { amount: 1000, price: 27.99, popular: true },
          { amount: 5000, price: 119.99 },
        ],
      },
      {
        slug: "shikime",
        label: "Shikime (Views)",
        packages: [
          { amount: 500, price: 1.99 },
          { amount: 2500, price: 6.99 },
          { amount: 10000, price: 19.99, popular: true },
          { amount: 50000, price: 79.99 },
        ],
      },
      {
        slug: "pelqime",
        label: "Pëlqime (Likes)",
        packages: [
          { amount: 100, price: 1.99 },
          { amount: 500, price: 6.99 },
          { amount: 1000, price: 11.99, popular: true },
          { amount: 5000, price: 44.99 },
        ],
      },
      {
        slug: "komente",
        label: "Komente (Comments)",
        packages: [
          { amount: 10, price: 2.99 },
          { amount: 25, price: 5.99 },
          { amount: 50, price: 9.99, popular: true },
          { amount: 100, price: 17.99 },
        ],
      },
    ],
  },
];

function SherbimetContent() {
  const searchParams = useSearchParams();
  const queryPlatform = searchParams.get("platform");
  const validQueryPlatform = catalog.find((p) => p.slug === queryPlatform)?.slug;

  const [manualPlatformSlug, setManualPlatformSlug] = useState<string | null>(
    null
  );
  const [selectedServiceSlug, setSelectedServiceSlug] = useState("ndjekes");

  const activePlatformSlug =
    manualPlatformSlug ?? validQueryPlatform ?? "instagram";

  const currentPlatform =
    catalog.find((p) => p.slug === activePlatformSlug) || catalog[0];

  const currentService =
    currentPlatform.services.find((s) => s.slug === selectedServiceSlug) ||
    currentPlatform.services[0];

  function handlePlatformChange(slug: string) {
    setManualPlatformSlug(slug);
    const plat = catalog.find((p) => p.slug === slug);
    if (plat) {
      const sameService = plat.services.find(
        (s) => s.slug === selectedServiceSlug
      );
      setSelectedServiceSlug(
        sameService ? sameService.slug : plat.services[0].slug
      );
    }
  }

  return (
    <div className="builder-container">
      <div className="section-heading">
        <span className="section-eyebrow">FAMESELLER · DYQANI</span>
        <h2>
          Zgjidh <span>shërbimin</span> dhe paketën.
        </h2>
        <p>
          Përzgjidh platformën, llojin e shërbimit dhe sasinë që dëshiron të
          blesh.
        </p>
      </div>

      <div className="builder-step">
        <div className="builder-step-title">
          <span className="step-pill">1</span> Zgjidh Platformën
        </div>

        <div className="selector-grid">
          {catalog.map((platform) => (
            <button
              key={platform.slug}
              type="button"
              className={`selector-btn ${
                currentPlatform.slug === platform.slug ? "active" : ""
              }`}
              onClick={() => handlePlatformChange(platform.slug)}
            >
              <span className={`platform-icon ${platform.slug}`}>
                {platform.icon}
              </span>
              <span>{platform.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="builder-step">
        <div className="builder-step-title">
          <span className="step-pill">2</span> Zgjidh Llojin e Shërbimit
        </div>

        <div className="service-pills">
          {currentPlatform.services.map((service) => (
            <button
              key={service.slug}
              type="button"
              className={`service-pill-btn ${
                currentService.slug === service.slug ? "active" : ""
              }`}
              onClick={() => setSelectedServiceSlug(service.slug)}
            >
              {service.label}
            </button>
          ))}
        </div>
      </div>

      <div className="builder-step">
        <div className="builder-step-title">
          <span className="step-pill">3</span> Zgjidh Paketën (
          {currentPlatform.name})
        </div>

        <div className="packages-grid">
          {currentService.packages.map((pkg) => {
            const checkoutHref = `/checkout?platform=${encodeURIComponent(
              currentPlatform.name
            )}&service=${encodeURIComponent(
              currentService.label
            )}&amount=${pkg.amount}&price=${pkg.price.toFixed(2)}`;

            return (
              <div
                key={pkg.amount}
                className={`package-card ${pkg.popular ? "popular" : ""}`}
              >
                {pkg.popular && (
                  <span className="popular-badge">MË E KËRKUARA</span>
                )}

                <div>
                  <div className="package-amount">
                    {pkg.amount.toLocaleString("en-US")}
                  </div>
                  <div className="package-label">
                    {currentService.label} për {currentPlatform.name}
                  </div>

                  <div className="package-price">€{pkg.price.toFixed(2)}</div>

                  <ul className="package-features">
                    <li>Fillim i menjëhershëm</li>
                    <li>Nuk kërkohet fjalëkalim</li>
                    <li>Garanci dhe siguri 100%</li>
                  </ul>
                </div>

                <Link href={checkoutHref} className="button-primary">
                  Bli tani <span>→</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function SherbimetPage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/">
            Fame<span>Seller</span><b>.</b>
          </Link>

          <button
            className="mobile-toggle"
            type="button"
            aria-label="Hap ose mbyll menunë"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

          <nav className={`main-nav ${mobileOpen ? "mobile-open" : ""}`}>
            <Link href="/" onClick={() => setMobileOpen(false)}>
              Kryefaqja
            </Link>
            <Link
              href="/sherbimet"
              className="active-link"
              onClick={() => setMobileOpen(false)}
            >
              Shërbimet
            </Link>
            <Link href="/#how-it-works" onClick={() => setMobileOpen(false)}>
              Si funksionon
            </Link>
            <Link href="/#help" onClick={() => setMobileOpen(false)}>
              Ndihmë
            </Link>
          </nav>
        </div>
      </header>

      <Suspense
        fallback={<div className="builder-container">Duke ngarkuar...</div>}
      >
        <SherbimetContent />
      </Suspense>
    </main>
  );
}