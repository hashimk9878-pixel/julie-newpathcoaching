import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import { img } from "@/lib/assets";

export default function About() {
  usePageTitle("About Julie Foster | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <Header current="about" />
        <div className="np-wrap" style={{ position: "relative", paddingTop: "64px", paddingBottom: "120px", display: "flex", flexWrap: "wrap", gap: "56px 96px", alignItems: "center" }}>
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: "28px" }}>
            <p className="np-eyebrow">About Julie</p>
            <h1 id="page-title" className="np-hero-t">Meet Julie Foster</h1>
            <p className="np-lead" style={{ maxWidth: "24em" }}>
              Founder of A New Path Life & Grief Coaching, helping individuals, groups and organizations navigate grief, loss and life's most challenging transitions with compassion, education and hope.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", paddingTop: "8px" }}>
              <Link to="/book" className="np-btn">Book a free discovery call</Link>
              <a href="#story" className="np-link">Read Julie's story</a>
            </div>
          </div>
          <figure className="np-arch" style={{ flex: "0 1 440px", minWidth: "0" }}>
            <div className="np-arch-shape" aria-hidden="true" />
            <img className="np-arch-img" src={img("julie-portrait.jpg")} alt="Julie Foster smiling, arms folded, in a white sweater" style={{ objectPosition: "50% 22%" }} />
          </figure>
        </div>
      </section>
      <main>
        <section id="story" aria-labelledby="story-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "40px 96px", alignItems: "flex-start" }}>
            <h2 id="story-title" className="np-h2" style={{ flex: "1 1 340px", maxWidth: "9em" }}>A personal path to this work</h2>
            <div style={{ flex: "1.6 1 560px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <p className="np-lead">
                After the death of her mother from glioblastoma in 2018, Julie began a deeply personal healing journey that transformed both her life and her professional mission.
              </p>
              <p className="np-body np-muted">
                Through evidence-based grief recovery methods and her own lived experience, she discovered that grief does not have to be endured alone. Today she is dedicated to helping others find hope, healing and meaning after loss.
              </p>
              <p className="np-body np-muted">
                With more than 10 years of experience as a mental health counselor and over 24 years in long-term recovery from substance use disorder, Julie brings a unique blend of clinical expertise, professional training and lived experience to her work.
              </p>
              <p className="np-body np-muted">
                She facilitates grief support groups and educational workshops throughout Massachusetts for Councils on Aging, Elder Services agencies, senior living communities, hospice organizations and other community partners. She also develops and leads clinical grief process groups within substance use disorder treatment programs, including Partial Hospitalization (PHP) and Intensive Outpatient (IOP) settings.
              </p>
              <p className="np-body np-muted">
                Julie serves on the Women's Wellness Committee at The JPH Organization in Marshfield, and volunteers at Hope Floats Healing & Wellness Center in Kingston, where she co-facilitates a support group for adults grieving the loss of a parent.
              </p>
            </div>
          </div>
        </section>
        <section className="np-dark" aria-labelledby="mission-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <h2 id="mission-title" className="np-label">Julie's mission</h2>
            <ul className="np-rules" style={{ fontFamily: "'Cormorant Garamond', Garamond, Georgia, serif", fontWeight: "500", fontSize: "clamp(30px, 3.6vw, 50px)", lineHeight: "1.15", color: "#F8F5EF" }}>
              <li style={{ padding: "28px 0" }}>Normalize conversations about grief.</li>
              <li style={{ padding: "28px 0" }}>Provide practical tools for healing.</li>
              <li style={{ padding: "28px 0" }}>Remind people that even after profound loss, a new path forward is possible.</li>
            </ul>
          </div>
        </section>
        <section aria-labelledby="cred-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="cred-title" className="np-h2" style={{ flex: "1 1 380px" }}>Training & credentials</h2>
              <p className="np-body np-muted" style={{ flex: "1 1 420px", maxWidth: "32em" }}>
                Clinical training, specialist grief certifications and years of community work, so every session is grounded in evidence and experience.
              </p>
            </div>
            <ul className="np-grid" style={{ "--min": "320px", "--gap": "44px 48px", listStyle: "none", padding: "0" } as CSSProperties}>
              <li style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="np-mark" />
                <strong className="np-h4" style={{ paddingTop: "12px" }}>M.Ed., Mental Health Counseling</strong>
                <span className="np-sm np-muted">Bridgewater State University</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="np-mark" />
                <strong className="np-h4" style={{ paddingTop: "12px" }}>B.A.</strong>
                <span className="np-sm np-muted">Providence College</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="np-mark" />
                <strong className="np-h4" style={{ paddingTop: "12px" }}>Certified Grief Recovery Specialist</strong>
                <span className="np-sm np-muted">The Grief Recovery Institute</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="np-mark" />
                <strong className="np-h4" style={{ paddingTop: "12px" }}>Certified Grief Educator</strong>
                <span className="np-sm np-muted">David Kessler Training Program</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="np-mark" />
                <strong className="np-h4" style={{ paddingTop: "12px" }}>ICF Level 2 trained Life Coach</strong>
                <span className="np-sm np-muted">Born to Coach Training Academy</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="np-mark" />
                <strong className="np-h4" style={{ paddingTop: "12px" }}>10+ years in mental health counseling</strong>
                <span className="np-sm np-muted">Individuals, groups and treatment programs</span>
              </li>
            </ul>
          </div>
        </section>
        <section className="np-sand" aria-labelledby="help-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="help-title" className="np-h2" style={{ flex: "1 1 380px" }}>Who I help</h2>
              <p className="np-body np-muted" style={{ flex: "1 1 420px", maxWidth: "32em" }}>
                Compassionate grief support, coaching and education for individuals, groups and organizations navigating loss, change and life's most meaningful transitions.
              </p>
            </div>
            <ul className="np-rules">
              <li style={{ display: "flex", flexWrap: "wrap", gap: "12px 64px", padding: "32px 0" }}>
                <h3 className="np-h3" style={{ flex: "1 1 300px" }}>Adults</h3>
                <p className="np-body np-muted" style={{ flex: "1.6 1 480px" }}>
                  One-on-one support for grief, life transitions, caregiver stress, relationship changes, health challenges and other significant losses, with practical tools and personalized strategies for healing and resilience.
                </p>
              </li>
              <li style={{ display: "flex", flexWrap: "wrap", gap: "12px 64px", padding: "32px 0" }}>
                <h3 className="np-h3" style={{ flex: "1 1 300px" }}>Older adults</h3>
                <p className="np-body np-muted" style={{ flex: "1.6 1 480px" }}>
                  Support through the grief that can come with aging: the loss of a spouse, family member or friend, changes in health or independence, retirement and caregiving. Plus groups and workshops for Councils on Aging, Elder Services agencies and senior living communities.
                </p>
              </li>
              <li style={{ display: "flex", flexWrap: "wrap", gap: "12px 64px", padding: "32px 0" }}>
                <h3 className="np-h3" style={{ flex: "1 1 300px" }}>Grief support groups</h3>
                <p className="np-body np-muted" style={{ flex: "1.6 1 480px" }}>
                  Supportive, educational and experiential groups in community settings, where people share their experiences, learn evidence-based coping strategies, feel less isolated and find healing through connection.
                </p>
              </li>
              <li style={{ display: "flex", flexWrap: "wrap", gap: "12px 64px", padding: "32px 0" }}>
                <h3 className="np-h3" style={{ flex: "1 1 300px" }}>Recovery programs</h3>
                <p className="np-body np-muted" style={{ flex: "1.6 1 480px" }}>
                  Clinical grief process groups within substance use disorder treatment programs, including PHP and IOP settings, exploring the connection between grief, trauma, identity and recovery.
                </p>
              </li>
              <li style={{ display: "flex", flexWrap: "wrap", gap: "12px 64px", padding: "32px 0" }}>
                <h3 className="np-h3" style={{ flex: "1 1 300px" }}>Organizations</h3>
                <p className="np-body np-muted" style={{ flex: "1.6 1 480px" }}>
                  Grief education, bereavement support, workshops and staff trainings for healthcare organizations, senior service agencies, hospice providers and recovery programs, including support for compassion fatigue and burnout.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section aria-labelledby="media-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "48px 96px" }}>
            <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
              <h2 id="media-title" className="np-h2">In the media</h2>
              <img src={img("boss-2026-seal.png")} alt="Best of the South Shore 2026 seal" style={{ width: "112px", height: "112px", display: "block", marginTop: "12px" }} />
              <p className="np-sm np-muted" style={{ maxWidth: "22em" }}>A winner in South Shore Home, Life & Style's 2026 BOSS awards, voted on by readers.</p>
            </div>
            <ul className="np-rules" style={{ flex: "1.6 1 560px" }}>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "24px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span className="np-xs np-muted" style={{ fontWeight: "700" }}>The Massachusetts Business Network Podcast</span>
                  <a href="#media" className="np-h4" style={{ textDecoration: "none" }}>Navigating Grief at Work: Offering Support & Working Through Loss</a>
                </span>
                <span className="np-xs np-muted" style={{ whiteSpace: "nowrap" }}>Sep 2026</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "24px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span className="np-xs np-muted" style={{ fontWeight: "700" }}>South Shore Home, Life & Style</span>
                  <a href="#media" className="np-h4" style={{ textDecoration: "none" }}>Empowering Women issue</a>
                </span>
                <span className="np-xs np-muted" style={{ whiteSpace: "nowrap" }}>Sep 2026</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "24px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span className="np-xs np-muted" style={{ fontWeight: "700" }}>VOICES Newsletter</span>
                  <a href="#media" className="np-h4" style={{ textDecoration: "none" }}>Grief Coach Navigates Loss of Mother</a>
                </span>
                <span className="np-xs np-muted" style={{ whiteSpace: "nowrap" }}>Sep 2025</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "24px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span className="np-xs np-muted" style={{ fontWeight: "700" }}>Simple Healthy Life Podcast</span>
                  <a href="#media" className="np-h4" style={{ textDecoration: "none" }}>What We Get Wrong About Grief</a>
                </span>
                <span className="np-xs np-muted" style={{ whiteSpace: "nowrap" }}>Apr 2025</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "24px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span className="np-xs np-muted" style={{ fontWeight: "700" }}>Born to Coach Alumni Podcast</span>
                  <a href="#media" className="np-h4" style={{ textDecoration: "none" }}>Coaching Clients Through Grief with Julie Foster</a>
                </span>
                <span className="np-xs np-muted" style={{ whiteSpace: "nowrap" }}>Dec 2024</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "24px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span className="np-xs np-muted" style={{ fontWeight: "700" }}>Keohane Funeral Home Newsletter</span>
                  <a href="#media" className="np-h4" style={{ textDecoration: "none" }}>Grief Recovery Specialist Spotlight</a>
                </span>
                <span className="np-xs np-muted" style={{ whiteSpace: "nowrap" }}>Oct 2024</span>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <section className="np-dark" aria-labelledby="cta-title">
        <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <h2 id="cta-title" className="np-h2" style={{ maxWidth: "13em" }}>Ready to start your journey?</h2>
          <p className="np-body np-muted" style={{ maxWidth: "32em" }}>Take the first step with a free, 30-minute discovery call.</p>
          <Link to="/book" className="np-btn" style={{ marginTop: "8px" }}>Book a free discovery call</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
