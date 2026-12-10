import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import "@/styles/home.css";
import { img } from "@/lib/assets";

export default function Home() {
  usePageTitle("A New Path | Life & Grief Coaching in Hanover, MA");
  useHeroMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const stonesRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);

  // One step at a time: the dotted path draws itself and the stones and steps arrive in turn, once, when the section scrolls into view.
  useEffect(() => {
    const path = pathRef.current;
    const stonesEl = stonesRef.current;
    const stepsEl = stepsRef.current;
    if (!path || !stonesEl || !stepsEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 760px)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const stones = stonesEl.querySelectorAll("[data-stone]");
    const steps = stepsEl.querySelectorAll("[data-step]");
    const len = path.getTotalLength();
    const trail = path.cloneNode(false) as SVGPathElement;
    trail.removeAttribute("stroke-dasharray");
    path.parentNode?.appendChild(trail);
    const ctx = gsap.context(() => {
      gsap.set(trail, { attr: { "stroke-dasharray": `${len} ${len}` }, strokeDashoffset: len });
      gsap.set(path, { opacity: 0.45 });
      gsap.set(stones, { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(steps, { opacity: 0, y: 22 });
      const tl = gsap.timeline({ paused: true });
      tl.to(trail, { strokeDashoffset: 0, duration: 3.2, ease: "power1.inOut" }, 0);
      [0.45, 1.6, 2.75].forEach((t, i) => {
        if (stones[i]) tl.to(stones[i], { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(2.2)" }, t);
        if (steps[i]) tl.to(steps[i], { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, t + 0.15);
      });
      ScrollTrigger.create({ trigger: stepsEl, start: "top 70%", once: true, onEnter: () => tl.play() });
    });
    return () => {
      ctx.revert();
      trail.remove();
    };
  }, []);

  return (
    <div style={{ minWidth: "320px", overflowX: "hidden" }}>
      <Header current="home" />
      <section data-hero aria-labelledby="hero-title" style={{ background: "#F8F5EF", position: "relative", zIndex: "1" }}>
        <div className="hp-wrap hp-hero-grid" style={{ paddingTop: "88px", paddingBottom: "72px" }}>
          <h1 id="hero-title" className="hp-serif" style={{ color: "#235B60", fontSize: "clamp(46px, 5.6vw, 82px)", lineHeight: "1.02", letterSpacing: "-0.015em", textWrap: "balance" }}>
            Helping you navigate grief, loss & life transitions, one step at a time.
          </h1>
          <div style={{ display: "flex", flexDirection: "column", gap: "30px", paddingBottom: "8px" }}>
            <p className="hp-muted" style={{ fontSize: "19px", lineHeight: "1.7", textWrap: "pretty" }}>
              Life's most profound challenges can feel overwhelming, but you don't have to face them alone. I'm Julie Foster, a certified grief recovery specialist and life coach, working with clients in Hanover, MA and online.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 30px", alignItems: "center" }}>
              <Link to="/book" id="book" className="np-btn">Book a free discovery call</Link>
              {" "}
              <Link to="/about" className="hp-link">Meet Julie</Link>
            </div>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div className="hp-horizon">
            <img src={img("hero-boardwalk.jpg")} alt="A weathered boardwalk through dune grass leading to the sea" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 74%", display: "block" }} />
          </div>
          <ul className="hp-trust" aria-label="Credentials">
            <li style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <img src={img("boss-2026-seal.png")} alt="Best of the South Shore 2026 seal" style={{ width: "50px", height: "50px", display: "block", flex: "0 0 auto" }} />
              <span>
                <strong style={{ display: "block", fontWeight: "800" }}>Best of the South Shore</strong>
                <span className="hp-muted">2026 winner</span>
              </span>
            </li>
            <li>
              <strong style={{ display: "block", fontWeight: "800" }}>Certified Grief Recovery Specialist</strong>
              <span className="hp-muted">Grief Recovery Institute</span>
            </li>
            <li>
              <strong style={{ display: "block", fontWeight: "800" }}>Certified Grief Educator</strong>
              <span className="hp-muted">Trained by David Kessler</span>
            </li>
            <li>
              <strong style={{ display: "block", fontWeight: "800" }}>In person or online</strong>
              <span className="hp-muted">Hanover, Massachusetts</span>
            </li>
          </ul>
        </div>
      </section>
      <main>
        <section id="about" aria-labelledby="about-title" style={{ background: "#F8F5EF" }}>
          <div className="hp-wrap" style={{ paddingTop: "200px", paddingBottom: "136px", display: "flex", flexWrap: "wrap-reverse", gap: "64px 104px", alignItems: "center" }}>
            <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: "28px" }}>
              <h2 id="about-title" className="hp-h2">Hi, I'm Julie.</h2>
              <p className="hp-serif" style={{ fontSize: "29px", lineHeight: "1.38", maxWidth: "24em", textWrap: "pretty" }}>
                I help adults who are struggling with grief and loss by providing safe places to process their emotions, be understood and figure out a way to move forward.
              </p>
              <p className="hp-muted" style={{ fontSize: "18px", lineHeight: "1.75", maxWidth: "36em", textWrap: "pretty" }}>
                My mission is to guide people through life's transitions, offering the support and tools they need to face change with confidence and clarity. I'm passionate about helping my clients embrace new beginnings and move forward on their own unique paths.
              </p>
              <ul style={{ listStyle: "none", padding: "8px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: "26px 40px" }}>
                <li style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: "2px 14px" }}>
                  <span aria-hidden="true" style={{ width: "16px", height: "11px", borderRadius: "50%", background: "#3B9AA0", marginTop: "6px" }} />
                  <strong style={{ fontSize: "16px", fontWeight: "700" }}>Master's in mental health counseling</strong>
                  <span />
                  <span className="hp-muted" style={{ fontSize: "15px", lineHeight: "1.55" }}>Bridgewater State University</span>
                </li>
                <li style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: "2px 14px" }}>
                  <span aria-hidden="true" style={{ width: "16px", height: "11px", borderRadius: "50%", background: "#E9C985", marginTop: "6px" }} />
                  <strong style={{ fontSize: "16px", fontWeight: "700" }}>Certified Grief Recovery Specialist</strong>
                  <span />
                  <span className="hp-muted" style={{ fontSize: "15px", lineHeight: "1.55" }}>Trained at the Grief Recovery Institute</span>
                </li>
                <li style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: "2px 14px" }}>
                  <span aria-hidden="true" style={{ width: "16px", height: "11px", borderRadius: "50%", background: "#E9C985", marginTop: "6px" }} />
                  <strong style={{ fontSize: "16px", fontWeight: "700" }}>Certified Grief Educator</strong>
                  <span />
                  <span className="hp-muted" style={{ fontSize: "15px", lineHeight: "1.55" }}>Trained by David Kessler</span>
                </li>
                <li style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: "2px 14px" }}>
                  <span aria-hidden="true" style={{ width: "16px", height: "11px", borderRadius: "50%", background: "#3B9AA0", marginTop: "6px" }} />
                  <strong style={{ fontSize: "16px", fontWeight: "700" }}>10+ years of experience</strong>
                  <span />
                  <span className="hp-muted" style={{ fontSize: "15px", lineHeight: "1.55" }}>Supporting people through grief and life transitions</span>
                </li>
              </ul>
              <Link to="/about" className="hp-link" style={{ alignSelf: "flex-start", marginTop: "4px" }}>More about Julie</Link>
            </div>
            <figure style={{ flex: "0 1 460px", position: "relative", padding: "0 0 28px 28px", boxSizing: "border-box" }}>
              <div aria-hidden="true" style={{ position: "absolute", left: "0", bottom: "0", width: "calc(100% - 28px)", height: "calc(100% - 28px)", borderRadius: "999px 999px 24px 24px", background: "#3B9AA0" }} />
              <img src={img("julie-portrait.jpg")} alt="Julie Foster smiling, arms folded, in a white sweater" style={{ position: "relative", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "50% 24%", borderRadius: "999px 999px 24px 24px", display: "block" }} />
            </figure>
          </div>
        </section>
        <section className="np-ocean hp-dome" aria-labelledby="alone-title" style={{ background: "#235B60", color: "#F8F5EF" }}>
          <div className="hp-wrap" style={{ paddingTop: "152px", paddingBottom: "128px", display: "flex", flexDirection: "column", gap: "64px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="alone-title" className="hp-h2" style={{ flex: "1 1 440px", maxWidth: "11em", color: "#F8F5EF" }}>You don't have to navigate this alone.</h2>
              <div style={{ flex: "1 1 420px", maxWidth: "520px", display: "flex", flexDirection: "column", gap: "26px", alignItems: "flex-start" }}>
                <p style={{ fontSize: "18px", lineHeight: "1.75", textWrap: "pretty" }}>
                  If your grief feels overwhelming, confusing or lonely, coaching gives you a safe, understanding space to process it, and practical tools to start moving forward again.
                </p>
                <Link to="/book" className="np-btn">Let's talk about it</Link>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: "800" }}>Grief coaching may be right for you if</h3>
              <ul style={{ listStyle: "none", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(330px, 100%), 1fr))", gap: "18px" }}>
                <li className="hp-serif" style={{ background: "#F8F5EF", color: "#263D3E", borderRadius: "20px", padding: "30px 32px 34px", fontSize: "25px", lineHeight: "1.32", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <span aria-hidden="true" style={{ width: "18px", height: "12px", borderRadius: "50%", background: "#3B9AA0" }} />
                  You've lost someone and feel like the world moved on, but you haven't.
                </li>
                <li className="hp-serif" style={{ background: "#F8F5EF", color: "#263D3E", borderRadius: "20px", padding: "30px 32px 34px", fontSize: "25px", lineHeight: "1.32", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <span aria-hidden="true" style={{ width: "18px", height: "12px", borderRadius: "50%", background: "#3B9AA0" }} />
                  <span>
                    You keep asking yourself,{" "}
                    <em>"Who am I now?"</em>
                  </span>
                </li>
                <li className="hp-serif" style={{ background: "#F8F5EF", color: "#263D3E", borderRadius: "20px", padding: "30px 32px 34px", fontSize: "25px", lineHeight: "1.32", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <span aria-hidden="true" style={{ width: "18px", height: "12px", borderRadius: "50%", background: "#3B9AA0" }} />
                  You feel you can't talk to anyone about your grief, because they won't understand.
                </li>
                <li className="hp-serif" style={{ background: "#F8F5EF", color: "#263D3E", borderRadius: "20px", padding: "30px 32px 34px", fontSize: "25px", lineHeight: "1.32", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <span aria-hidden="true" style={{ width: "18px", height: "12px", borderRadius: "50%", background: "#3B9AA0" }} />
                  You feel stuck in your grief years later and don't know how to move forward.
                </li>
                <li className="hp-serif" style={{ background: "#F8F5EF", color: "#263D3E", borderRadius: "20px", padding: "30px 32px 34px", fontSize: "25px", lineHeight: "1.32", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <span aria-hidden="true" style={{ width: "18px", height: "12px", borderRadius: "50%", background: "#3B9AA0" }} />
                  You don't need therapy, but you need someone who understands grief.
                </li>
                <li className="hp-serif" style={{ background: "#F8F5EF", color: "#263D3E", borderRadius: "20px", padding: "30px 32px 34px", fontSize: "25px", lineHeight: "1.32", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <span aria-hidden="true" style={{ width: "18px", height: "12px", borderRadius: "50%", background: "#3B9AA0" }} />
                  You're struggling with guilt, anger and regret, and want to be free of it.
                </li>
              </ul>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "center" }}>
              <h3 style={{ fontSize: "16px", fontWeight: "800" }}>Or life has changed shape around you</h3>
              <ul aria-label="Common life transitions" style={{ color: "#263D3E", listStyle: "none", padding: "0", display: "flex", flexWrap: "wrap", gap: "10px", fontSize: "15px", fontWeight: "600" }}>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>Job loss</li>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>Career change</li>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>Retirement</li>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>Empty nesting</li>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>Moving</li>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>Divorce</li>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>A relationship ending</li>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>Sudden health changes</li>
                <li style={{ padding: "10px 18px", background: "#F8F5EF", borderRadius: "999px" }}>Caregiving</li>
              </ul>
            </div>
          </div>
        </section>
        <section id="coaching" aria-labelledby="coaching-title" style={{ background: "#F8F5EF" }}>
          <div className="hp-wrap" style={{ paddingTop: "136px", paddingBottom: "136px", display: "flex", flexDirection: "column", gap: "64px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 96px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 id="coaching-title" className="hp-h2" style={{ flex: "1 1 420px" }}>Ways we can work together</h2>
              <p className="hp-muted" style={{ fontSize: "18px", lineHeight: "1.75", flex: "1 1 420px", maxWidth: "32em" }}>
                Whether you're facing a major life transition or navigating the complexities of grief, I offer personalized coaching to help you move forward with strength and clarity.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "56px 40px" }}>
              <article style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <img src={img("stones-path-begins.jpg")} alt="Black stones by the sea painted with the words: the path begins" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "50% 70%", borderRadius: "22px", display: "block", marginBottom: "10px" }} />
                <h3 className="hp-serif" style={{ fontSize: "36px", lineHeight: "1.1", color: "#235B60" }}>Life transitions coaching</h3>
                <p className="hp-muted" style={{ fontSize: "16px", lineHeight: "1.7", textWrap: "pretty" }}>
                  For job loss, retirement, divorce, an empty nest and the other changes that leave you unsure what comes next. Think of me as your accountability partner as you set new goals and build the habits to reach them.
                </p>
                <dl style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px", padding: "18px 0", borderTop: "1px solid #DDD3C5", borderBottom: "1px solid #DDD3C5", marginTop: "auto" }}>
                  <div>
                    <dt className="hp-muted" style={{ fontSize: "13px", fontWeight: "700" }}>Length</dt>
                    <dd className="hp-serif" style={{ fontSize: "23px", fontWeight: "600", marginTop: "2px" }}>4, 8 or 12 weeks</dd>
                  </div>
                  <div>
                    <dt className="hp-muted" style={{ fontSize: "13px", fontWeight: "700" }}>Investment</dt>
                    <dd className="hp-serif" style={{ fontSize: "23px", fontWeight: "600", marginTop: "2px" }}>From $600</dd>
                  </div>
                </dl>
                <Link to="/life-transitions-coaching" className="hp-link" style={{ alignSelf: "flex-start" }}>Explore life transitions coaching</Link>
              </article>
              <article style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <img src={img("path-forest.jpg")} alt="A winding wooden boardwalk through a green forest beside water" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "50% 60%", borderRadius: "22px", display: "block", marginBottom: "10px" }} />
                <h3 className="hp-serif" style={{ fontSize: "36px", lineHeight: "1.1", color: "#235B60" }}>Grief coaching</h3>
                <p className="hp-muted" style={{ fontSize: "16px", lineHeight: "1.7", textWrap: "pretty" }}>
                  Built on the Grief Recovery Method, an evidence-based, step-by-step program with a clear start and end. Individual and small-group programs, plus support for helping children with loss and for pet loss.
                </p>
                <dl style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px", padding: "18px 0", borderTop: "1px solid #DDD3C5", borderBottom: "1px solid #DDD3C5", marginTop: "auto" }}>
                  <div>
                    <dt className="hp-muted" style={{ fontSize: "13px", fontWeight: "700" }}>Length</dt>
                    <dd className="hp-serif" style={{ fontSize: "23px", fontWeight: "600", marginTop: "2px" }}>5 to 8 sessions</dd>
                  </div>
                  <div>
                    <dt className="hp-muted" style={{ fontSize: "13px", fontWeight: "700" }}>Investment</dt>
                    <dd className="hp-serif" style={{ fontSize: "23px", fontWeight: "600", marginTop: "2px" }}>From $500</dd>
                  </div>
                </dl>
                <Link to="/grief-coaching" className="hp-link" style={{ alignSelf: "flex-start" }}>Explore grief coaching</Link>
              </article>
              <article style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <img src={img("stones-sunset.jpg")} alt="Smooth stones stacked on a pebble beach at sunset" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "50% 45%", borderRadius: "22px", display: "block", marginBottom: "10px" }} />
                <h3 className="hp-serif" style={{ fontSize: "36px", lineHeight: "1.1", color: "#235B60" }}>Groups & organizations</h3>
                <p className="hp-muted" style={{ fontSize: "16px", lineHeight: "1.7", textWrap: "pretty" }}>
                  Professionally facilitated groups for senior communities, recovery programs, hospice organizations and workplaces, designed around the needs of the people you serve.
                </p>
                <dl style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px", padding: "18px 0", borderTop: "1px solid #DDD3C5", borderBottom: "1px solid #DDD3C5", marginTop: "auto" }}>
                  <div>
                    <dt className="hp-muted" style={{ fontSize: "13px", fontWeight: "700" }}>Format</dt>
                    <dd className="hp-serif" style={{ fontSize: "23px", fontWeight: "600", marginTop: "2px" }}>Group sessions</dd>
                  </div>
                  <div>
                    <dt className="hp-muted" style={{ fontSize: "13px", fontWeight: "700" }}>Investment</dt>
                    <dd className="hp-serif" style={{ fontSize: "23px", fontWeight: "600", marginTop: "2px" }}>Tailored to you</dd>
                  </div>
                </dl>
                <Link to="/groups" className="hp-link" style={{ alignSelf: "flex-start" }}>Plan a group with Julie</Link>
              </article>
            </div>
          </div>
        </section>
        <section id="steps" ref={sectionRef} className="np-dark hp-dome" aria-labelledby="steps-title" style={{ background: "#3B9AA0", color: "#16292A" }}>
          <div className="hp-wrap" style={{ paddingTop: "152px", paddingBottom: "136px", display: "flex", flexDirection: "column", gap: "32px", alignItems: "center" }}>
            <h2 id="steps-title" className="hp-h2" style={{ color: "#F8F5EF", textAlign: "center" }}>One step at a time</h2>
            <p style={{ fontSize: "18px", lineHeight: "1.75", maxWidth: "34em", textAlign: "center", textWrap: "pretty" }}>
              I've guided many people who find themselves on unfamiliar paths. Together, we'll create a roadmap that leads to a future filled with hope, resilience and possibility.
            </p>
            <div className="hp-steps" style={{ marginTop: "24px" }}>
              <svg aria-hidden="true" viewBox="0 0 1000 900" preserveAspectRatio="xMidYMid meet">
                <path ref={pathRef} d="M520 -30 C520 60 300 40 300 150 C300 300 700 300 700 450 C700 600 300 600 300 750 C300 840 420 880 500 950" fill="none" stroke="#E9C985" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" />
              </svg>
              <div ref={stonesRef} aria-hidden="true">
                <span className="hp-stone" data-stone="1" style={{ left: "30%", top: "16.667%" }}>1</span>
                {" "}
                <span className="hp-stone" data-stone="2" style={{ left: "70%", top: "50%" }}>2</span>
                {" "}
                <span className="hp-stone" data-stone="3" style={{ left: "30%", top: "83.333%" }}>3</span>
              </div>
              <ol ref={stepsRef} style={{ listStyle: "none", padding: "0", margin: "0" }}>
                <li className="hp-step" data-step="1" style={{ left: "calc(30% + 88px)", top: "0" }}>
                  <span className="hp-step-n hp-stone" aria-hidden="true" style={{ position: "static", margin: "0 0 6px", width: "72px", height: "50px", fontSize: "28px" }}>
                    1
                  </span>
                  <h3 className="hp-serif" style={{ color: "#F8F5EF", fontSize: "36px", lineHeight: "1.1" }}>Book a free discovery call</h3>
                  <p style={{ fontSize: "17px", lineHeight: "1.7", maxWidth: "24em" }}>
                    A complimentary 30-minute virtual session to get acquainted and see if coaching is a good match for you.
                  </p>
                </li>
                <li className="hp-step" data-step="2" style={{ right: "calc(30% + 88px)", top: "33.333%", textAlign: "right", alignItems: "flex-end" }}>
                  <span className="hp-step-n hp-stone" aria-hidden="true" style={{ position: "static", margin: "0 0 6px", width: "72px", height: "50px", fontSize: "28px" }}>
                    2
                  </span>
                  <h3 className="hp-serif" style={{ color: "#F8F5EF", fontSize: "36px", lineHeight: "1.1" }}>Choose your path</h3>
                  <p style={{ fontSize: "17px", lineHeight: "1.7", maxWidth: "24em" }}>
                    A 4, 8 or 12-week life transitions package or a Grief Recovery Method program, personalized to where you are now.
                  </p>
                </li>
                <li className="hp-step" data-step="3" style={{ left: "calc(30% + 88px)", top: "66.667%" }}>
                  <span className="hp-step-n hp-stone" aria-hidden="true" style={{ position: "static", margin: "0 0 6px", width: "72px", height: "50px", fontSize: "28px" }}>
                    3
                  </span>
                  <h3 className="hp-serif" style={{ color: "#F8F5EF", fontSize: "36px", lineHeight: "1.1" }}>Walk it together</h3>
                  <p style={{ fontSize: "17px", lineHeight: "1.7", maxWidth: "24em" }}>
                    Sessions in person or online, with email or text check-ins between them to keep you moving forward.
                  </p>
                </li>
              </ol>
            </div>
            <Link to="/book" className="np-btn" style={{ marginTop: "32px" }}>Take the first step</Link>
          </div>
        </section>
        <section aria-label="Julie's promise" style={{ background: "#F8F5EF" }}>
          <figure className="hp-wrap" style={{ paddingTop: "136px", paddingBottom: "136px", display: "flex", flexDirection: "column", alignItems: "center", gap: "30px", textAlign: "center", maxWidth: "1080px" }}>
            <img src={img("submark.png")} alt="" style={{ width: "132px", height: "auto", display: "block" }} />
            <blockquote className="hp-serif" style={{ color: "#235B60", fontStyle: "italic", fontSize: "clamp(36px, 4.2vw, 60px)", lineHeight: "1.14", textWrap: "balance" }}>
              "Even after profound loss, a new path forward is possible."
            </blockquote>
            <figcaption className="hp-muted" style={{ fontSize: "16px" }}>
              <strong style={{ color: "#263D3E" }}>Julie Foster</strong>
              , founder of A New Path
            </figcaption>
          </figure>
        </section>
        <section aria-labelledby="media-title" style={{ background: "#E7DED2" }}>
          <div className="hp-wrap" style={{ paddingTop: "120px", paddingBottom: "120px", display: "flex", flexDirection: "column", gap: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 80px", alignItems: "center", justifyContent: "space-between" }}>
              <h2 id="media-title" className="hp-h2">In the media</h2>
              <div style={{ display: "flex", alignItems: "center", gap: "22px", maxWidth: "470px" }}>
                <img src={img("boss-2026-seal.png")} alt="Best of the South Shore 2026 seal" style={{ width: "96px", height: "96px", display: "block", flex: "0 0 auto" }} />
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  <strong className="hp-serif" style={{ color: "#235B60", display: "block", fontSize: "26px", fontWeight: "600", lineHeight: "1.2" }}>
                    Best of the South Shore, 2026
                  </strong>
                  <span className="hp-muted">A winner in South Shore Home, Life & Style's 2026 BOSS awards, voted on by readers.</span>
                </p>
              </div>
            </div>
            <ul style={{ listStyle: "none", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(330px, 100%), 1fr))", gap: "0 40px" }}>
              <li style={{ padding: "26px 0 30px", borderTop: "1px solid #CBBEAC", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="hp-muted" style={{ fontSize: "14px", fontWeight: "700" }}>The Massachusetts Business Network Podcast</span>
                <a href="#media" className="hp-serif" style={{ fontSize: "25px", fontWeight: "600", lineHeight: "1.25", textDecoration: "none" }}>
                  Navigating Grief at Work: Offering Support & Working Through Loss
                </a>
                <span className="hp-muted" style={{ fontSize: "14px" }}>Sep 2026</span>
              </li>
              <li style={{ padding: "26px 0 30px", borderTop: "1px solid #CBBEAC", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="hp-muted" style={{ fontSize: "14px", fontWeight: "700" }}>South Shore Home, Life & Style</span>
                <a href="#media" className="hp-serif" style={{ fontSize: "25px", fontWeight: "600", lineHeight: "1.25", textDecoration: "none" }}>
                  Empowering Women issue
                </a>
                <span className="hp-muted" style={{ fontSize: "14px" }}>Sep 2026</span>
              </li>
              <li style={{ padding: "26px 0 30px", borderTop: "1px solid #CBBEAC", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="hp-muted" style={{ fontSize: "14px", fontWeight: "700" }}>VOICES Newsletter</span>
                <a href="#media" className="hp-serif" style={{ fontSize: "25px", fontWeight: "600", lineHeight: "1.25", textDecoration: "none" }}>
                  Grief Coach Navigates Loss of Mother
                </a>
                <span className="hp-muted" style={{ fontSize: "14px" }}>Sep 2025</span>
              </li>
              <li style={{ padding: "26px 0 30px", borderTop: "1px solid #CBBEAC", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="hp-muted" style={{ fontSize: "14px", fontWeight: "700" }}>Simple Healthy Life Podcast</span>
                <a href="#media" className="hp-serif" style={{ fontSize: "25px", fontWeight: "600", lineHeight: "1.25", textDecoration: "none" }}>
                  What We Get Wrong About Grief
                </a>
                <span className="hp-muted" style={{ fontSize: "14px" }}>Apr 2025</span>
              </li>
              <li style={{ padding: "26px 0 30px", borderTop: "1px solid #CBBEAC", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="hp-muted" style={{ fontSize: "14px", fontWeight: "700" }}>Born to Coach Alumni Podcast</span>
                <a href="#media" className="hp-serif" style={{ fontSize: "25px", fontWeight: "600", lineHeight: "1.25", textDecoration: "none" }}>
                  Coaching Clients Through Grief with Julie Foster
                </a>
                <span className="hp-muted" style={{ fontSize: "14px" }}>Dec 2024</span>
              </li>
              <li style={{ padding: "26px 0 30px", borderTop: "1px solid #CBBEAC", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="hp-muted" style={{ fontSize: "14px", fontWeight: "700" }}>Keohane Funeral Home Newsletter</span>
                <a href="#media" className="hp-serif" style={{ fontSize: "25px", fontWeight: "600", lineHeight: "1.25", textDecoration: "none" }}>
                  Grief Recovery Specialist Spotlight
                </a>
                <span className="hp-muted" style={{ fontSize: "14px" }}>Oct 2024</span>
              </li>
            </ul>
          </div>
        </section>
        <section aria-label="Workshops and gift certificates" style={{ background: "#F8F5EF" }}>
          <div className="hp-wrap" style={{ paddingTop: "120px", paddingBottom: "120px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "28px" }}>
            <div className="np-ocean hp-panel" style={{ borderRadius: "28px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
              <h2 className="hp-serif" style={{ fontSize: "44px", lineHeight: "1.08", color: "#F8F5EF" }}>Workshops & support groups</h2>
              <p style={{ fontSize: "17px", lineHeight: "1.75", maxWidth: "30em", textWrap: "pretty" }}>
                I facilitate grief support groups and educational workshops throughout Massachusetts, for Councils on Aging, Elder Services agencies, senior living communities and hospice organizations.
              </p>
              <Link to="/events" className="np-btn" style={{ marginTop: "auto" }}>See upcoming events</Link>
            </div>
            <div className="np-dark hp-panel" style={{ borderRadius: "28px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
              <h2 className="hp-serif" style={{ fontSize: "44px", lineHeight: "1.08", color: "#F8F5EF" }}>Give the gift of support</h2>
              <p style={{ fontSize: "17px", lineHeight: "1.75", maxWidth: "30em", textWrap: "pretty" }}>
                A gift certificate for one hour of personalized grief or life transitions coaching, for someone going through one of life's most difficult seasons.
              </p>
              <Link to="/gift-certificates" className="np-btn" style={{ marginTop: "auto" }}>Buy a gift certificate</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
