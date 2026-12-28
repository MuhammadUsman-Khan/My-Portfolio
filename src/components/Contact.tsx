"use client";

import { useState } from "react";
import { email, profiles, resume } from "./site";

export function Contact() {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Couldn’t copy. Please select the address instead.");
    }
    setTimeout(() => setStatus(""), 4000);
  };

  return (
    <section id="contact" className="bg-orange px-(--gutter) py-20 lg:py-32">
      <h2 className="overflow-clip pb-[0.06em] font-display text-[clamp(4rem,19vw,21rem)] leading-[0.78] font-extrabold tracking-[-0.055em]">
        <span data-rise className="-ml-[0.05em] block pt-[0.04em]">
          Let’s talk
        </span>
      </h2>
      <p
        data-follow
        className="mt-8 max-w-[36rem] text-[1.1875rem] leading-normal lg:mt-12 lg:text-[1.375rem]"
      >
        Have a project or a role in mind? I’m open to freelance work, internships and jobs, including Forward
        Deployed Engineer (FDE) roles.
      </p>

      <a
        data-follow
        href={`mailto:${email}`}
        className="mt-10 block w-fit max-w-full font-display text-[clamp(1.125rem,5.4vw,4.25rem)] leading-tight font-extrabold tracking-[-0.035em] underline decoration-2 underline-offset-[0.18em] hover:decoration-[0.1em] lg:decoration-4"
      >
        {email}
      </a>
      <div data-follow className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copy}
          className="min-h-12 rounded-md bg-ink px-5 font-medium text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          Copy email
        </button>
        <a
          href={resume}
          className="flex min-h-12 items-center rounded-md border-2 border-ink px-5 font-medium transition-colors hover:bg-ink hover:text-paper"
        >
          View resume
        </a>
        {profiles.map((p) => (
          <a
            key={p.href}
            href={p.href}
            className="flex min-h-12 items-center gap-2.5 rounded-md border-2 border-ink px-5 font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
              <path d={p.icon} />
            </svg>
            {p.label}
          </a>
        ))}
        <p role="status" className="basis-full font-medium sm:basis-auto sm:pl-2">
          {status}
        </p>
      </div>
    </section>
  );
}
