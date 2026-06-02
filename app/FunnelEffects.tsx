"use client";

import { useEffect, useRef } from "react";

/* Client-side conversion polish: a top scroll-progress bar, a sticky bottom
   CTA that rises into view once you scroll past the hero, and reveal-on-scroll
   for the sections below the fold. The reveal is flash-safe: we only hide
   elements that are already below the viewport at mount, so above-fold content
   never blinks. */
export default function FunnelEffects() {
  const fillRef = useRef<HTMLSpanElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    const sticky = stickyRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The journey spine fills as you scroll, and each node lights when the fill
    // reaches it. We pre-measure each node's fractional position along the spine.
    const journey = document.querySelector<HTMLElement>(".journey");
    const jnodes = journey
      ? Array.from(journey.querySelectorAll<HTMLElement>(".jstep-node"))
      : [];
    let nodeFr: number[] = [];
    const measureNodes = () => {
      if (!journey) return;
      const jr = journey.getBoundingClientRect();
      const trackH = journey.offsetHeight - 16; // spine runs top:8 → bottom:8
      nodeFr = jnodes.map((n) => {
        const r = n.getBoundingClientRect();
        const center = r.top - jr.top + r.height / 2 - 8;
        return trackH > 0 ? Math.min(1, Math.max(0, center / trackH)) : 1;
      });
    };

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      if (fill) fill.style.width = pct + "%";
      if (sticky) sticky.classList.toggle("show", doc.scrollTop > window.innerHeight * 0.9);

      if (journey && journey.classList.contains("armed")) {
        const jr = journey.getBoundingClientRect();
        const refLine = window.innerHeight * 0.62; // fill tracks this line down the page
        let p = (refLine - jr.top) / journey.offsetHeight;
        p = Math.min(1, Math.max(0, p));
        journey.style.setProperty("--fill", p.toFixed(4));
        for (let i = 0; i < jnodes.length; i++) {
          const on = p >= (nodeFr[i] ?? 1) - 0.004;
          jnodes[i].classList.toggle("lit", on);
          jnodes[i].closest(".jstep")?.classList.toggle("active", on);
        }
      }
    };

    // rAF-throttle so rapid scroll events coalesce to one layout read per frame.
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };
    const onResize = () => {
      measureNodes();
      update();
    };

    // Count-up: when a section arrives, animate any stat numbers from 0 to their
    // target (C7, "count-ups reward arrival"). The real value stays in the HTML as
    // a fallback, so without JS / with reduced motion the numbers just show.
    const runCountUp = (root: HTMLElement) => {
      root.querySelectorAll<HTMLElement>(".stat-number[data-count]").forEach((el) => {
        if (el.dataset.counted) return;
        el.dataset.counted = "1";
        const target = Number(el.getAttribute("data-count")) || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const dur = 1400;
        let startTs = 0;
        const tick = (now: number) => {
          if (!startTs) startTs = now;
          const t = Math.min(1, (now - startTs) / dur);
          const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
          el.textContent = Math.round(target * eased) + suffix;
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = target + suffix;
        };
        requestAnimationFrame(tick);
      });
    };

    let io: IntersectionObserver | null = null;
    if (!reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              runCountUp(entry.target as HTMLElement);
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll<HTMLElement>(".section").forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.85) {
          el.classList.add("reveal");
          io!.observe(el);
        }
      });
    }

    // Arm the scroll-driven spine only when we can actually drive it; otherwise
    // CSS leaves the journey full + lit (fail-open).
    if (!reduce && journey) {
      journey.classList.add("armed");
      measureNodes();
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      io?.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={fillRef} />
      </div>

      <div className="sticky-cta" ref={stickyRef}>
        <div className="sticky-cta-inner">
          <div className="sticky-cta-text">
            <span className="sticky-cta-lead">7 qualified leads in 7&nbsp;days</span>
            <span className="sticky-cta-sub">Founder-built ads, 100% refund if we miss, ₹97 to apply</span>
          </div>
          <a className="cta sticky-cta-btn" href="#apply" role="button">
            <span className="cta-label">Apply now</span>
            <span className="cta-arrow" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h11M11 5.5L15.5 10 11 14.5"/></svg>
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
