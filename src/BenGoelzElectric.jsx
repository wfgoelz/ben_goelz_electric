import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./ben-goelz-electric.css";

export default function BenGoelzElectric() {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service_address: "",
    description: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const canSend = form.name.trim() && form.email.trim() && form.service_address.trim() && form.description.trim() && !isSending;

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!canSend) return;

    setIsSending(true);
    setStatus(null);

    // IMPORTANT: Replace these with your actual EmailJS credentials
    // You can also use environment variables like import.meta.env.VITE_EMAILJS_SERVICE_ID
    const SERVICE_ID = "service_o7a2iyr";
    const TEMPLATE_ID = "template_7co14m6";
    const PUBLIC_KEY = "vyYXW4PMr1hfjEPBa";

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, form, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          setIsSending(false);
          setStatus("success");
          setForm({ name: "", email: "", phone: "", service_address: "", description: "" });
        },
        (error) => {
          console.error("FAILED...", error.text);
          setIsSending(false);
          setStatus("error");
        }
      );
  }

  return (
    <div className="bge-page">
      <header className="bge-header">
        <div className="bge-container">
          <div className="bge-brand">
            <div className="bge-logo" aria-hidden="true">BG</div>
            <div>
              <div className="bge-title">Ben Goelz Electric</div>
              <div className="bge-subtitle">Residential & Commercial • in the greater Boston area</div>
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
              <h1>Reliable electrical work for homes and businesses in the greater Boston area.</h1>
              <p>
                From upgrades and troubleshooting to commercial installs, we focus on clean workmanship,
                clear communication, and safe, code-compliant solutions.
              </p>

              <div className="bge-cta-row">
                <a className="bge-btn bge-btn-primary" href="#contact">
                  Request a call back
                </a>
                <a className="bge-btn bge-btn-secondary" href="mailto:wfgoelz@jamixtech.com">
                  Email us
                </a>
                <a className="bge-btn bge-btn-ghost" href="tel:+1XXXXXXXXXX">
                  Call
                </a>
              </div>

              <ul className="bge-bullets" aria-label="Highlights">
                <li>Residential: panels, lighting, EV chargers, remodels, service calls</li>
                <li>Commercial: troubleshooting, upgrades</li>
                <li>Scheduling in the greater Boston area with responsive follow-up</li>
              </ul>
            </div>

            <div className="bge-hero-card" role="region" aria-label="Quick contact">
              <div className="bge-hero-card-title">Quick Contact</div>
              <div className="bge-hero-card-body">
                <div className="bge-kv">
                  <div className="bge-kv-label">Email</div>
                  <a className="bge-kv-value" href="mailto:wfgoelz@jamixtech.com">
                    wfgoelz@jamixtech.com
                  </a>
                </div>
                <div className="bge-kv">
                  <div className="bge-kv-label">Location</div>
                  <div className="bge-kv-value">Boston MA</div>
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
                  <li>Electric Vehicle Chargers</li>
                  <li>Lighting & ceiling fans</li>
                  <li>Outlet/switch upgrades</li>
                  <li>Panel upgrades and new circuits</li>
                  <li>Upgrade old HVAC thermostats with remote control</li>
                  <li>Troubleshooting & repairs</li>
                </ul>
              </article>

              <article className="bge-card">
                <h3>Commercial</h3>
                <ul>
                  <li>Lighting retrofits</li>
                  <li>Dedicated circuits & equipment</li>
                  <li>Upgrade old HVAC thermostats with remote control</li>
                  <li>Diagnostics & service work</li>
                </ul>
              </article>

              <article className="bge-card">
                <h3>Approach</h3>
                <ul>
                  <li>Licensed and Insured</li>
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

            <form className="bge-form" ref={formRef} onSubmit={onSubmit}>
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

                <div className="bge-field">
                  <label htmlFor="service_address">Service Address *</label>
                  <input
                    id="service_address"
                    name="service_address"
                    type="text"
                    value={form.service_address}
                    onChange={onChange}
                    required
                    placeholder="Street, City, Zip Code"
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
                  {isSending ? "Sending..." : "Send Inquiry"}
                </button>
              </div>

              {status === "success" && (
                <p className="bge-status-message success">
                  Thank you! Your inquiry has been sent. We'll be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="bge-status-message error">
                  Oops! Something went wrong. Please try again or email us directly at{" "}
                  <a href="mailto:wfgoelz@jamixtech.com">wfgoelz@jamixtech.com</a>.
                </p>
              )}

              <p className="bge-disclaimer">
                This form sends an inquiry using EmailJS. Your information is only used to respond to your request.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="bge-footer">
        <div className="bge-container">
          <div>© {new Date().getFullYear()} Ben Goelz Electric • Quincy MA</div>
          <div className="bge-footer-links">
            <a href="mailto:wfgoelz@jamixtech.com">wfgoelz@jamixtech.com</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
