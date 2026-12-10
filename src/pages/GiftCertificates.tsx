import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import { img } from "@/lib/assets";

export default function GiftCertificates() {
  usePageTitle("Gift Certificates | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <Header current="none" />
        <div className="np-wrap" style={{ position: "relative", paddingTop: "64px", paddingBottom: "120px", display: "flex", flexWrap: "wrap", gap: "64px 96px", alignItems: "center" }}>
          <div style={{ flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "28px" }}>
            <p className="np-eyebrow">Gift certificates</p>
            <h1 id="page-title" className="np-hero-t">Give the gift of support</h1>
            <p className="np-body np-muted" style={{ maxWidth: "30em" }}>
              A gift certificate for one hour of personalized grief or life transitions coaching, for someone going through one of life’s most difficult seasons.
            </p>
            <p className="np-h3">$150</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
              <a href="#buy" className="np-btn">Buy a gift certificate</a>
              <Link to="/contact" className="np-link">Questions? Get in touch</Link>
            </div>
          </div>
          <figure aria-label="Gift certificate preview" style={{ flex: "1 1 460px", maxWidth: "560px", aspectRatio: "16 / 10", boxSizing: "border-box", padding: "40px", borderRadius: "16px", background: "#F8F5EF", color: "#263D3E", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 30px 60px rgba(0,0,0,0.25)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', Garamond, Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "44px", lineHeight: "1" }}>
                  A gift for you
                </span>
                {" "}
                <span className="np-sm" style={{ color: "#4F6162" }}>One hour of grief or life transitions coaching</span>
              </div>
              <img src={img("submark.png")} alt="" style={{ width: "84px", height: "auto", display: "block" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "14px", fontWeight: "700", color: "#4F6162" }}>
              <span style={{ borderBottom: "1px solid #DDD3C5", paddingBottom: "8px" }}>To</span>
              {" "}
              <span style={{ borderBottom: "1px solid #DDD3C5", paddingBottom: "8px" }}>From</span>
            </div>
            <span aria-hidden="true" style={{ height: "6px", borderRadius: "999px", background: "linear-gradient(90deg, #3B9AA0, #E9C985)" }} />
          </figure>
        </div>
      </section>
      <main>
        <section id="buy" aria-labelledby="incl-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            <h2 id="incl-title" className="np-h2">What’s included</h2>
            <ul className="np-grid" style={{ "--min": "300px", "--gap": "48px", listStyle: "none", padding: "0" } as CSSProperties}>
              <li style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-mark" />
                <h3 className="np-h4" style={{ fontSize: "30px", paddingTop: "12px" }}>One hour of coaching</h3>
                <p className="np-sm np-muted">A full, personalized one-on-one session with Julie.</p>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-mark" />
                <h3 className="np-h4" style={{ fontSize: "30px", paddingTop: "12px" }}>Grief or life transitions</h3>
                <p className="np-sm np-muted">Your recipient chooses the support that fits what they’re going through.</p>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-mark" />
                <h3 className="np-h4" style={{ fontSize: "30px", paddingTop: "12px" }}>In person or online</h3>
                <p className="np-sm np-muted">Sessions in Hanover, Massachusetts or by video, wherever they feel most comfortable.</p>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <section className="np-dark" aria-labelledby="cta-title">
        <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <img src={img("submark-mist.png")} alt="" style={{ width: "92px", height: "auto", display: "block" }} />
          <h2 id="cta-title" className="np-h2" style={{ maxWidth: "14em" }}>Comfort, understanding and guidance</h2>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>When you're not sure what to say, a gift of support says it for you.</p>
          <a href="#buy" className="np-btn" style={{ marginTop: "8px" }}>Buy a gift certificate</a>
        </div>
      </section>
      <Footer />
    </div>
  );
}
