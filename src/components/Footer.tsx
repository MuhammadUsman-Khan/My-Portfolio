import { navLinks } from "./site";

export function Footer() {
  return (
    <footer className="flex flex-col gap-6 bg-slate px-(--gutter) py-10 text-paper lg:flex-row lg:items-center lg:justify-between">
      <p className="leading-snug">
        <span className="font-display text-lg font-extrabold tracking-tight">Muhammad Usman Khan</span>
        <span className="block text-[0.9375rem]">Karachi, Pakistan</span>
      </p>
      <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
        {[
          ...navLinks,
          { href: "#open-source", label: "Open source" },
          { href: "#top", label: "Back to top" },
        ].map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="flex min-h-11 items-center px-3 decoration-orange decoration-3 underline-offset-6 hover:underline focus-visible:outline-paper"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
