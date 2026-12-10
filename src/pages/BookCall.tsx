import type { CSSProperties } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";

export default function BookCall() {
  usePageTitle("Book a Discovery Call | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <svg className="np-hide-sm np-hero-deco" aria-hidden="true" viewBox="0 0 560 300" style={{ position: "absolute", right: "70px", bottom: "54px", width: "560px", height: "auto", display: "block", overflow: "visible" }}>
          <defs>
            <linearGradient id="dg-book" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#F8F5EF" />
              <stop offset="1" stopColor="#E9C985" />
            </linearGradient>
          </defs>
          <path d="M-10 246 C80 246 120 186 200 192 C270 198 300 250 352 236 C412 220 404 140 352 148 C302 156 322 232 384 216 C430 204 446 160 462 140" fill="none" stroke="url(#dg-book)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="490" cy="118" r="34" fill="none" stroke="#F8F5EF" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" />
          <ellipse cx="200" cy="192" rx="20" ry="14" fill="#F8F5EF" transform="rotate(-6 200 192)" />
          <ellipse cx="490" cy="118" rx="16" ry="11" fill="#E9C985" transform="rotate(-8 490 118)" />
        </svg>
        <Header current="none" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">Free 30-minute call</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "13em" }}>Book a free discovery call</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            A complimentary 30-minute virtual session to get acquainted and see if grief or life transitions coaching is a good match for you.
          </p>
        </div>
      </section>
      <main>
        <section aria-labelledby="types-title" style={{ background: "#E7DED2" }}>
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "56px 80px", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <h2 id="types-title" className="np-h3">Choose an appointment</h2>
              <ul className="np-rules">
                <li style={{ display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between", padding: "28px 0" }}>
                  <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 className="np-h4">Discovery call: individual coaching</h3>
                    <p className="np-sm np-muted">Get acquainted and see if grief or life transitions coaching is right for you.</p>
                    <p className="np-xs" style={{ fontWeight: "700" }}>30 minutes, free</p>
                  </div>
                  <a href="#scheduler" className="np-btn np-btn-ink np-btn-sm">Choose a time</a>
                </li>
                <li style={{ display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between", padding: "28px 0" }}>
                  <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 className="np-h4">Discovery call: group coaching</h3>
                    <p className="np-sm np-muted">See if group coaching is right for your organization.</p>
                    <p className="np-xs" style={{ fontWeight: "700" }}>30 minutes, free</p>
                  </div>
                  <a href="#scheduler" className="np-btn np-btn-ink np-btn-sm">Choose a time</a>
                </li>
                <li style={{ display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between", padding: "28px 0" }}>
                  <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 className="np-h4">Individual coaching session</h3>
                    <p className="np-sm np-muted">A one-on-one session for grief or life transitions coaching.</p>
                    <p className="np-xs" style={{ fontWeight: "700" }}>1 hour, $150</p>
                  </div>
                  <a href="#scheduler" className="np-btn np-btn-ink np-btn-sm">Choose a time</a>
                </li>
                <li style={{ display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between", padding: "28px 0" }}>
                  <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 className="np-h4">Grief Recovery Method package</h3>
                    <p className="np-sm np-muted">Eight personalized one-on-one sessions, including The Grief Recovery Handbook.</p>
                    <p className="np-xs" style={{ fontWeight: "700" }}>8 sessions, $800</p>
                  </div>
                  <a href="#scheduler" className="np-btn np-btn-ink np-btn-sm">Choose a time</a>
                </li>
              </ul>
            </div>
            <div id="scheduler" className="np-card" style={{ flex: "1 1 460px", minHeight: "560px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
              <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3B9AA0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="5" width="17" height="15" rx="2" />
                <path d="M3.5 9.5h17M8 3v4M16 3v4" />
              </svg>
              <h3 className="np-h4">Scheduling calendar</h3>
              <p className="np-sm np-muted" style={{ maxWidth: "22em" }}>[The Acuity Scheduling calendar embeds here, styled to match.]</p>
            </div>
          </div>
        </section>
        <section className="np-dark" aria-labelledby="next-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            <h2 id="next-title" className="np-h2">What happens next</h2>
            <ol className="np-grid" style={{ "--min": "280px", "--gap": "48px", listStyle: "none", padding: "0" } as CSSProperties}>
              <li style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-num">1</span>
                <h3 style={{ fontSize: "20px", fontWeight: "700", paddingTop: "8px" }}>Book your call</h3>
                <p className="np-sm np-muted">Pick a time that works for you. The call is free and takes 30 minutes.</p>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-num">2</span>
                <h3 style={{ fontSize: "20px", fontWeight: "700", paddingTop: "8px" }}>Talk it through</h3>
                <p className="np-sm np-muted">We’ll talk about where you are and see if grief or life transitions coaching is a good match.</p>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-num">3</span>
                <h3 style={{ fontSize: "20px", fontWeight: "700", paddingTop: "8px" }}>Choose your path</h3>
                <p className="np-sm np-muted">If it feels right, we’ll pick the package or program that fits, in person or online.</p>
              </li>
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
