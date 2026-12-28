"use client";

import { useRef } from "react";
import { navLinks } from "./site";
import { ThemeToggle } from "./ThemeToggle";
import { Wordmark } from "./Wordmark";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header className="sticky top-0 z-40 h-(--header) bg-paper">
      <div className="flex h-full items-center justify-between px-(--gutter)">
        <a href="#top" className="flex min-h-11 items-center">
          <Wordmark />
        </a>

        <div className="flex items-center lg:gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center px-4 font-medium decoration-orange decoration-3 underline-offset-8 hover:underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-3 flex min-h-11 items-center rounded-md bg-ink px-5 font-medium text-paper transition-colors hover:bg-orange hover:text-black"
            >
              Contact
            </a>
          </nav>

          <ThemeToggle />

          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="flex min-h-11 items-center rounded-md bg-ink px-4 font-medium text-paper max-[23rem]:px-3 lg:hidden"
          >
            Menu
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-slate text-paper open:flex open:flex-col"
      >
        <div className="flex h-(--header) shrink-0 items-center justify-end px-(--gutter)">
          <button
            type="button"
            onClick={close}
            className="flex min-h-11 items-center rounded-md bg-paper px-4 font-medium text-ink focus-visible:outline-orange"
          >
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="flex grow flex-col justify-end px-(--gutter) pb-10">
          {[...navLinks, { href: "#contact", label: "Contact" }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="py-2 font-display text-[clamp(2.25rem,11vw,4.5rem)] leading-none font-extrabold tracking-tight hover:text-orange focus-visible:outline-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
