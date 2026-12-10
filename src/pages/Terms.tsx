import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";

export default function Terms() {
  usePageTitle("Terms & Conditions | A New Path");
  useHeroMotion();

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <Header current="none" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">Legal</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "13em" }}>Terms & conditions</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>Last updated December 18, 2024</p>
        </div>
      </section>
      <main>
        <section aria-label="Terms & conditions">
          <div className="np-wrap np-sec" style={{ maxWidth: "880px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <p className="np-lead">Please read these terms and conditions carefully before using the A New Path, LLC website and services.</p>
            <div className="np-ghost" style={{ padding: "32px" }}>
              <p className="np-sm np-muted">[Carry over the full text from the current site, review it with Julie, and update the date before launch.]</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
