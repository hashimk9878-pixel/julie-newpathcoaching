import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import { img } from "@/lib/assets";

export default function GriefCoaching() {
  usePageTitle("Grief Coaching | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <img className="np-hero-img" src={img("path-forest.jpg")} alt="" style={{ objectPosition: "50% 62%" }} />
        <div className="np-hero-tint" aria-hidden="true" />
        <div className="np-scrim" aria-hidden="true" />
        <Header current="coaching" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">Grief coaching</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "12em" }}>Compassionate care for life’s hardest losses</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Grief can feel overwhelming, confusing or lonely. Guided by proven methods and deep empathy, grief coaching helps you regain your sense of stability, rebuild hope and discover strength as you move forward.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", paddingTop: "8px" }}>
            <Link to="/book" className="np-btn">See if grief coaching is right for you</Link>
            <a href="#programs" className="np-link">View programs</a>
          </div>
        </div>
      </section>
      <main>
        <section aria-labelledby="for-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "48px 96px", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <h2 id="for-title" className="np-h2">Who is grief coaching for?</h2>
              <p className="np-body np-muted" style={{ maxWidth: "26em" }}>
                I support adults on their healing journey, providing a safe and understanding space to explore and process sadness, confusion and pain.
              </p>
            </div>
            <ul className="np-rules" style={{ flex: "1.4 1 560px", fontFamily: "'Cormorant Garamond', Garamond, Georgia, serif", fontWeight: "500", fontSize: "27px", lineHeight: "1.3" }}>
              <li>You've lost someone and feel like the world moved on, but you haven't.</li>
              <li>
                You keep asking yourself,{" "}
                <em>"Who am I now?"</em>
              </li>
              <li>You feel you can't talk to anyone about your grief, because they won't understand.</li>
              <li>You feel stuck in your grief years later and don't know how to move forward.</li>
              <li>You don't need therapy, but you need someone who understands grief.</li>
              <li>You're struggling with guilt, anger and regret, and want to be free of it.</li>
            </ul>
          </div>
        </section>
        <section className="np-ocean" aria-labelledby="method-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "56px 96px", alignItems: "flex-start" }}>
            <div style={{ flex: "1.2 1 520px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <h2 className="np-h2">Navigating the journey of loss</h2>
              <p className="np-lead">
                As a Grief Recovery Specialist, I offer empathetic, transformative support to adults navigating the deep and often overwhelming experience of loss.
              </p>
              <p className="np-body np-muted">
                I create a safe space to confront and process challenging emotions, such as sadness, guilt, anger and anxiety, while also addressing lingering feelings tied to past losses. Whether your grief is recent or from long ago, I'll guide you through learning the emotional tools to heal from unresolved grief and embrace life again with purpose and clarity.
              </p>
            </div>
            <aside aria-labelledby="method-title" className="np-card" style={{ flex: "1 1 380px", border: "0", borderRadius: "22px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div className="np-book-stage" style={{ height: "330px", borderRadius: "0", paddingBottom: "50px" }}>
                <div className="np-book" role="img" aria-label="Cover of The Grief Recovery Handbook by John W. James and Russell Friedman" style={{ "--w": "168px", "--h": "254px", "--d": "27px", "--spine": "#5E618F" } as CSSProperties}>
                  <div className="np-book-3d">
                    <div className="np-book-back" />
                    <div className="np-book-spine" />
                    <div className="np-book-pages" />
                    <div className="np-book-top" />
                    <div className="np-book-front">
                      <img src={img("book-grief-recovery-handbook.jpg")} alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ padding: "36px 40px 40px", display: "flex", flexDirection: "column", gap: "18px" }}>
                <h3 id="method-title" className="np-h3">What is the Grief Recovery Method?</h3>
                <p className="np-sm np-muted">
                  An evidence-based program for anyone who has experienced a significant loss and wants to feel better. It guides you through step-by-step actions to process the feelings surrounding loss, with a clear start and end. Among the tools used is The Grief Recovery Handbook by John W. James and Russell Friedman.
                </p>
              </div>
            </aside>
          </div>
        </section>
        <section id="programs" aria-labelledby="programs-title" style={{ background: "#E7DED2" }}>
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="programs-title" className="np-h2" style={{ flex: "1 1 420px" }}>Grief Recovery Method coaching programs</h2>
              <p className="np-body np-muted" style={{ flex: "1 1 380px", maxWidth: "30em" }}>
                Every program includes its handbook, tailored action plans, journal prompts and support between sessions.
              </p>
            </div>
            <div className="np-grid" style={{ "--min": "460px", "--gap": "32px" } as CSSProperties}>
              <article className="np-card" style={{ padding: "0", border: "0", borderRadius: "22px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div className="np-book-stage" style={{ height: "260px", borderRadius: "0", paddingBottom: "40px" }}>
                  <div className="np-book" role="img" aria-label="Cover of The Grief Recovery Handbook" style={{ "--w": "126px", "--h": "191px", "--d": "20px", "--spine": "#5E618F" } as CSSProperties}>
                    <div className="np-book-3d">
                      <div className="np-book-back" />
                      <div className="np-book-spine" />
                      <div className="np-book-pages" />
                      <div className="np-book-top" />
                      <div className="np-book-front">
                        <img src={img("book-grief-recovery-handbook.jpg")} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ flex: "1", padding: "34px 36px 36px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h3 className="np-h4" style={{ fontSize: "30px" }}>Individual grief coaching</h3>
                    <p className="np-xs np-muted" style={{ fontSize: "15px" }}>8 one-on-one sessions</p>
                    <p className="np-h4">$800, handbook included</p>
                  </div>
                  <p className="np-sm np-muted">
                    A comprehensive, supportive approach to healing through eight personalized coaching sessions, with reading assignments that encourage self-reflection and meaningful progress.
                  </p>
                  <ul className="np-rules np-sm">
                    <li style={{ padding: "10px 0" }}>Tailored action plans and journal prompts</li>
                    <li style={{ padding: "10px 0" }}>Weekly email or text support between sessions</li>
                    <li style={{ padding: "10px 0" }}>Accountability check-ins to keep momentum</li>
                  </ul>
                  <Link to="/book" className="np-btn np-btn-ink np-btn-sm" style={{ alignSelf: "flex-start", marginTop: "auto" }}>Book a discovery call</Link>
                </div>
              </article>
              <article className="np-card" style={{ padding: "0", border: "0", borderRadius: "22px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div className="np-book-stage" style={{ height: "260px", borderRadius: "0", paddingBottom: "40px" }}>
                  <div className="np-book" role="img" aria-label="Cover of The Grief Recovery Handbook" style={{ "--w": "126px", "--h": "191px", "--d": "20px", "--spine": "#5E618F" } as CSSProperties}>
                    <div className="np-book-3d">
                      <div className="np-book-back" />
                      <div className="np-book-spine" />
                      <div className="np-book-pages" />
                      <div className="np-book-top" />
                      <div className="np-book-front">
                        <img src={img("book-grief-recovery-handbook.jpg")} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ flex: "1", padding: "34px 36px 36px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h3 className="np-h4" style={{ fontSize: "30px" }}>Group grief coaching</h3>
                    <p className="np-xs np-muted" style={{ fontSize: "15px" }}>8 small-group sessions</p>
                    <p className="np-h4">$500, handbook included</p>
                  </div>
                  <p className="np-sm np-muted">
                    Expert guidance with the support and connection of a compassionate community, designed to address specific losses and help you gain strength from shared experiences.
                  </p>
                  <ul className="np-rules np-sm">
                    <li style={{ padding: "10px 0" }}>Tailored action plans, journal prompts and readings</li>
                    <li style={{ padding: "10px 0" }}>Weekly email or text support between sessions</li>
                    <li style={{ padding: "10px 0" }}>Accountability check-ins to keep momentum</li>
                  </ul>
                  <Link to="/book" className="np-btn np-btn-ink np-btn-sm" style={{ alignSelf: "flex-start", marginTop: "auto" }}>Book a discovery call</Link>
                </div>
              </article>
              <article className="np-card" style={{ padding: "0", border: "0", borderRadius: "22px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div className="np-book-stage" style={{ height: "260px", borderRadius: "0", paddingBottom: "40px" }}>
                  <div className="np-book" role="img" aria-label="Cover of When Children Grieve" style={{ "--w": "126px", "--h": "193px", "--d": "20px", "--spine": "#8A8794" } as CSSProperties}>
                    <div className="np-book-3d">
                      <div className="np-book-back" />
                      <div className="np-book-spine" />
                      <div className="np-book-pages" />
                      <div className="np-book-top" />
                      <div className="np-book-front">
                        <img src={img("book-when-children-grieve.jpg")} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ flex: "1", padding: "34px 36px 36px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h3 className="np-h4" style={{ fontSize: "30px" }}>Helping Children with Loss</h3>
                    <p className="np-xs np-muted" style={{ fontSize: "15px" }}>5 weeks, individual or group</p>
                    <p className="np-h4">$500, book included</p>
                  </div>
                  <p className="np-sm np-muted">
                    Equips parents and caregivers with the skills and knowledge to support children through grief from death, divorce, moving and other losses, using the principles from When Children Grieve.
                  </p>
                  <ul className="np-rules np-sm">
                    <li style={{ padding: "10px 0" }}>Compassionate methods to help children process loss</li>
                    <li style={{ padding: "10px 0" }}>Ongoing phone or text support</li>
                    <li style={{ padding: "10px 0" }}>For adults supporting a child of any age</li>
                  </ul>
                  <Link to="/book" className="np-btn np-btn-ink np-btn-sm" style={{ alignSelf: "flex-start", marginTop: "auto" }}>Book a discovery call</Link>
                </div>
              </article>
              <article className="np-card" style={{ padding: "0", border: "0", borderRadius: "22px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div className="np-book-stage" style={{ height: "260px", borderRadius: "0", paddingBottom: "40px" }}>
                  <div className="np-book" role="img" aria-label="Cover of The Grief Recovery Handbook for Pet Loss" style={{ "--w": "126px", "--h": "196px", "--d": "20px", "--spine": "#6A4848" } as CSSProperties}>
                    <div className="np-book-3d">
                      <div className="np-book-back" />
                      <div className="np-book-spine" />
                      <div className="np-book-pages" />
                      <div className="np-book-top" />
                      <div className="np-book-front">
                        <img src={img("book-pet-loss.jpg")} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ flex: "1", padding: "34px 36px 36px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h3 className="np-h4" style={{ fontSize: "30px" }}>Pet loss grief coaching</h3>
                    <p className="np-xs np-muted" style={{ fontSize: "15px" }}>Individual or group</p>
                    <p className="np-h4">$500, handbook included</p>
                  </div>
                  <p className="np-sm np-muted">
                    The loss of a pet is a real loss. This program offers a structured, compassionate space to grieve, with manageable reading assignments to foster healing and self-awareness.
                  </p>
                  <ul className="np-rules np-sm">
                    <li style={{ padding: "10px 0" }}>Tailored action plans and journal prompts</li>
                    <li style={{ padding: "10px 0" }}>Weekly email or text support between sessions</li>
                    <li style={{ padding: "10px 0" }}>Accountability check-ins to keep momentum</li>
                  </ul>
                  <Link to="/book" className="np-btn np-btn-ink np-btn-sm" style={{ alignSelf: "flex-start", marginTop: "auto" }}>Book a discovery call</Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <section className="np-dark" aria-labelledby="cta-title">
        <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <img src={img("submark-mist.png")} alt="" style={{ width: "92px", height: "auto", display: "block" }} />
          <h2 id="cta-title" className="np-h2" style={{ maxWidth: "14em" }}>Don’t let grief hold you back any longer</h2>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>Schedule a free 30-minute discovery call to see if grief coaching is right for you.</p>
          <Link to="/book" className="np-btn" style={{ marginTop: "8px" }}>Schedule a free discovery call</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
