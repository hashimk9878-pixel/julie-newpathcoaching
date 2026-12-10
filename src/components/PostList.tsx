import type { CSSProperties } from "react";
import { TOPICS, type Post } from "@/data/posts";
import { img } from "@/lib/assets";

const topicLabel = (t: Post["topic"]) => TOPICS.find((x) => x.id === t)?.label ?? t;

/** Featured post first, the rest in a grid. Same layout as the placeholder cards on the blog page. */
export default function PostList({ posts }: { posts: Post[] }) {
  const [featured, ...rest] = posts;
  return (
    <>
      <article style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "center" }}>
        <img src={img(featured.image)} alt={featured.imageAlt} style={{ flex: "1.2 1 420px", aspectRatio: "16 / 10", objectFit: "cover", borderRadius: "6px", minWidth: 0 }} />
        <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <span className="np-label">{topicLabel(featured.topic)}</span>
          <h3 className="np-h3">{featured.title}</h3>
          <p className="np-sm np-muted">{featured.summary}</p>
          <span className="np-xs np-muted">{featured.date}, {featured.readMinutes} min read</span>
        </div>
      </article>
      {rest.length > 0 && (
        <div className="np-grid" style={{ "--min": "300px", "--gap": "32px" } as CSSProperties}>
          {rest.map((p) => (
            <article key={p.slug} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <img src={img(p.image)} alt={p.imageAlt} style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "cover", borderRadius: "6px" }} />
              <span className="np-label">{topicLabel(p.topic)}</span>
              <h3 className="np-h4">{p.title}</h3>
              <span className="np-xs np-muted">{p.date}, {p.readMinutes} min read</span>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
