import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import { img } from "@/lib/assets";

export default function Events() {
  usePageTitle("Workshops & Events | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <svg className="np-hide-sm np-hero-deco" aria-hidden="true" viewBox="0 0 640 150" style={{ position: "absolute", right: "0", bottom: "70px", width: "640px", height: "auto", display: "block", overflow: "visible" }}>
          <defs>
            <linearGradient id="dg-events" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#F8F5EF" />
              <stop offset="1" stopColor="#E9C985" />
            </linearGradient>
          </defs>
          <path d="M-10 104 C60 104 90 82 150 82 S260 100 320 100 S440 70 500 70 S600 92 660 88" fill="none" stroke="url(#dg-events)" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="150" cy="82" rx="20" ry="14" fill="#F8F5EF" transform="rotate(-6 150 82)" />
          <ellipse cx="320" cy="100" rx="22" ry="15" fill="#E9C985" transform="rotate(5 320 100)" />
          <ellipse cx="500" cy="70" rx="20" ry="14" fill="#235B60" transform="rotate(-4 500 70)" />
        </svg>
        <Header current="events" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">Learn and connect</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "13em" }}>Workshops & events</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Supportive, interactive workshops on grief and life transitions, online and in communities across the South Shore.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", paddingTop: "8px" }}>
            <a href="#newsletter-cta" className="np-btn">Get event updates</a>
            <Link to="/groups" className="np-link">Host a workshop</Link>
          </div>
        </div>
      </section>
      <main>
        <section aria-labelledby="upcoming-title" style={{ background: "#E7DED2" }}>
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            <h2 id="upcoming-title" className="np-h2">Upcoming</h2>
            <div className="np-ghost" style={{ padding: "56px", display: "flex", flexWrap: "wrap", gap: "24px 64px", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <h3 className="np-h3">New workshops are on the way</h3>
                <p className="np-body np-muted" style={{ maxWidth: "32em" }}>
                  There's nothing scheduled right now. Join the mailing list and you'll hear about new dates first.
                </p>
              </div>
              <a id="newsletter-cta" href="#newsletter" className="np-btn np-btn-ink">Join the mailing list</a>
            </div>
            <h2 className="np-h3" style={{ paddingTop: "48px" }}>Past events</h2>
            <article className="np-card" style={{ padding: "40px", display: "flex", flexWrap: "wrap", gap: "32px 56px", alignItems: "flex-start" }}>
              <div style={{ flex: "0 0 120px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2px" }}>
                <span className="np-label">Sat</span>
                {" "}
                <span style={{ fontFamily: "'Cormorant Garamond', Garamond, Georgia, serif", fontWeight: "500", fontSize: "64px", lineHeight: "1" }}>28</span>
                {" "}
                <span className="np-label">Nov 2026</span>
              </div>
              <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 className="np-h3">Getting Through the Holidays with Grief</h3>
                <p className="np-sm np-muted">
                  Practical support for navigating grief through the holidays: holiday grief triggers, setting boundaries, deciding which traditions to keep, change or let go of, and creating your own Holiday Grief Plan.
                </p>
                <ul className="np-chips" aria-label="Event details">
                  <li>Virtual workshop</li>
                  <li>10 AM ET</li>
                  <li>$25</li>
                </ul>
              </div>
              <span className="np-xs np-muted" style={{ fontWeight: "700", padding: "6px 14px", border: "1px solid #DDD3C5", borderRadius: "999px" }}>Past event</span>
            </article>
          </div>
        </section>
      </main>
      <section className="np-dark" aria-labelledby="cta-title">
        <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <img src={img("submark-mist.png")} alt="" style={{ width: "92px", height: "auto", display: "block" }} />
          <h2 id="cta-title" className="np-h2" style={{ maxWidth: "14em" }}>Bring a workshop to your organization</h2>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Grief education, bereavement support and staff trainings for senior communities, hospice organizations, recovery programs and workplaces.
          </p>
          <Link to="/groups" className="np-btn" style={{ marginTop: "8px" }}>Explore group support</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
