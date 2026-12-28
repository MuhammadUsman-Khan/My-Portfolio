"use client";

import { useEffect } from "react";

/*
  All scroll animation lives here, so the sections themselves stay plain HTML.
  GSAP loads once the browser is idle, which keeps the first load fast. Pinning
  is done in CSS (globals.css), so nothing shifts when this arrives.
*/
async function start() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);

  const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Example call: the sound wave plays while the call is on screen.
    ScrollTrigger.create({
      trigger: "[data-call]",
      start: "top 80%",
      end: "bottom top",
      toggleClass: "playing",
    });

    // Hackathons: the line draws down and fills each marker as it passes.
    gsap.from("[data-line]", {
      scaleY: 0,
      ease: "none",
      scrollTrigger: { trigger: "[data-list]", start: "top 60%", end: "bottom 60%", scrub: 0.3 },
    });
    all("[data-marker]").forEach((marker) => {
      gsap.from(marker, {
        backgroundColor: "#2d3134",
        duration: 0.2,
        scrollTrigger: { trigger: marker, start: "center 60%", toggleActions: "play none none reverse" },
      });
    });

    // About: words darken one by one. 0.6 is the faintest that meets 3:1
    // contrast, and it ends before a menu link lands on the section.
    gsap.from("[data-word]", {
      opacity: 0.6,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: "#about", start: "top 65%", end: "top 14%", scrub: 0.3 },
    });

    // Contact: the heading rises into place, echoing the hero.
    gsap.from("[data-rise]", {
      yPercent: 110,
      duration: 0.9,
      ease: "expo.out",
      scrollTrigger: { trigger: "#contact", start: "top 70%" },
    });
  });

  // Hero: the orange block grows until it fills the screen.
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    const hero = document.querySelector<HTMLElement>("[data-hero]")!;
    const block = hero.querySelector<HTMLElement>("[data-block]")!;
    const blockInset = () => {
      const h = hero.getBoundingClientRect();
      const b = block.getBoundingClientRect();
      return `inset(${b.top - h.top}px ${h.right - b.right}px ${h.bottom - b.bottom}px ${b.left - h.left}px)`;
    };
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#top",
          start: "top top+=72",
          end: "bottom bottom",
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      })
      .set("[data-flood]", { visibility: "visible" }, 0.001)
      .to("[data-block-content]", { autoAlpha: 0, duration: 0.25 }, 0)
      .fromTo(
        "[data-flood]",
        { clipPath: blockInset },
        { clipPath: "inset(0px 0px 0px 0px)", duration: 1, ease: "power2.in" },
        0,
      );
  });

  // Projects: each visual rises into place, and a covered panel eases back.
  mm.add(
    "(min-width: 1024px) and (min-height: 780px) and (prefers-reduced-motion: no-preference), (min-width: 1280px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
    () => {
      const stages = all("[data-stage]");
      stages.forEach((stage, i) => {
        // Sticky panels move, so measure from their slots, which don't.
        const during = (slot: HTMLElement) => ({
          trigger: slot,
          start: "top bottom",
          end: "top top+=72",
          scrub: 0.3,
        });
        gsap.from(stage.querySelector("[data-visual]"), {
          yPercent: 35,
          ease: "none",
          scrollTrigger: during(stage.parentElement!),
        });
        const next = stages[i + 1]?.parentElement;
        if (next) {
          gsap.to(stage.querySelector("[data-inner]"), {
            scale: 0.92,
            yPercent: -6,
            ease: "none",
            scrollTrigger: during(next),
          });
        }
      });
    },
  );

  return () => mm.revert();
}

export function Motion() {
  useEffect(() => {
    let stopped = false;
    let revert: (() => void) | undefined;
    const run = () =>
      start().then((undo) => {
        if (stopped) undo();
        else revert = undo;
      });

    // Safari has no requestIdleCallback.
    const idle = typeof window.requestIdleCallback === "function";
    const id = idle ? window.requestIdleCallback(run, { timeout: 1500 }) : window.setTimeout(run, 300);

    return () => {
      stopped = true;
      if (idle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      revert?.();
    };
  }, []);

  return null;
}
