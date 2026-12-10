import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import { img } from "@/lib/assets";

export default function Resources() {
  usePageTitle("Resources for Healing | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <svg className="np-hide-sm np-hero-deco" aria-hidden="true" viewBox="0 0 200 374" style={{ position: "absolute", right: "160px", top: "99px", width: "200px", height: "calc(100% - 99px)", display: "block", overflow: "visible" }}>
          <defs>
            <linearGradient id="dg-res" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F8F5EF" />
              <stop offset="1" stopColor="#E9C985" />
            </linearGradient>
          </defs>
          <path d="M112 -12 C112 30 50 50 54 96 C58 142 150 150 148 206 C146 262 52 268 58 322 C62 358 108 370 110 400" fill="none" stroke="url(#dg-res)" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="54" cy="96" rx="20" ry="14" fill="#F8F5EF" transform="rotate(10 54 96)" />
          <ellipse cx="148" cy="206" rx="22" ry="15" fill="#E9C985" transform="rotate(-12 148 206)" />
          <ellipse cx="58" cy="322" rx="20" ry="14" fill="#235B60" transform="rotate(8 58 322)" />
        </svg>
        <Header current="resources" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">Support beyond sessions</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "13em" }}>Grief support resources</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Support organizations, communities and books to help you through grief, wherever you are on your path.
          </p>
        </div>
      </section>
      <main>
        <section aria-labelledby="orgs-title" style={{ background: "#E7DED2" }}>
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <h2 id="orgs-title" className="np-h2">Support organizations</h2>
            <div className="np-grid" style={{ "--min": "340px", "--gap": "24px" } as CSSProperties}>
              <article className="np-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 className="np-h4">Hope Floats Healing & Wellness Center</h3>
                <div className="np-sm np-muted" style={{ display: "flex", flexDirection: "column" }}>
                  <span>4 Elm Street</span>
                  <span>Kingston, MA</span>
                </div>
                <div className="np-sm" style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "auto", paddingTop: "6px" }}>
                  <a href="tel:7815854221">781-585-4221</a>
                  <a href="#resources">hopefloatswellness.org</a>
                </div>
              </article>
              <article className="np-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 className="np-h4">James P. Harrington Community (JPH) Organization</h3>
                <div className="np-sm np-muted" style={{ display: "flex", flexDirection: "column" }}>
                  <span>76 Ferry Hill Rd</span>
                  <span>Marshfield, MA 02050</span>
                </div>
                <div className="np-sm" style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "auto", paddingTop: "6px" }}>
                  <a href="tel:7818348371">781-834-8371</a>
                  <a href="#resources">jphcommunity.org</a>
                </div>
              </article>
              <article className="np-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 className="np-h4">Care Dimensions</h3>
                <div className="np-sm np-muted" style={{ display: "flex", flexDirection: "column" }} />
                <div className="np-sm" style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "auto", paddingTop: "6px" }}>
                  <a href="tel:8557745100">855-774-5100</a>
                  <a href="#resources">caredimensions.org</a>
                </div>
              </article>
              <article className="np-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 className="np-h4">NVNA and Hospice</h3>
                <div className="np-sm np-muted" style={{ display: "flex", flexDirection: "column" }}>
                  <span>120 Longwater Dr</span>
                  <span>Norwell, MA 02061</span>
                </div>
                <div className="np-sm" style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "auto", paddingTop: "6px" }}>
                  <a href="tel:7816592342">781-659-2342</a>
                  <a href="#resources">nvna.org</a>
                </div>
              </article>
              <article className="np-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 className="np-h4">GriefShare</h3>
                <p className="np-sm np-muted">A safe, welcoming support group where people understand the difficult emotions of grief. Held in person and online.</p>
                <div className="np-sm np-muted" style={{ display: "flex", flexDirection: "column" }}>
                  <span>Saturdays, 9 to 11 AM: South Shore Baptist Church, 587 Main St, Hingham</span>
                  <span>Sundays, 4 to 6 PM: St. Paul’s Church of the Nazarene, 136 Summer St, Duxbury</span>
                </div>
                <div className="np-sm" style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "auto", paddingTop: "6px" }}>
                  <a href="#resources">griefshare.org</a>
                </div>
              </article>
              <article className="np-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 className="np-h4">Tender Hearts Grief Support Community</h3>
                <p className="np-sm np-muted">One-month free trial, then $34 a month.</p>
                <div className="np-sm np-muted" style={{ display: "flex", flexDirection: "column" }}>
                  <span>24/7 access to the community</span>
                  <span>Weekly Heart to Heart group sessions with David Kessler</span>
                  <span>Video modules at your own pace</span>
                </div>
                <div className="np-sm" style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "auto", paddingTop: "6px" }}>
                  <a href="#resources">grief.com</a>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="np-ocean" aria-labelledby="books-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="books-title" className="np-h2" style={{ flex: "1 1 380px" }}>Recommended books</h2>
              <p className="np-body np-muted" style={{ flex: "1 1 380px", maxWidth: "30em" }}>
                Books that have helped clients understand their grief and feel less alone in it.
              </p>
            </div>
            <ul className="np-grid" style={{ "--min": "160px", "--gap": "40px 32px", listStyle: "none", padding: "0" } as CSSProperties}>
              <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <img src={img("book-its-ok.jpg")} alt="Cover of It’s OK That You’re Not OK" style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover", display: "block", borderRadius: "2px" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "22px" }}>It’s OK That You’re Not OK</span>
                {" "}
                <span className="np-xs np-muted">Megan Devine</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <img src={img("book-not-crazy.jpg")} alt="Cover of You’re Not Crazy, You’re Grieving" style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover", display: "block", borderRadius: "2px" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "22px" }}>You’re Not Crazy, You’re Grieving</span>
                {" "}
                <span className="np-xs np-muted">Alan D. Wolfelt, Ph.D.</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <img src={img("book-bearing.jpg")} alt="Cover of Bearing the Unbearable" style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover", display: "block", borderRadius: "2px" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "22px" }}>Bearing the Unbearable</span>
                {" "}
                <span className="np-xs np-muted">Joanne Cacciatore, Ph.D.</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <img src={img("book-bough.jpg")} alt="Cover of When the Bough Breaks" style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover", display: "block", borderRadius: "2px" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "22px" }}>When the Bough Breaks</span>
                {" "}
                <span className="np-xs np-muted">Judith R. Bernstein, Ph.D.</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <img src={img("book-parents-heart.jpg")} alt="Cover of Healing a Parent’s Grieving Heart" style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover", display: "block", borderRadius: "2px" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "22px" }}>Healing a Parent’s Grieving Heart</span>
                {" "}
                <span className="np-xs np-muted">Alan D. Wolfelt, Ph.D.</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <img src={img("book-shattered.jpg")} alt="Cover of Shattered: Surviving the Loss of a Child" style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover", display: "block", borderRadius: "2px" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "22px" }}>Shattered: Surviving the Loss of a Child</span>
                {" "}
                <span className="np-xs np-muted">Gary Roe</span>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <section aria-labelledby="cta-title" style={{ background: "#F8F5EF" }}>
        <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <img src={img("submark.png")} alt="" style={{ width: "92px", height: "auto", display: "block" }} />
          <h2 id="cta-title" className="np-h2" style={{ maxWidth: "14em" }}>Looking for one-on-one support?</h2>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>If you'd like a guide through your grief, start with a free 30-minute discovery call.</p>
          <Link to="/book" className="np-btn np-btn-ink" style={{ marginTop: "8px" }}>Book a free discovery call</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
