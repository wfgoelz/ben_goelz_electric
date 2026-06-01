import React, { useMemo, useState } from "react";
import "./ben-goelz-electric.css";

function buildMailto({ to, subject, body }) {
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${to}?${params.toString()}`;
}

export default function BenGoelzElectric() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
  });

  const canSend = form.name.trim() && form.email.trim() && form.description.trim();

  const mailtoHref = useMemo(() => {
    const subject = "Electrical Project Inquiry — Ben Goelz Electric";
    const body =
      [
        "Hello Ben,",
        "",
        "I’d like to inquire about an electrical project.",
        "",
        `Name: ${form.name || "[not provided]"}`,
        `Email: ${form.email || "[not provided]"}`,
        `Phone: ${form.phone || "[not provided]"}`,
        "",
        "Project description:",
        form.description || "[not provided]",
        "",
        "Thank you,",
        form.name || "[Your name]",
      ].join("\n");

    return buildMailto({
      to: "ben@bengoelzelectric.com",
      subject,
      body,
    });
  }, [form]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!canSend) return;
    window.location.href = mailtoHref;
  }

  return (
    <div className="bge-page">
      <header className="bge-header">
        <div className="bge-container">
          <div className="bge-brand">
            <div className="bge-logo" aria-hidden="true">BG</div>
            <div>
              <div className="bge-title">Ben Goelz Electric</div>
              <div className="bge-subtitle">Residential & Commercial • Boston, MA</div>
            </div>
          </div>

          <nav className="bge-nav" aria-label="Primary">
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="bge-hero">
          <div className="bge-container bge-hero-grid">
            <div className="bge-hero-copy">
              <h1>Reliable electrical work for homes and businesses in Boston.</h1>
              <p>
                From upgrades and troubleshooting to commercial installs, we focus on clean workmanship,
                clear communication, and safe, code-compliant solutions.
              </p>

              <div className="bge-cta-row">
                <a className="bge-btn bge-btn-primary" href="#contact">
                  Request an estimate
                </a>
                <a className="bge-btn bge-btn-secondary" href="mailto:ben@bengoelzelectric.com">
                  Email us
                </a>
                <a className="bge-btn bge-btn-ghost" href="tel:+1XXXXXXXXXX">
                  Call
                </a>
              </div>

              <ul className="bge-bullets" aria-label="Highlights">
                <li>Residential: panels, lighting, remodels, service calls</li>
                <li>Commercial: tenant fit-outs, troubleshooting, upgrades</li>
                <li>Boston-area scheduling with responsive follow-up</li>
              </ul>
            </div>

            <div className="bge-hero-card" role="region" aria-label="Quick contact">
              <div className="bge-hero-card-title">Quick Contact</div>
              <div className="bge-hero-card-body">
                <div className="bge-kv">
                  <div className="bge-kv-label">Email</div>
                  <a className="bge-kv-value" href="mailto:ben@bengoelzelectric.com">
                    ben@bengoelzelectric.com
                  </a>
                </div>
                <div className="bge-kv">
                  <div className="bge-kv-label">Location</div>
                  <div className="bge-kv-value">Boston, MA</div>
                </div>
                <p className="bge-note">
                  Use the form below to include a project description and open an email draft.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bge-section">
          <div className="bge-container">
            <h2>Services</h2>
            <div className="bge-cards">
              <article className="bge-card">
                <h3>Residential</h3>
                <ul>
                  <li>Lighting & ceiling fans</li>
                  <li>Outlet/switch upgrades</li>
                  <li>Panel upgrades & circuits</li>
                  <li>Troubleshooting & repairs</li>
                </ul>
              </article>

              <article className="bge-card">
                <h3>Commercial</h3>
                <ul>
                  <li>Tenant build-outs</li>
                  <li>Lighting retrofits</li>
                  <li>Dedicated circuits & equipment</li>
                  <li>Diagnostics & service work</li>
                </ul>
              </article>

              <article className="bge-card">
                <h3>Approach</h3>
                <ul>
                  <li>Safety-first, code-compliant work</li>
                  <li>Clear scopes and expectations</li>
                  <li>Respect for your home/business</li>
                  <li>Clean finish and labeling</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="bge-section bge-section-contact">
          <div className="bge-container">
            <h2>Contact</h2>
            <p className="bge-lead">
              Tell us what you’re working on. We’ll review and follow up as soon as possible.
            </p>

            <form className="bge-form" onSubmit={onSubmit}>
              <div className="bge-grid">
                <div className="bge-field">
                  <label htmlFor="name">Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={onChange}
                    required
                  />
                </div>

                <div className="bge-field">
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={onChange}
                    required
                  />
                </div>

                <div className="bge-field">
                  <label htmlFor="phone">Phone (optional)</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="(###) ###-####"
                  />
                </div>

                <div className="bge-field bge-field-wide">
                  <label htmlFor="description">Project description *</label>
                  <textarea
                    id="description"
                    name="description"
                    rows={6}
                    value={form.description}
                    onChange={onChange}
                    required
                    placeholder="Example: Replace panel, add kitchen recessed lights, troubleshoot flickering…"
                  />
                </div>
              </div>

              <div className="bge-form-actions">
                <button className="bge-btn bge-btn-primary" type="submit" disabled={!canSend}>
                  Create email inquiry
                </button>
                <a className="bge-btn bge-btn-secondary" href={mailtoHref} aria-disabled={!canSend}>
                  Open email draft
                </a>
              </div>

              <p className="bge-disclaimer">
                This form opens your default email app with the details filled in (no info is stored on this website).
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="bge-footer">
        <div className="bge-container">
          <div>© {new Date().getFullYear()} Ben Goelz Electric • Boston, MA</div>
          <div className="bge-footer-links">
            <a href="mailto:ben@bengoelzelectric.com">ben@bengoelzelectric.com</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
