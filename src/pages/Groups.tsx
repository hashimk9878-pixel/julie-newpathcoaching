import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import { img } from "@/lib/assets";

export default function Groups() {
  usePageTitle("Groups & Organizations | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <img className="np-hero-img" src={img("stones-sunset.jpg")} alt="" style={{ objectPosition: "50% 40%" }} />
        <div className="np-hero-tint" aria-hidden="true" />
        <div className="np-scrim" aria-hidden="true" />
        <Header current="groups" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">For groups &amp; organizations</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "11em" }}>Group support & facilitation</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Professionally facilitated groups for community organizations, senior communities, recovery programs, hospice organizations, workplaces and other organizations seeking meaningful support for the people they serve.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", paddingTop: "8px" }}>
            <Link to="/book" className="np-btn">Schedule a call about group support</Link>
          </div>
        </div>
      </section>
      <main>
        <section aria-labelledby="why-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "48px 96px", alignItems: "flex-start" }}>
            <h2 id="why-title" className="np-h2" style={{ flex: "1 1 360px", maxWidth: "10em" }}>Creating space for connection, reflection and growth</h2>
            <div style={{ flex: "1.4 1 520px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <p className="np-lead">
                Group support is a powerful way for people to connect with others navigating similar experiences, feel less alone and develop practical tools for moving forward.
              </p>
              <p className="np-body np-muted">Every group is designed around the needs of your organization, and can focus on the themes your people are facing.</p>
              <ul className="np-chips" aria-label="Group themes">
                <li>Grief and loss</li>
                <li>Life transitions</li>
                <li>Recovery</li>
                <li>Caregiver support</li>
                <li>Stress</li>
                <li>Identity</li>
                <li>Resilience</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="np-sand" aria-labelledby="expect-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "48px 96px", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <h2 id="expect-title" className="np-h2">What participants can expect</h2>
              <p className="np-body np-muted" style={{ maxWidth: "26em" }}>Each group offers a safe, welcoming and structured environment where participants can:</p>
            </div>
            <ul className="np-rules" style={{ flex: "1.4 1 560px", fontFamily: "'Cormorant Garamond', Garamond, Georgia, serif", fontWeight: "500", fontSize: "27px", lineHeight: "1.3" }}>
              <li>Explore their experiences without judgment</li>
              <li>Connect with others who may be facing similar challenges</li>
              <li>Understand their emotions and responses to change</li>
              <li>Learn practical coping and self-care strategies</li>
              <li>Develop greater self-awareness and resilience</li>
              <li>Share, reflect and learn from one another</li>
              <li>Identify meaningful steps toward moving forward</li>
            </ul>
          </div>
        </section>
        <section aria-labelledby="formats-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="formats-title" className="np-h2" style={{ flex: "1 1 420px" }}>Formats that fit your organization</h2>
              <p className="np-body np-muted" style={{ flex: "1 1 380px", maxWidth: "30em" }}>
                Groups run as one-time workshops, short-term series or ongoing programs, depending on your needs and goals.
              </p>
            </div>
            <div className="np-grid" style={{ "--min": "300px", "--gap": "48px" } as CSSProperties}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-mark" />
                <h3 className="np-h4" style={{ fontSize: "30px", paddingTop: "12px" }}>One-time workshops</h3>
                <p className="np-sm np-muted">Grief education, bereavement support and staff trainings, including compassion fatigue, emotional labor and burnout.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-mark" />
                <h3 className="np-h4" style={{ fontSize: "30px", paddingTop: "12px" }}>Short-term series</h3>
                <p className="np-sm np-muted">
                  Supportive, educational grief groups in community settings, where participants learn coping strategies and feel less isolated.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="np-mark" />
                <h3 className="np-h4" style={{ fontSize: "30px", paddingTop: "12px" }}>Ongoing programs</h3>
                <p className="np-sm np-muted">
                  Including clinical grief process groups within recovery programs, such as Partial Hospitalization (PHP) and Intensive Outpatient (IOP) settings.
                </p>
              </div>
            </div>
            <div className="np-line" style={{ paddingTop: "40px", display: "flex", flexWrap: "wrap", gap: "16px 48px", alignItems: "baseline" }}>
              <h3 className="np-label">Organizations Julie works with</h3>
              <p className="np-body" style={{ flex: "1 1 520px" }}>
                Councils on Aging, Elder Services agencies, senior living communities, hospice organizations, healthcare organizations, recovery programs and workplaces across Massachusetts.
              </p>
            </div>
          </div>
        </section>
      </main>
      <section className="np-dark" aria-labelledby="cta-title">
        <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <h2 id="cta-title" className="np-h2" style={{ maxWidth: "13em" }}>Bring group support to your organization</h2>
          <p className="np-body np-muted" style={{ maxWidth: "32em" }}>
            Schedule a free discovery call to talk about your people, your goals and the right format.
          </p>
          <Link to="/book" className="np-btn" style={{ marginTop: "8px" }}>Schedule a discovery call</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
