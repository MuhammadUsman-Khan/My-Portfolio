import Image from "next/image";
import { ExampleCall } from "./ExampleCall";
import scholarflow from "@/assets/work/scholarflow.png";
import invoices from "@/assets/work/invoices.png";

const imageSizes = "(min-width: 1024px) 58vw, 100vw";

const projects = [
  {
    name: "ScholarFlow AI",
    kind: "Live product",
    summary:
      "A research assistant that finds papers, reads them with you and links every answer to the page it came from.",
    points: [
      "Grades its sources before writing, then checks its claims and citations",
      "Searches CORE, arXiv and Semantic Scholar at once",
      "Has accounts, team invitations and 413 automated tests",
    ],
    tools: "LangGraph, FastAPI, ChromaDB, Supabase, Gemini, React",
    link: { href: "https://scholarflow-ai-test.vercel.app", label: "Open ScholarFlow AI" },
    panel: "bg-slate text-paper",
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
    kind: "Complete demo built for a dental clinic",
    summary: "Answers the clinic’s calls and books appointments, in Urdu and English.",
    points: [
      "Checks free times in Google Calendar during the call",
      "Saves each booking to Google Sheets",
      "Answers common questions without staff picking up",
    ],
    tools: "Vapi, ElevenLabs, n8n, Twilio, Google Calendar",
    link: { href: "#contact", label: "Ask about a voice agent" },
    panel: "bg-paper text-ink",
    button: "bg-ink text-paper hover:bg-orange hover:text-ink",
    focus: "",
    visual: <ExampleCall />,
  },
  {
    name: "Invoice Automation System",
    kind: "Client project",
    summary: "Takes vendor invoices from PDF to QuickBooks, with people approving the steps that matter.",
    points: [
      "AI reads the vendor, dates, totals and line items",
      "Matches items to purchase orders and flags duplicates",
      "Five user roles, bulk posting and a full activity log",
    ],
    tools: "Python, Flask, MySQL, n8n, QuickBooks",
    link: { href: "#contact", label: "Ask about automation" },
    panel: "bg-orange text-ink",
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
      <h2 className="bg-orange px-(--gutter) py-20 font-display text-[clamp(3rem,11.5vw,13rem)] leading-[0.86] font-extrabold tracking-[-0.045em] lg:py-28">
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
                <div>
                  <p className="font-medium">{p.kind}</p>
                  <h3 className="mt-2 font-display text-[clamp(2.25rem,4.3vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance">
                    {p.name}
                  </h3>
                  <p className="mt-5 max-w-[34rem] text-[1.1875rem] leading-normal">{p.summary}</p>
                  <ul className="mt-5 max-w-[34rem] divide-y divide-current/25 border-y border-current/25">
                    {p.points.map((point) => (
                      <li key={point} className="py-2.5 leading-snug">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 max-w-[34rem] text-[0.9375rem] leading-snug">{p.tools}</p>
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
