import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import { img } from "@/lib/assets";

export default function Coaching() {
  usePageTitle("Coaching | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <img className="np-hero-img" src={img("stones-path-begins.jpg")} alt="" style={{ objectPosition: "50% 60%" }} />
        <div className="np-hero-tint" aria-hidden="true" />
        <div className="np-scrim" aria-hidden="true" />
        <Header current="coaching" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">Ways to work together</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "13.5em" }}>Coaching for grief, loss & life’s transitions</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Life's most profound challenges can feel overwhelming, but you don't have to face them alone. Choose the path that fits where you are, or book a free call and we'll find it together.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", paddingTop: "8px" }}>
            <Link to="/book" className="np-btn">Book a free discovery call</Link>
            <a href="#compare" className="np-link">Compare options</a>
          </div>
        </div>
      </section>
      <main>
        <section id="compare" aria-labelledby="compare-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="compare-title" className="np-h2" style={{ flex: "1 1 380px" }}>Which path is right for you?</h2>
              <p className="np-body np-muted" style={{ flex: "1 1 420px", maxWidth: "32em" }}>
                Every path starts with a free 30-minute discovery call, so you never have to choose alone.
              </p>
            </div>
            <div className="np-table-box">
              <table className="np-table">
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "16%" }}>
                      <br />
                    </th>
                    <th scope="col" style={{ width: "28%" }}>Life transitions coaching</th>
                    <th scope="col" style={{ width: "28%" }}>Grief coaching</th>
                    <th scope="col" style={{ width: "28%" }}>Groups & organizations</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Best for</th>
                    <td>Job loss, career change, retirement, divorce, an empty nest, moving or caregiving</td>
                    <td>The death of a loved one, losses from the past, pet loss, or helping a child through loss</td>
                    <td>Senior communities, recovery programs, hospice organizations and workplaces</td>
                  </tr>
                  <tr>
                    <th scope="row">Approach</th>
                    <td>Accountability, goal-setting and new habits for what comes next</td>
                    <td>The Grief Recovery Method: evidence-based, step-by-step, with a clear start and end</td>
                    <td>Professionally facilitated groups designed around your participants</td>
                  </tr>
                  <tr>
                    <th scope="row">Length</th>
                    <td>4, 8 or 12 weeks</td>
                    <td>5 to 8 sessions</td>
                    <td>One-time workshops, short series or ongoing programs</td>
                  </tr>
                  <tr>
                    <th scope="row">Investment</th>
                    <td>$600 to $1,800</td>
                    <td>$500 to $800, handbook included</td>
                    <td>Tailored to your organization</td>
                  </tr>
                  <tr>
                    <th scope="row">Where</th>
                    <td>In person in Hanover, MA, or online</td>
                    <td>In person in Hanover, MA, or online</td>
                    <td>Across Massachusetts, or online</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="np-dark" aria-labelledby="paths-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            <h2 id="paths-title" className="np-h2">Explore each path</h2>
            <div className="np-grid" style={{ "--min": "300px", "--gap": "48px 40px" } as CSSProperties}>
              <Link to="/life-transitions-coaching" style={{ display: "flex", flexDirection: "column", gap: "18px", textDecoration: "none" }}>
                <img className="np-photo" src={img("dune-path.jpg")} alt="A sandy path through dune grass under a blue sky" style={{ aspectRatio: "4 / 3", objectPosition: "50% 70%" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "30px" }}>Life transitions coaching</span>
                {" "}
                <span className="np-sm np-muted">4, 8 or 12-week packages to help you find clarity, confidence and direction after change.</span>
                {" "}
                <span className="np-link" style={{ textDecoration: "underline" }}>See packages</span>
              </Link>
              {" "}
              <Link to="/grief-coaching" style={{ display: "flex", flexDirection: "column", gap: "18px", textDecoration: "none" }}>
                <img className="np-photo" src={img("path-forest.jpg")} alt="A winding wooden boardwalk through a green forest beside water" style={{ aspectRatio: "4 / 3", objectPosition: "50% 62%" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "30px" }}>Grief coaching</span>
                {" "}
                <span className="np-sm np-muted">Individual and group programs built on the evidence-based Grief Recovery Method.</span>
                {" "}
                <span className="np-link" style={{ textDecoration: "underline" }}>See programs</span>
              </Link>
              {" "}
              <Link to="/groups" style={{ display: "flex", flexDirection: "column", gap: "18px", textDecoration: "none" }}>
                <img className="np-photo" src={img("stones-sunset.jpg")} alt="Smooth stones stacked on a pebble beach at sunset" style={{ aspectRatio: "4 / 3", objectPosition: "50% 42%" }} />
                {" "}
                <span className="np-h4" style={{ fontSize: "30px" }}>Groups & organizations</span>
                {" "}
                <span className="np-sm np-muted">Facilitated support groups, workshops and staff trainings for the people you serve.</span>
                {" "}
                <span className="np-link" style={{ textDecoration: "underline" }}>Plan a group</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <section aria-labelledby="cta-title" style={{ background: "#F8F5EF" }}>
        <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <img src={img("submark.png")} alt="" style={{ width: "92px", height: "auto", display: "block" }} />
          <h2 id="cta-title" className="np-h2" style={{ maxWidth: "14em" }}>Not sure where to start?</h2>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            That's what the discovery call is for. In 30 minutes we'll talk about where you are and which path makes sense.
          </p>
          <Link to="/book" className="np-btn np-btn-ink" style={{ marginTop: "8px" }}>Book a free discovery call</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
