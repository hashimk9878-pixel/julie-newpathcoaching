import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";

export default function Contact() {
  usePageTitle("Contact | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <svg className="np-hide-sm np-hero-deco" aria-hidden="true" viewBox="0 0 640 320" style={{ position: "absolute", right: "0", bottom: "40px", width: "640px", height: "auto", display: "block", overflow: "visible" }}>
          <defs>
            <linearGradient id="dg-contact" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#F8F5EF" />
              <stop offset="1" stopColor="#E9C985" />
            </linearGradient>
          </defs>
          <path d="M660 22 C580 22 540 90 470 110 C400 130 372 166 320 170" fill="none" stroke="#F8F5EF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M660 300 C580 300 540 242 470 226 C400 210 372 174 320 170" fill="none" stroke="#E9C985" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M320 170 C250 170 210 208 130 212 S30 192 -20 198" fill="none" stroke="url(#dg-contact)" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="470" cy="110" rx="20" ry="14" fill="#F8F5EF" transform="rotate(-10 470 110)" />
          <ellipse cx="470" cy="226" rx="20" ry="14" fill="#235B60" transform="rotate(10 470 226)" />
          <ellipse cx="320" cy="170" rx="24" ry="16" fill="#E9C985" transform="rotate(0 320 170)" />
        </svg>
        <Header current="contact" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">Contact</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "13em" }}>Get in touch</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Have a question about coaching, groups or workshops? Send a message and Julie will get back to you.
          </p>
        </div>
      </section>
      <main>
        <section aria-labelledby="form-title" style={{ background: "#E7DED2" }}>
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "56px 96px", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "32px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h2 className="np-label">Email</h2>
                <a href="mailto:julie@anewpathcoaching.com" className="np-h4" style={{ textDecoration: "none" }}>julie@anewpathcoaching.com</a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h2 className="np-label">Location</h2>
                <p className="np-h4">Hanover, Massachusetts</p>
                <p className="np-sm np-muted">Sessions in person on the South Shore, or online.</p>
              </div>
              <div className="np-line" style={{ paddingTop: "32px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
                <p className="np-lead">Prefer to talk?</p>
                <Link to="/book" className="np-btn np-btn-ink">Book a free discovery call</Link>
              </div>
            </div>
            <form aria-labelledby="form-title" className="np-card" style={{ flex: "1.6 1 560px", padding: "48px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <h2 id="form-title" className="np-h3">Send a message</h2>
              <div className="np-grid" style={{ "--min": "220px", "--gap": "20px" } as CSSProperties}>
                <label className="np-field">
                  First name (required)
                  <input className="np-input" type="text" autoComplete="given-name" required />
                </label>
                {" "}
                <label className="np-field">
                  Last name (required)
                  <input className="np-input" type="text" autoComplete="family-name" required />
                </label>
                {" "}
                <label className="np-field">
                  Email (required)
                  <input className="np-input" type="email" autoComplete="email" required />
                </label>
                {" "}
                <label className="np-field">
                  Phone
                  <input className="np-input" type="tel" autoComplete="tel" />
                </label>
              </div>
              <fieldset style={{ border: "0", padding: "0", margin: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                <legend className="np-field" style={{ padding: "0 0 12px" }}>I’m looking for help with</legend>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Grief coaching
                  </label>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Grief: loss of a loved one
                  </label>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Grief: job loss
                  </label>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Grief: pet loss
                  </label>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Life transitions coaching
                  </label>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Transition: newly divorced
                  </label>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Transition: empty nester
                  </label>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Workshops & events
                  </label>
                  <label className="np-check">
                    <input type="checkbox" name="help" />
                    Other
                  </label>
                </div>
              </fieldset>
              <label className="np-field">
                Tell me about what services you’re interested in (required)
                <textarea className="np-input" required />
              </label>
              {" "}
              <button type="button" className="np-btn np-btn-ink" style={{ alignSelf: "flex-start" }}>Send message</button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
