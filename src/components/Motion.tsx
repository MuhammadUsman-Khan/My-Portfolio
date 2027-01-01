"use client";

import { useEffect } from "react";

/*
  All scroll animation lives here, so the sections themselves stay plain HTML.
  GSAP loads once the browser is idle, which keeps the first load fast. Pinning
  is done in CSS (globals.css), so nothing shifts when this arrives.
*/
async function start() {
  const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("gsap/SplitText"),
    document.fonts.ready,
  ]);
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
  // Entrances only apply to things still below the screen, so nothing that
  // someone is already reading disappears when this file arrives.
  const below = (selector: string) =>
    all(selector).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Section titles: words rise out of a hidden edge, then the split is undone.
    below("[data-title]").forEach((title) => {
      const split = SplitText.create(title, { type: "words", mask: "words" });
      // room for descenders and tight letter spacing, without moving the text
      gsap.set(split.masks, { padding: "0.1em 0.1em 0.25em", margin: "-0.1em -0.1em -0.25em" });
      gsap.from(split.words, {
        yPercent: 130,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.07,
        scrollTrigger: { trigger: title, start: "top 88%", once: true },
        onComplete: () => split.revert(),
      });
    });

    // Rows: the line draws across, then the content settles under it.
    below("[data-row]").forEach((row) => {
      gsap
        .timeline({ scrollTrigger: { trigger: row, start: "top 90%", once: true } })
        .fromTo(row, { "--rule": 0 }, { "--rule": 1, duration: 1.4, ease: "expo.out" })
        .from(
          row.children,
          { y: 36, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.1, clearProps: "all" },
          0.1,
        );
    });

    // Pictures: uncovered from top to bottom.
    below("[data-picture]").forEach((picture) => {
      gsap.fromTo(
        picture,
        { clipPath: "inset(0% 0% 100% 0% round 6px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 6px)",
          duration: 1.2,
          ease: "power3.inOut",
          clearProps: "clipPath",
          // measured from the box around it, since the picture itself starts covered
          scrollTrigger: { trigger: picture.parentElement, start: "top 92%", once: true },
        },
      );
    });

    // Selected work: each project's details follow its panel in.
    below("[data-copy]").forEach((copy) => {
      gsap.from(copy.querySelectorAll("dt, dd, a"), {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.06,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: copy.closest(".slot"), start: "top 45%", once: true },
      });
    });

    // More projects: both rows glide in from the side.
    below("[data-slide]").forEach((row) => {
      gsap.from(row, {
        xPercent: 18,
        duration: 1.3,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: row, start: "top 95%", once: true },
      });
    });

    // Open source: the numbers count up.
    below("[data-count]").forEach((el) => {
      const total = Number(el.textContent);
      const count = { value: 0 };
      gsap.to(count, {
        value: total,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = String(Math.round(count.value));
        },
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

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
      scrollTrigger: { trigger: "[data-list]", start: "top 60%", end: "bottom 60%", scrub: 1 },
    });
    all("[data-marker]").forEach((marker) => {
      gsap.from(marker, {
        backgroundColor: "#2d3134",
        duration: 0.4,
        scrollTrigger: { trigger: marker, start: "center 60%", toggleActions: "play none none reverse" },
      });
    });

    below("[data-entry]").forEach((entry) => {
      gsap.from(entry.querySelectorAll(":scope > :not([data-marker])"), {
        x: -28,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.09,
        clearProps: "all",
        scrollTrigger: { trigger: entry, start: "top 78%", once: true },
      });
    });

    // About: words darken one by one. 0.6 is the faintest that meets 3:1
    // contrast, and it ends before a menu link lands on the section.
    gsap.from("[data-word]", {
      opacity: 0.6,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: "#about", start: "top 65%", end: "top 14%", scrub: 0.8 },
    });

    // Contact: the heading rises into place, echoing the hero, and the rest follows.
    if (below("#contact").length) {
      gsap
        .timeline({ scrollTrigger: { trigger: "#contact", start: "top 70%", once: true } })
        .from("[data-rise]", { yPercent: 110, duration: 1.3, ease: "expo.out" })
        .from(
          "[data-follow]",
          {
            y: 32,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
            clearProps: "transform,opacity",
          },
          0.25,
        );
    }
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
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
      .set("[data-flood]", { visibility: "visible" }, 0.001)
      .to("[data-block-content]", { autoAlpha: 0, duration: 0.25 }, 0)
      .fromTo(
        "[data-flood]",
        { clipPath: blockInset },
        { clipPath: "inset(0px 0px 0px 0px)", duration: 1, ease: "power1.inOut" },
        0,
      )
      // a short hold, so the block is full before the section scrolls away
      .to({}, { duration: 0.15 });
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
          scrub: 0.8,
        });
        gsap.from(stage.querySelector("[data-visual]"), {
          yPercent: 35,
          ease: "power1.out",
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
