
"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function CheckoutContent() {
  const searchParams = useSearchParams();

  const platform = searchParams.get("platform") || "Instagram";
  const service = searchParams.get("service") || "Ndjekës (Followers)";
  const amount = searchParams.get("amount") || "1000";
  const price = searchParams.get("price") || "11.99";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [profileLink, setProfileLink] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !username.trim() ||
      !profileLink.trim()
    ) {
      return;
    }

    setSubmitted(true);
  }

  return (
    <div className="checkout-container">
      <div className="section-heading">
        <Link
          href="/sherbimet"
          className="button-secondary"
          style={{ marginBottom: "18px" }}
        >
          ← Ndrysho paketën
        </Link>

        <h2>
          Përfundo <span>porosinë</span> tënde.
        </h2>

        <p>
          Plotëso të dhënat më poshtë për të vazhduar me porosinë tënde.
        </p>
      </div>

      {submitted ? (
        <div className="success-banner">
          <h2 style={{ marginBottom: "10px" }}>
            ✓ Të dhënat u pranuan!
          </h2>

          <p style={{ marginBottom: "20px" }}>
            Faleminderit, {firstName}! Të dhënat e formularit janë
            plotësuar për porosinë tënde prej{" "}
            <strong>€{price}</strong>.
          </p>

          <p style={{ marginBottom: "20px" }}>
            Ky është vetëm konfirmim demonstrues. Pagesa dhe
            regjistrimi real i porosisë nuk janë aktivizuar ende.
          </p>

          <Link href="/sherbimet" className="button-primary">
            Kthehu te shërbimet <span>→</span>
          </Link>
        </div>
      ) : (
        <div className="checkout-grid">
          <form className="checkout-box" onSubmit={handleSubmit}>
            <h2>Detajet e dërgesës</h2>

            <p className="checkout-description">
              Plotëso informacionin e nevojshëm për përpunimin e porosisë.
            </p>

            <div className="checkout-section-title">
              <span>01</span>
              <div>
                <h3>Të dhënat personale</h3>
                <p>Informacioni yt i kontaktit.</p>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="firstName">Emri *</label>
                <input
                  id="firstName"
                  type="text"
                  required
                  autoComplete="given-name"
                  placeholder="Shkruaj emrin"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Mbiemri *</label>
                <input
                  id="lastName"
                  type="text"
                  required
                  autoComplete="family-name"
                  placeholder="Shkruaj mbiemrin"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Adresa e emailit *</label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="emri@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <small>
                Përdoret për komunikim lidhur me porosinë.
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                Numri i telefonit (opsional)
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+383 4X XXX XXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="checkout-divider" />

            <div className="checkout-section-title">
              <span>02</span>
              <div>
                <h3>Detajet e profilit</h3>
                <p>Ku dëshiron të aplikohet shërbimi?</p>
              </div>
            </div>

            <div className="form-group">
              <label>Platforma e zgjedhur</label>
              <div className="selected-platform">
                {platform}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="username">
                Emri i përdoruesit *
              </label>
              <input
                id="username"
                type="text"
                required
                placeholder="@emri_juaj"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <small>
                Shkruaj emrin e saktë të profilit në {platform}.
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="profileLink">
                Linku i profilit ose postimit *
              </label>
              <input
                id="profileLink"
                type="url"
                required
                placeholder="https://..."
                value={profileLink}
                onChange={(e) => setProfileLink(e.target.value)}
              />
              <small>
                Sigurohu që linku është i saktë dhe i hapshëm.
              </small>
            </div>

            <div className="checkout-divider" />

            <div className="checkout-section-title">
              <span>03</span>
              <div>
                <h3>Informacion shtesë</h3>
                <p>Na trego nëse ke ndonjë kërkesë të veçantë.</p>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes">
                Shënime (opsionale)
              </label>
              <textarea
                id="notes"
                rows={4}
                placeholder="Shkruaj këtu ndonjë informacion shtesë..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <p className="checkout-required-note">
              * Fushat me yll janë të detyrueshme.
            </p>

            <button
              type="submit"
              className="button-primary"
              style={{ width: "100%", marginTop: "10px" }}
            >
              Vazhdo me porosinë – €{price} <span>→</span>
            </button>
          </form>

          <aside className="checkout-box checkout-summary-box">
            <h2>Përmbledhja e porosisë</h2>

            <p className="checkout-description">
              Kontrollo detajet e paketës para se të vazhdosh.
            </p>

            <div className="summary-row">
              <span>Platforma</span>
              <strong>{platform}</strong>
            </div>

            <div className="summary-row">
              <span>Shërbimi</span>
              <strong>{service}</strong>
            </div>

            <div className="summary-row">
              <span>Sasia</span>
              <strong>
                {Number(amount).toLocaleString("en-US")}
              </strong>
            </div>

            <div className="summary-row">
              <span>Koha e fillimit</span>
              <strong>0–15 minuta</strong>
            </div>

            <div className="summary-total">
              <span>Totali</span>
              <strong>€{price}</strong>
            </div>

            <div className="checkout-security">
              <strong>ⓘ Informacion i rëndësishëm</strong>
              <p>
                Nuk kërkohet fjalëkalimi i llogarisë tënde.
                Mos e vendos fjalëkalimin në këtë formular.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/">
            Fame<span>Seller</span><b>.</b>
          </Link>

          <nav className="main-nav">
            <Link href="/">Kryefaqja</Link>
            <Link href="/sherbimet">Shërbimet</Link>
          </nav>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="checkout-container">
            Duke ngarkuar...
          </div>
        }
      >
        <CheckoutContent />
      </Suspense>
    </main>
  );
}
