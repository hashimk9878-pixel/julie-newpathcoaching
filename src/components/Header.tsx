import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { img } from "@/lib/assets";

export type NavKey = "home" | "about" | "coaching" | "groups" | "events" | "resources" | "blog" | "contact" | "none";

const LINKS: { key: NavKey; label: string; to: string }[] = [
  { key: "about", label: "About", to: "/about" },
  { key: "coaching", label: "Coaching", to: "/coaching" },
  { key: "groups", label: "Groups", to: "/groups" },
  { key: "events", label: "Events", to: "/events" },
  { key: "resources", label: "Resources", to: "/resources" },
  { key: "blog", label: "Blog", to: "/blog" },
  { key: "contact", label: "Contact", to: "/contact" },
];

export default function Header({ current = "none" }: { current?: NavKey }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // close the phone menu whenever the page changes
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="np-site-header" style={{ background: "#F8F5EF", position: "relative", zIndex: 2, color: "#263D3E", borderBottom: "1px solid #DDD3C5" }}>
      <header className="np-wrap" style={{ paddingTop: "24px", paddingBottom: "24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
        <Link to="/" aria-label="A New Path Life and Grief Coaching, home" style={{ display: "flex", flex: "0 0 auto" }}>
          <img src={img("logo-horizontal.png")} alt="A New Path Life & Grief Coaching" style={{ height: "44px", width: "auto", display: "block" }} />
        </Link>
        <nav className="np-nav" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.key}
              to={l.to}
              aria-current={l.key === current ? "page" : undefined}
              style={{ textDecoration: l.key === current ? "underline" : "none", textUnderlineOffset: "10px", textDecorationThickness: "1px" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Link to="/book" className="np-btn np-btn-ink np-btn-sm np-head-cta">Book a free call</Link>
          <button
            type="button"
            className="np-menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </header>
      {open && (
        <nav id="mobile-menu" className="np-mobile-menu np-wrap" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.key} to={l.to} aria-current={l.key === current ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link to="/book" className="np-btn" style={{ marginTop: "12px", alignSelf: "flex-start" }}>Book a free call</Link>
        </nav>
      )}
    </div>
  );
}
