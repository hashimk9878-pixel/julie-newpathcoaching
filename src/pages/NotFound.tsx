import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";

export default function NotFound() {
  usePageTitle("Page Not Found | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title" style={{ minHeight: "760px", display: "flex", flexDirection: "column" }}>
        <svg className="np-hide-sm np-hero-deco" aria-hidden="true" viewBox="0 0 620 320" style={{ position: "absolute", right: "60px", bottom: "150px", width: "620px", height: "auto", display: "block", overflow: "visible" }}>
          <defs>
            <linearGradient id="dg-nf" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#F8F5EF" />
              <stop offset="1" stopColor="#E9C985" />
            </linearGradient>
          </defs>
          <path d="M-20 252 C80 252 120 210 200 206 C258 203 290 200 320 190 C400 160 440 90 520 70 S600 50 650 46" fill="none" stroke="url(#dg-nf)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M320 190 C380 208 420 250 466 262" fill="none" stroke="#F8F5EF" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 9" />
          <path d="M470 246 L462 278" fill="none" stroke="#E9C985" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="200" cy="206" rx="20" ry="14" fill="#F8F5EF" transform="rotate(-6 200 206)" />
          <ellipse cx="320" cy="190" rx="22" ry="15" fill="#E9C985" transform="rotate(-10 320 190)" />
          <ellipse cx="520" cy="70" rx="20" ry="14" fill="#235B60" transform="rotate(-12 520 70)" />
        </svg>
        <Header current="none" />
        <div className="np-wrap np-hero-body" style={{ flex: "1", justifyContent: "center" }}>
          <p className="np-eyebrow">Page not found</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "12em" }}>This path doesn’t lead anywhere, but there are others.</h1>
          <p className="np-body np-muted" style={{ maxWidth: "32em" }}>The page you’re looking for may have moved or no longer exists.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", paddingTop: "8px" }}>
            <Link to="/" className="np-btn">Back to home</Link>
            <Link to="/book" className="np-link">Book a free discovery call</Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
