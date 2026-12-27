import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";

export const metadata: Metadata = { title: "Page not found | Muhammad Usman Khan" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-between gap-12 bg-orange px-(--gutter) py-(--gutter)">
      <Link href="/" className="flex min-h-11 w-fit items-center">
        {/* white here, because the page itself is orange */}
        <Wordmark square="bg-paper" />
      </Link>
      <div>
        <p
          aria-hidden
          className="-ml-[0.04em] font-display text-[clamp(8rem,38vw,34rem)] leading-[0.76] font-extrabold tracking-[-0.06em]"
        >
          404
        </p>
        <h1 className="mt-10 font-display text-[clamp(1.75rem,3.9vw,4.25rem)] leading-none font-extrabold tracking-[-0.035em]">
          This page doesn’t exist
        </h1>
        <p className="mt-4 max-w-[34rem] text-[1.1875rem] leading-normal">
          I rebuilt this site, so older links may no longer work. Everything is on the home page now.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex min-h-12 items-center rounded-md bg-ink px-5 font-medium text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
