import { Link } from "react-router-dom";
import { img } from "@/lib/assets";

export default function Footer() {
  return (
    <footer className="np-ocean">
      <div className="np-wrap" style={{ display: "flex", flexDirection: "column" }}>
        <div id="newsletter" className="np-line" style={{ display: "flex", flexWrap: "wrap", gap: "32px 80px", alignItems: "flex-end", padding: "96px 0 72px" }}>
          <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 className="np-h3">Subscribe to my mailing list</h2>
            <p className="np-sm np-muted">Hear about new workshops, groups and resources.</p>
          </div>
          <form aria-label="Mailing list signup" style={{ flex: "1.7 1 600px", display: "flex", flexWrap: "wrap", gap: "20px 28px", alignItems: "flex-end" }}>
            <label style={{ flex: "1 1 120px", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", fontWeight: "700", color: "#F8F5EF" }}>
              First name
              <input className="np-input-d" type="text" autoComplete="given-name" />
            </label>
            {" "}
            <label style={{ flex: "1 1 120px", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", fontWeight: "700", color: "#F8F5EF" }}>
              Last name
              <input className="np-input-d" type="text" autoComplete="family-name" />
            </label>
            {" "}
            <label style={{ flex: "1.5 1 170px", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", fontWeight: "700", color: "#F8F5EF" }}>
              Email
              <input className="np-input-d" type="email" autoComplete="email" />
            </label>
            {" "}
            <button type="button" className="np-btn" style={{ height: "52px", padding: "0 30px" }}>Sign up</button>
          </form>
        </div>
        <div className="np-line" style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "72px 0 64px" }}>
          <div style={{ flex: "1.6 1 360px", display: "flex", gap: "32px", alignItems: "flex-start" }}>
            <img src={img("submark-mist.png")} alt="A New Path Life & Grief Coaching" style={{ width: "104px", height: "auto", display: "block", flex: "0 0 auto" }} />
            <p className="np-sm np-muted" style={{ fontSize: "15px", maxWidth: "24em" }}>
              Julie Foster offers compassionate grief and life transition coaching, guiding people through challenging life changes with evidence-based strategies and personalized support, in person on the South Shore of Massachusetts and online.
            </p>
          </div>
          <nav aria-label="Coaching" style={{ flex: "1 1 190px", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px" }}>
            <h2 className="np-label" style={{ fontSize: "14px", paddingBottom: "4px" }}>Coaching</h2>
            <Link to="/coaching" style={{ textDecoration: "none" }}>All coaching options</Link>
            {" "}
            <Link to="/life-transitions-coaching" style={{ textDecoration: "none" }}>Life transitions coaching</Link>
            {" "}
            <Link to="/grief-coaching" style={{ textDecoration: "none" }}>Grief coaching</Link>
            {" "}
            <Link to="/groups" style={{ textDecoration: "none" }}>Groups & organizations</Link>
            {" "}
            <Link to="/book" style={{ textDecoration: "none" }}>Book a discovery call</Link>
          </nav>
          <nav aria-label="Explore" style={{ flex: "1 1 150px", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px" }}>
            <h2 className="np-label" style={{ fontSize: "14px", paddingBottom: "4px" }}>Explore</h2>
            <Link to="/about" style={{ textDecoration: "none" }}>About Julie</Link>
            {" "}
            <Link to="/events" style={{ textDecoration: "none" }}>Workshops & events</Link>
            {" "}
            <Link to="/resources" style={{ textDecoration: "none" }}>Resources</Link>
            {" "}
            <Link to="/blog" style={{ textDecoration: "none" }}>Blog</Link>
            {" "}
            <Link to="/gift-certificates" style={{ textDecoration: "none" }}>Gift certificates</Link>
          </nav>
          <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px" }}>
            <h2 className="np-label" style={{ fontSize: "14px", paddingBottom: "4px" }}>Contact</h2>
            <a href="mailto:julie@anewpathcoaching.com" style={{ textDecoration: "none" }}>julie@anewpathcoaching.com</a>
            {" "}
            <span style={{ color: "#F8F5EF" }}>Hanover, Massachusetts</span>
            {" "}
            <Link to="/contact" style={{ textDecoration: "none" }}>Send a message</Link>
          </div>
        </div>
        <div className="np-line" style={{ display: "flex", flexWrap: "wrap", gap: "12px 28px", justifyContent: "space-between", padding: "28px 0 40px", fontSize: "13px", color: "#F8F5EF" }}>
          <span>© 2026 A New Path Life & Grief Coaching</span>
          <div style={{ display: "flex", gap: "28px" }}>
            <Link to="/privacy-policy" style={{ textDecoration: "none" }}>Privacy policy</Link>
            <Link to="/terms" style={{ textDecoration: "none" }}>Terms & conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
