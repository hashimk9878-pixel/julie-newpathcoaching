import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import "@/styles/life-transitions.css";
import { img } from "@/lib/assets";

export default function LifeTransitions() {
  usePageTitle("Life Transitions Coaching | A New Path");
  useHeroMotion();
  const trailRef = useRef<SVGSVGElement>(null);

  // Footprints walk into the photo one step at a time when they scroll into view.
  useEffect(() => {
    const el = trailRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    el.classList.add("is-armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-walking");
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove("is-armed", "is-walking");
    };
  }, []);

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <img className="np-hero-img" src={img("dune-path.jpg")} alt="" style={{ objectPosition: "50% 72%" }} />
        <div className="np-hero-tint" aria-hidden="true" />
        <div className="np-scrim" aria-hidden="true" />
        <Header current="coaching" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">Life transitions coaching</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "12em" }}>Life transitions are hard. Let’s build resilience together.</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Whether you're navigating a career change, a relationship ending, an empty nest, retirement or a move, you don't have to figure it all out alone.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", paddingTop: "8px" }}>
            <Link to="/book" className="np-btn">Book a free discovery call</Link>
            <a href="#packages" className="np-link">See packages</a>
          </div>
        </div>
      </section>
      <main>
        <section aria-labelledby="together-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "56px 96px", alignItems: "center" }}>
            <div style={{ flex: "1.3 1 520px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <h2 id="together-title" className="np-h2">Navigating the path together</h2>
              <p className="np-lead">
                I understand the vulnerability you feel because I've been there too. From my own place of healing, I'll guide you through uncertainty with compassion and patience, holding space for you to be heard.
              </p>
              <p className="np-body np-muted">
                Think of me as your accountability partner, walking alongside you to offer unbiased perspectives and help identify roadblocks to progress. Together we'll challenge limiting beliefs, set new goals and develop productive habits to help you reach them.
              </p>
              <p className="np-body">You are more resilient than you know. Together we'll get you back on solid ground.</p>
              <h3 className="np-label" style={{ paddingTop: "16px" }}>The most common life transitions</h3>
              <ul className="np-chips">
                <li>Job loss</li>
                <li>Career changes</li>
                <li>Retirement</li>
                <li>Empty nesting</li>
                <li>Moving</li>
                <li>Divorce</li>
                <li>A relationship ending</li>
                <li>Sudden health changes</li>
                <li>Caregiving</li>
              </ul>
            </div>
            <figure className="lt-figure" style={{ flex: "1 1 400px", minWidth: "0", maxWidth: "500px", position: "relative", margin: "0 0 0 auto", padding: "30px 30px 150px 0", boxSizing: "border-box" }}>
              <div className="lt-sun" aria-hidden="true" />
              <div className="lt-outline" aria-hidden="true" />
              <img className="lt-photo" src={img("footprints.jpg")} alt="A woman walking along the shoreline, her footprints in the sand" />
              {" "}
              <svg ref={trailRef} className="lt-trail np-hide-sm" aria-hidden="true" viewBox="0 0 400 160" style={{ position: "absolute", left: "calc(76% - 400px)", bottom: "0", width: "400px", height: "160px", overflow: "visible", fill: "#3B9AA0" }}>
                <g className="lt-foot" transform="translate(45.2 138.6) rotate(101.6) scale(1.78)" style={{ "--o": "0.3", "--t": "0.20s" } as CSSProperties}>
                  <ellipse cx="0.6" cy="-5" rx="6.3" ry="8.6" />
                  <ellipse cx="-2.2" cy="4.6" rx="3.4" ry="5.6" />
                  <ellipse cx="-0.4" cy="12.4" rx="4.7" ry="5.4" />
                  <circle cx="4.9" cy="-16.4" r="2.5" />
                  <circle cx="1.4" cy="-18" r="1.8" />
                  <circle cx="-1.6" cy="-17.6" r="1.6" />
                  <circle cx="-4.2" cy="-16" r="1.4" />
                  <circle cx="-6.1" cy="-13.4" r="1.15" />
                </g>
                <g className="lt-foot" transform="translate(125.9 130.9) rotate(93.0) scale(-1.72 1.72)" style={{ "--o": "0.42", "--t": "0.52s" } as CSSProperties}>
                  <ellipse cx="0.6" cy="-5" rx="6.3" ry="8.6" />
                  <ellipse cx="-2.2" cy="4.6" rx="3.4" ry="5.6" />
                  <ellipse cx="-0.4" cy="12.4" rx="4.7" ry="5.4" />
                  <circle cx="4.9" cy="-16.4" r="2.5" />
                  <circle cx="1.4" cy="-18" r="1.8" />
                  <circle cx="-1.6" cy="-17.6" r="1.6" />
                  <circle cx="-4.2" cy="-16" r="1.4" />
                  <circle cx="-6.1" cy="-13.4" r="1.15" />
                </g>
                <g className="lt-foot" transform="translate(205.0 146.4) rotate(83.1) scale(1.66)" style={{ "--o": "0.53", "--t": "0.84s" } as CSSProperties}>
                  <ellipse cx="0.6" cy="-5" rx="6.3" ry="8.6" />
                  <ellipse cx="-2.2" cy="4.6" rx="3.4" ry="5.6" />
                  <ellipse cx="-0.4" cy="12.4" rx="4.7" ry="5.4" />
                  <circle cx="4.9" cy="-16.4" r="2.5" />
                  <circle cx="1.4" cy="-18" r="1.8" />
                  <circle cx="-1.6" cy="-17.6" r="1.6" />
                  <circle cx="-4.2" cy="-16" r="1.4" />
                  <circle cx="-6.1" cy="-13.4" r="1.15" />
                </g>
                <g className="lt-foot" transform="translate(272.0 112.3) rotate(69.2) scale(-1.60 1.60)" style={{ "--o": "0.65", "--t": "1.16s" } as CSSProperties}>
                  <ellipse cx="0.6" cy="-5" rx="6.3" ry="8.6" />
                  <ellipse cx="-2.2" cy="4.6" rx="3.4" ry="5.6" />
                  <ellipse cx="-0.4" cy="12.4" rx="4.7" ry="5.4" />
                  <circle cx="4.9" cy="-16.4" r="2.5" />
                  <circle cx="1.4" cy="-18" r="1.8" />
                  <circle cx="-1.6" cy="-17.6" r="1.6" />
                  <circle cx="-4.2" cy="-16" r="1.4" />
                  <circle cx="-6.1" cy="-13.4" r="1.15" />
                </g>
                <g className="lt-foot" transform="translate(337.6 94.2) rotate(47.9) scale(1.54)" style={{ "--o": "0.76", "--t": "1.48s" } as CSSProperties}>
                  <ellipse cx="0.6" cy="-5" rx="6.3" ry="8.6" />
                  <ellipse cx="-2.2" cy="4.6" rx="3.4" ry="5.6" />
                  <ellipse cx="-0.4" cy="12.4" rx="4.7" ry="5.4" />
                  <circle cx="4.9" cy="-16.4" r="2.5" />
                  <circle cx="1.4" cy="-18" r="1.8" />
                  <circle cx="-1.6" cy="-17.6" r="1.6" />
                  <circle cx="-4.2" cy="-16" r="1.4" />
                  <circle cx="-6.1" cy="-13.4" r="1.15" />
                </g>
                <g className="lt-foot" transform="translate(357.3 33.1) rotate(18.6) scale(-1.48 1.48)" style={{ "--o": "0.88", "--t": "1.80s" } as CSSProperties}>
                  <ellipse cx="0.6" cy="-5" rx="6.3" ry="8.6" />
                  <ellipse cx="-2.2" cy="4.6" rx="3.4" ry="5.6" />
                  <ellipse cx="-0.4" cy="12.4" rx="4.7" ry="5.4" />
                  <circle cx="4.9" cy="-16.4" r="2.5" />
                  <circle cx="1.4" cy="-18" r="1.8" />
                  <circle cx="-1.6" cy="-17.6" r="1.6" />
                  <circle cx="-4.2" cy="-16" r="1.4" />
                  <circle cx="-6.1" cy="-13.4" r="1.15" />
                </g>
              </svg>
            </figure>
          </div>
        </section>
        <section id="packages" className="np-dark" aria-labelledby="packages-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="packages-title" className="np-h2" style={{ flex: "1 1 420px" }}>Life transitions coaching packages</h2>
              <p className="np-lead" style={{ flex: "1 1 380px", maxWidth: "24em" }}>
                Three ways to work together, depending on how much time and support you want. Not sure which fits? We'll decide together on your free discovery call.
              </p>
            </div>
            <div className="np-grid" style={{ "--min": "320px", rowGap: "56px", columnGap: "48px" } as CSSProperties}>
              <article className="np-card" style={{ display: "grid", gridRow: "span 7", gridTemplateRows: "subgrid", rowGap: "20px", alignContent: "start", padding: "36px 34px 36px", border: "0", borderRadius: "22px" }}>
                <h3 className="np-h4" style={{ fontSize: "30px" }}>The Foundations of Healing</h3>
                <dl style={{ display: "flex", gap: "40px" }}>
                  <div>
                    <dt className="np-xs np-muted">Length</dt>
                    <dd className="np-h4" style={{ marginTop: "4px" }}>4 weeks</dd>
                  </div>
                  <div>
                    <dt className="np-xs np-muted">Investment</dt>
                    <dd className="np-h4" style={{ marginTop: "4px" }}>$600</dd>
                  </div>
                </dl>
                <p className="np-sm np-muted">
                  A supportive space to slow down, reconnect with yourself and begin creating a strong foundation for moving forward. Together we’ll explore where you are now, what you need and the small steps that help you feel more grounded.
                </p>
                <h4 className="np-label" style={{ paddingTop: "4px" }}>This package is for you if</h4>
                <ul className="np-rules np-sm" style={{ alignSelf: "start" }}>
                  <li style={{ padding: "12px 0" }}>You're going through a life change and aren't sure where to begin.</li>
                  <li style={{ padding: "12px 0" }}>You feel stuck, overwhelmed or disconnected from yourself.</li>
                  <li style={{ padding: "12px 0" }}>You want clarity about what you need and what comes next.</li>
                  <li style={{ padding: "12px 0" }}>You're ready to take some intentional first steps forward.</li>
                </ul>
                <p style={{ fontFamily: "'Cormorant Garamond', Garamond, Georgia, serif", fontStyle: "italic", fontSize: "22px", lineHeight: "1.35", color: "#235B60" }}>
                  A place to begin. A foundation for what comes next.
                </p>
                <Link to="/book" className="np-btn" style={{ justifySelf: "start", alignSelf: "end", marginTop: "4px" }}>Book a discovery call</Link>
              </article>
              <article className="np-card" style={{ display: "grid", gridRow: "span 7", gridTemplateRows: "subgrid", rowGap: "20px", alignContent: "start", padding: "36px 34px 36px", border: "0", borderRadius: "22px" }}>
                <h3 className="np-h4" style={{ fontSize: "30px" }}>The Journey Through Transitions</h3>
                <dl style={{ display: "flex", gap: "40px" }}>
                  <div>
                    <dt className="np-xs np-muted">Length</dt>
                    <dd className="np-h4" style={{ marginTop: "4px" }}>8 weeks</dd>
                  </div>
                  <div>
                    <dt className="np-xs np-muted">Investment</dt>
                    <dd className="np-h4" style={{ marginTop: "4px" }}>$1,200</dd>
                  </div>
                </dl>
                <p className="np-sm np-muted">
                  Over eight weeks, we’ll understand where you’ve been, clarify where you want to go and identify the practical, meaningful steps that will help you move forward with greater intention and confidence.
                </p>
                <h4 className="np-label" style={{ paddingTop: "4px" }}>This package is for you if</h4>
                <ul className="np-rules np-sm" style={{ alignSelf: "start" }}>
                  <li style={{ padding: "12px 0" }}>You're navigating a significant life transition or crossroads.</li>
                  <li style={{ padding: "12px 0" }}>You're questioning what you want your next chapter to look like.</li>
                  <li style={{ padding: "12px 0" }}>You're ready to let go of old patterns, roles or expectations that no longer fit.</li>
                  <li style={{ padding: "12px 0" }}>You want support turning uncertainty into clarity and action.</li>
                </ul>
                <p style={{ fontFamily: "'Cormorant Garamond', Garamond, Georgia, serif", fontStyle: "italic", fontSize: "22px", lineHeight: "1.35", color: "#235B60" }}>
                  Honor where you’ve been. Embrace where you are. Create your path forward.
                </p>
                <Link to="/book" className="np-btn" style={{ justifySelf: "start", alignSelf: "end", marginTop: "4px" }}>Book a discovery call</Link>
              </article>
              <article className="np-card" style={{ display: "grid", gridRow: "span 7", gridTemplateRows: "subgrid", rowGap: "20px", alignContent: "start", padding: "36px 34px 36px", border: "0", borderRadius: "22px" }}>
                <h3 className="np-h4" style={{ fontSize: "30px" }}>Healing in Progress</h3>
                <dl style={{ display: "flex", gap: "40px" }}>
                  <div>
                    <dt className="np-xs np-muted">Length</dt>
                    <dd className="np-h4" style={{ marginTop: "4px" }}>12 weeks</dd>
                  </div>
                  <div>
                    <dt className="np-xs np-muted">Investment</dt>
                    <dd className="np-h4" style={{ marginTop: "4px" }}>$1,800</dd>
                  </div>
                </dl>
                <p className="np-sm np-muted">
                  Real change takes time. This 12-week experience gives you the time and support to explore deeper patterns, strengthen self-awareness, build new habits and turn insight into meaningful action.
                </p>
                <h4 className="np-label" style={{ paddingTop: "4px" }}>This package is for you if</h4>
                <ul className="np-rules np-sm" style={{ alignSelf: "start" }}>
                  <li style={{ padding: "12px 0" }}>You're ready to make meaningful, lasting changes in your life.</li>
                  <li style={{ padding: "12px 0" }}>You want to understand your patterns and what may be holding you back.</li>
                  <li style={{ padding: "12px 0" }}>You're working toward a new sense of purpose, confidence or direction.</li>
                  <li style={{ padding: "12px 0" }}>You want ongoing support and accountability as you build the life you want.</li>
                </ul>
                <p style={{ fontFamily: "'Cormorant Garamond', Garamond, Georgia, serif", fontStyle: "italic", fontSize: "22px", lineHeight: "1.35", color: "#235B60" }}>
                  You don’t have to have it all figured out. You just have to keep growing.
                </p>
                <Link to="/book" className="np-btn" style={{ justifySelf: "start", alignSelf: "end", marginTop: "4px" }}>Book a discovery call</Link>
              </article>
            </div>
          </div>
        </section>
      </main>
      <section aria-labelledby="cta-title" style={{ background: "#F8F5EF" }}>
        <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <img src={img("submark.png")} alt="" style={{ width: "92px", height: "auto", display: "block" }} />
          <h2 id="cta-title" className="np-h2" style={{ maxWidth: "14em" }}>Take the first step</h2>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Start with a free, 30-minute discovery call. We'll talk about where you are and which package makes sense for you.
          </p>
          <Link to="/book" className="np-btn np-btn-ink" style={{ marginTop: "8px" }}>Book a free discovery call</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
