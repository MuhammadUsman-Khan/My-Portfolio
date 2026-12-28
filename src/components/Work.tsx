import Image from "next/image";
import { ExampleCall } from "./ExampleCall";
import scholarflow from "@/assets/work/scholarflow.png";
import invoices from "@/assets/work/invoices.png";

const imageSizes = "(min-width: 1024px) 58vw, 100vw";

const projects = [
  {
    name: "ScholarFlow AI",
    kind: "AI research platform",
    highlight: "Multi-paper analysis",
    problem: "Comparing research papers by hand is slow, and AI tools often invent facts and citations.",
    built:
      "A workspace that finds papers, compares them side by side, points out research gaps and maps how they connect.",
    result: "Answers that link to the exact page they came from, and comparison tables ready for LaTeX.",
    link: { href: "https://scholarflow-ai-test.vercel.app", label: "Open ScholarFlow AI" },
    panel: "bg-slate text-paper",
    highlightStyle: "text-orange",
    button: "bg-orange text-ink hover:bg-paper",
    focus: "focus-visible:outline-paper",
    visual: (
      <Image
        src={scholarflow}
        sizes={imageSizes}
        alt="ScholarFlow AI with a research paper open beside the assistant, which lists the checks it ran on its answer"
        className="h-auto w-full rounded-md"
      />
    ),
  },
  {
    name: "AI Voice Receptionist",
    kind: "Complete demo for a dental clinic",
    highlight: "Books by phone, in Urdu and English",
    problem: "A clinic loses bookings whenever nobody is free to pick up the phone.",
    built:
      "A voice agent that answers the call, checks the calendar, books the patient and handles common questions.",
    result: "A caller can go from hello to a booked appointment without waiting for staff.",
    link: { href: "#contact", label: "Ask about a voice agent" },
    panel: "bg-paper text-ink",
    highlightStyle: "",
    button: "bg-ink text-paper hover:bg-orange hover:text-black",
    focus: "",
    visual: <ExampleCall />,
  },
  {
    name: "Invoice Automation",
    kind: "Client project",
    highlight: "450+ invoices a month, from PDF to QuickBooks",
    problem: "Typing in vendor invoices by hand takes time, and small mistakes cost money.",
    built:
      "AI reads each invoice, matches it to its purchase order and flags duplicates. Staff approve before anything is posted. I worked directly with the client’s team.",
    result: "Handles about 450 or more invoices a month, all checked, approved and posted from one place.",
    link: { href: "#contact", label: "Ask about automation" },
    panel: "bg-orange text-ink",
    highlightStyle: "",
    button: "bg-ink text-paper hover:bg-paper hover:text-ink",
    focus: "",
    visual: (
      <figure>
        <Image
          src={invoices}
          sizes={imageSizes}
          alt="Invoice list showing the vendor, amount, approval status and QuickBooks status of each invoice"
          className="h-auto w-full rounded-md"
        />
        <figcaption className="mt-3 text-[0.9375rem]">Shown with made-up vendors and amounts.</figcaption>
      </figure>
    ),
  },
];

export function Work() {
  return (
    <section id="work">
      <h2
        data-title
        className="bg-orange px-(--gutter) py-20 font-display text-[clamp(3rem,11.5vw,13rem)] leading-[0.86] font-extrabold tracking-[-0.045em] lg:py-28"
      >
        Selected work
      </h2>

      <div className="stages">
        {projects.map((p, i) => (
          <div key={p.name} className="slot" style={{ "--row": i + 1 } as React.CSSProperties}>
            <article data-stage className={`stage overflow-clip px-(--gutter) ${p.panel}`}>
              <div
                data-inner
                className="grid w-full items-center gap-10 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[clamp(2rem,4.5vw,5rem)] lg:py-8"
              >
                <div data-copy>
                  <p className="font-medium">{p.kind}</p>
                  <h3 className="mt-2 font-display text-[clamp(2.25rem,4.1vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance">
                    {p.name}
                  </h3>
                  <p
                    className={`mt-3 font-display text-[clamp(1.25rem,1.75vw,1.875rem)] leading-tight font-bold tracking-tight ${p.highlightStyle}`}
                  >
                    {p.highlight}
                  </p>
                  <dl className="mt-5 grid max-w-[38rem] gap-y-3.5 border-t border-current/25 pt-5 leading-normal sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                    {[
                      ["Problem", p.problem],
                      ["What I built", p.built],
                      ["Result", p.result],
                    ].map(([label, text]) => (
                      <div key={label} className="sm:contents">
                        <dt className="font-bold">{label}</dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                  <a
                    href={p.link.href}
                    className={`mt-6 inline-flex min-h-12 items-center rounded-md px-5 font-medium transition-colors ${p.button} ${p.focus}`}
                  >
                    {p.link.label}
                  </a>
                </div>
                <div data-visual>{p.visual}</div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
