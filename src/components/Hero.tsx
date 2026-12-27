export function Hero() {
  return (
    <div id="top" className="hero-track">
      <section
        data-hero
        className="hero @container relative flex min-h-[calc(100svh-var(--header))] flex-col px-(--gutter) pt-4 pb-(--gutter) lg:justify-center lg:pt-0"
      >
        <div className="lockup grow grid-rows-[auto_auto_auto_1fr] [--name-em:6.14] lg:grow-0 lg:grid-rows-none">
          <h1 className="contents">
            <span className="line col-span-3" style={{ "--i": 0 } as React.CSSProperties}>
              <span>MUHAMMAD</span>
            </span>{" "}
            <span className="line col-span-2 row-start-2" style={{ "--i": 1 } as React.CSSProperties}>
              <span>USMAN</span>
            </span>{" "}
            <span className="line row-start-3" style={{ "--i": 2 } as React.CSSProperties}>
              <span>KHAN</span>
            </span>
          </h1>

          <a
            href="#work"
            aria-label="Go to selected work"
            className="wipe group col-start-2 row-start-3 grid place-items-center bg-slate text-paper"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="h-[0.36em] w-[0.36em] transition-transform duration-300 group-hover:translate-y-[12%]"
            >
              <path d="M12 3v17M4.5 12.5 12 20l7.5-7.5" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </a>

          <div
            data-block
            className="wipe col-span-3 row-start-4 flex w-0 min-w-full flex-col bg-orange lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-2"
          >
            <div
              data-block-content
              className="relative z-20 flex grow font-sans text-base font-normal tracking-normal flex-col justify-end p-5 sm:p-8 lg:justify-between lg:p-[clamp(1.25rem,2vw,2.25rem)]"
            >
              <p className="settle font-display text-[clamp(1.6rem,7vw,3rem)] leading-[1.08] font-bold tracking-tight text-balance lg:text-[clamp(1.35rem,2.35vw,2.9rem)]">
                AI engineer and data scientist building agents, chatbots and web apps.
              </p>
              <div className="settle mt-7 flex flex-wrap gap-3 text-[1.0625rem] leading-none font-medium">
                <a
                  href="#work"
                  className="flex min-h-12 items-center rounded-md bg-ink px-5 text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  See my work
                </a>
                <a
                  href="#contact"
                  className="flex min-h-12 items-center rounded-md border-2 border-ink px-5 transition-colors hover:bg-ink hover:text-paper"
                >
                  Contact me
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          data-flood
          aria-hidden
          className="pointer-events-none invisible absolute inset-0 z-10 bg-orange"
        />
      </section>
    </div>
  );
}
