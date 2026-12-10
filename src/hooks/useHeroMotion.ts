import { useEffect } from "react";
import gsap from "gsap";

/**
 * Entrance for the page hero (once, on page load):
 * - the words rise in, one after another
 * - photo heroes ease out of a slow zoom
 * - the path drawings draw themselves, the stepping stones pop in, then drift gently
 * - side pictures (Julie's portrait, the gift card) slide in
 * Skipped entirely when the visitor has reduced motion turned on.
 */
export function useHeroMotion() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero], .np-hero");
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(hero);
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // background photo: slow settle from a gentle zoom
      const photo = q(".np-hero-img, .hp-horizon img");
      if (photo.length) tl.fromTo(photo, { scale: 1.14 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0);

      // words: eyebrow, heading, then everything that follows the heading
      const words = q(".np-eyebrow, h1, h1 ~ p, h1 ~ div");
      tl.from(words, { y: 28, opacity: 0, duration: 0.9, stagger: 0.12, clearProps: "transform,opacity" }, 0.1);

      // side picture or card
      const side = q("figure");
      if (side.length) tl.from(side, { x: 48, opacity: 0, duration: 1.1, clearProps: "transform,opacity" }, 0.35);

      // home: the domed beach photo rises, then the credentials card
      const horizon = q(".hp-horizon");
      if (horizon.length) tl.from(horizon, { y: 70, opacity: 0, duration: 1.3, clearProps: "transform,opacity" }, 0.3);
      const trust = q(".hp-trust");
      if (trust.length) tl.from(trust, { y: 40, opacity: 0, duration: 0.9, clearProps: "transform,opacity" }, 0.9);

      // path drawings: solid lines draw themselves, dotted ones fade in
      const deco = q(".np-hero-deco");
      if (deco.length) {
        const paths = q(".np-hero-deco path, .np-hero-deco circle[stroke-dasharray]");
        paths.forEach((el, i) => {
          const shape = el as unknown as SVGGeometryElement;
          const dotted = shape.getAttribute("stroke-dasharray");
          const len = typeof shape.getTotalLength === "function" ? shape.getTotalLength() : 0;
          if (dotted || !len) {
            tl.from(shape, { opacity: 0, duration: 0.8 }, 1.3 + i * 0.1);
          } else {
            tl.fromTo(shape, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.9, ease: "power2.inOut" }, 0.35 + i * 0.18);
          }
        });
        const stones = q(".np-hero-deco ellipse");
        tl.from(stones, { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.65, ease: "back.out(2.2)", stagger: 0.2 }, 0.95);
        tl.add(() => {
          stones.forEach((s, i) => {
            gsap.to(s, { y: i % 2 ? 4 : -4, duration: 2.4 + i * 0.35, ease: "sine.inOut", yoyo: true, repeat: -1 });
          });
        });
      }
    }, hero);

    return () => ctx.revert();
  }, []);
}
