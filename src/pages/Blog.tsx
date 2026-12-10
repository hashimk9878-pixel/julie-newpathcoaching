import type { CSSProperties } from "react";
import { useState } from "react";
import PostList from "@/components/PostList";
import { posts, TOPICS, type Topic } from "@/data/posts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";

export default function Blog() {
  usePageTitle("Blog | A New Path");
  useHeroMotion();
  const [topic, setTopic] = useState<Topic>("all");
  const visible = posts.filter((p) => topic === "all" || p.topic === topic);

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <section className="np-dark np-hero" aria-labelledby="page-title">
        <svg className="np-hide-sm np-hero-deco" aria-hidden="true" viewBox="0 0 600 400" style={{ position: "absolute", right: "40px", bottom: "26px", width: "600px", height: "auto", display: "block", overflow: "visible" }}>
          <defs>
            <linearGradient id="dg-blog" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#F8F5EF" />
              <stop offset="1" stopColor="#E9C985" />
            </linearGradient>
          </defs>
          <g transform="rotate(-28 300 200)">
            <path d="M-20 210 C40 210 80 186 140 186 S250 222 310 222 S430 178 490 178 S580 204 620 200" fill="none" stroke="url(#dg-blog)" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="140" cy="186" rx="20" ry="14" fill="#F8F5EF" transform="rotate(0 140 186)" />
            <ellipse cx="310" cy="222" rx="22" ry="15" fill="#235B60" transform="rotate(4 310 222)" />
            <ellipse cx="490" cy="178" rx="20" ry="14" fill="#E9C985" transform="rotate(-4 490 178)" />
          </g>
        </svg>
        <Header current="blog" />
        <div className="np-wrap np-hero-body">
          <p className="np-eyebrow">The blog</p>
          <h1 id="page-title" className="np-hero-t" style={{ maxWidth: "12em" }}>Notes on grief & new beginnings</h1>
          <p className="np-body np-muted" style={{ maxWidth: "34em" }}>
            Reflections, practical tools and resources from Julie Foster for navigating grief, loss and life’s transitions.
          </p>
        </div>
      </section>
      <main>
        <section aria-labelledby="posts-title">
          <div className="np-wrap np-sec" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 40px", alignItems: "center", justifyContent: "space-between" }}>
              <h2 id="posts-title" className="np-h3">Latest posts</h2>
              <div role="group" aria-label="Filter posts by topic" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {TOPICS.map((t) => (
                  <button key={t.id} type="button" className="np-pill" aria-pressed={t.id === topic} onClick={() => setTopic(t.id)}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            {visible.length === 0 ? (
              <>
                <p className="np-body np-muted">The first posts are on their way. This is how they’ll appear.</p>
                <article className="np-ghost" style={{ padding: "24px", display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "center" }}>
                  <div data-picture-slot="" style={{ flex: "1.2 1 420px", aspectRatio: "16 / 10", background: "#E7DED2", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", color: "#4F6162" }}>
                    Featured post image
                  </div>
                  <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <span className="np-label">[Category]</span>
                    <h3 className="np-h3">[Featured post title]</h3>
                    <p className="np-sm np-muted">[A two-line summary of the post, written to help the reader decide if it's for them.]</p>
                    <span className="np-xs np-muted">[Date], [5] min read</span>
                  </div>
                </article>
                <div className="np-grid" style={{ "--min": "300px", "--gap": "32px" } as CSSProperties}>
                  <article className="np-ghost" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div data-picture-slot="" style={{ width: "100%", aspectRatio: "3 / 2", background: "#E7DED2", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", color: "#4F6162" }}>
                      Post image
                    </div>
                    <span className="np-label">[Category]</span>
                    <h3 className="np-h4">[Post title]</h3>
                    <span className="np-xs np-muted">[Date], [4] min read</span>
                  </article>
                  <article className="np-ghost" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div data-picture-slot="" style={{ width: "100%", aspectRatio: "3 / 2", background: "#E7DED2", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", color: "#4F6162" }}>
                      Post image
                    </div>
                    <span className="np-label">[Category]</span>
                    <h3 className="np-h4">[Post title]</h3>
                    <span className="np-xs np-muted">[Date], [4] min read</span>
                  </article>
                  <article className="np-ghost" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div data-picture-slot="" style={{ width: "100%", aspectRatio: "3 / 2", background: "#E7DED2", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", color: "#4F6162" }}>
                      Post image
                    </div>
                    <span className="np-label">[Category]</span>
                    <h3 className="np-h4">[Post title]</h3>
                    <span className="np-xs np-muted">[Date], [4] min read</span>
                  </article>
                </div>
              </>
            ) : (
              <PostList posts={visible} />
            )}
          </div>
        </section>
      </main>
      <section className="np-dark" aria-labelledby="cta-title">
        <div className="np-wrap np-sec" style={{ display: "flex", flexWrap: "wrap", gap: "32px 96px", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 id="cta-title" className="np-h2" style={{ maxWidth: "12em" }}>Get new posts in your inbox</h2>
            <p className="np-body np-muted" style={{ maxWidth: "30em" }}>Subscribe to the mailing list for new posts, workshops and resources.</p>
          </div>
          <a href="#newsletter" className="np-btn">Subscribe</a>
        </div>
      </section>
      <Footer />
    </div>
  );
}
