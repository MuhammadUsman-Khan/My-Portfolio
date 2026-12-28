import type { StaticImageData } from "next/image";
import alibaba from "@/assets/certificates/alibaba.jpg";
import fdeLetter from "@/assets/certificates/fde-letter.jpg";
import fortyguard from "@/assets/certificates/fortyguard.jpg";
import globalAi from "@/assets/certificates/global-ai.jpg";
import nasa from "@/assets/certificates/nasa.jpg";
import { Certificate } from "./Certificate";

type Result = {
  date: string;
  event: string;
  result: string;
  text: string;
  project: string;
  certificate?: StaticImageData;
  certificateKind?: string;
  links: { label: string; href: string }[];
};

// In the order chosen for the site. Every headline is a confirmed result; events without
// one belong in `others` until there is one.
const results: Result[] = [
  {
    date: "14–15 November 2026",
    event: "NASA Space Apps Challenge",
    certificate: nasa,
    result: "Local winner, Karachi",
    text: "Our team won the adaptive farming challenge at the Karachi event. The certificate says our “innovation, creativity and teamwork impressed our judges”.",
    project: "Digital Farmers, a crop planning app built on NASA climate data",
    links: [{ label: "Open Digital Farmers", href: "https://digital-farmers.vercel.app" }],
  },
  {
    date: "24 October 2026",
    event: "Alibaba Cloud AI Hackathon Pakistan",
    certificate: alibaba,
    result: "National finalist",
    text: "Qualified for the 300-team National Final in Islamabad, from more than 16,000 applications nationwide.",
    project: "Curewell, a prescription and lab report app, built with a teammate",
    links: [
      {
        label: "Verify certificate",
        href: "https://aihackathon.cognix-pk.com/certificate/N1VD-8PVE-Q6B2",
      },
      { label: "Curewell code", href: "https://github.com/Hamzaisadev/Curewell" },
    ],
  },
  {
    date: "November 2026",
    event: "Global AI Hackathon",
    certificate: globalAi,
    result: "Ranked 25th",
    text: "Finished 25th in the Bifrost Track, at an event with 3,044 builders from more than 60 countries.",
    project: "Token-Efficient Coding Agent, which works to a budget, built in a team of three",
    links: [
      { label: "Coding agent code", href: "https://github.com/sharjeelmajeed/Token-Efficient-Coding-Agent" },
    ],
  },
  {
    date: "December 2026",
    event: "Panaversity FDE Hackathon",
    certificate: fdeLetter,
    certificateKind: "grading letter",
    result: "940 out of 1,000",
    // The ranking is live until entries close on 17 January 2027.
    text: "The AI Examination Board reviewed all 21 build steps. Ranked as high as 23rd in Pakistan.",
    project: "Stockroom Inventory, an MCP server that keeps each company’s data separate",
    links: [
      { label: "See the ranking", href: "https://github.com/panaversity/learn-mcp/blob/main/RANKING.md" },
      { label: "MCP server code", href: "https://github.com/MuhammadUsman-Khan/learn-mcp" },
    ],
  },
  {
    date: "May 2026",
    event: "Kaggle Playground Series",
    result: "Top 10%",
    text: "Scored 94.7% ROC‑AUC by combining five models.",
    project: "F1 Pit Stop Prediction, which tells whether a driver will pit on the next lap",
    links: [
      {
        label: "F1 prediction code",
        href: "https://github.com/MuhammadUsman-Khan/Kaggle-Competition-Predicting-F1-PitStops",
      },
    ],
  },
  {
    date: "18–30 August 2026",
    event: "FortyGuard Hackathon",
    certificate: fortyguard,
    result: "Certificate of Demonstrated Excellence",
    text: "Recognized for “creativity, technical excellence, and innovation”.",
    project: "ThermalOS, three AI agents for city heat, built with a team",
    links: [
      { label: "Open ThermalOS", href: "https://thermal-os.vercel.app" },
      { label: "ThermalOS code", href: "https://github.com/MuhammadUsman-Khan/ThermalOS" },
    ],
  },
];

const others = [
  {
    name: "SafeMeal Agent",
    event: "Google Developer Group Hackathon, December 2026",
    href: "https://github.com/MuhammadUsman-Khan/SafeMeal-Agent",
  },
];

const linkStyle =
  "font-medium underline decoration-orange decoration-3 underline-offset-6 hover:decoration-paper focus-visible:outline-paper";

export function Hackathons() {
  return (
    <section
      id="hackathons"
      className="grid gap-12 bg-slate px-(--gutter) py-20 text-paper lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[clamp(2rem,4.5vw,5rem)] lg:py-32"
    >
      <div>
        <div className="lg:sticky lg:top-[calc(var(--header)+4rem)]">
          <h2
            data-title
            className="font-display text-[clamp(2.25rem,4.4vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.04em]"
          >
            Hackathons and competitions
          </h2>
          <p className="mt-5 max-w-[26rem] text-[1.1875rem] leading-normal">
            Seven events in eight months, including a win in Karachi and a national final in Islamabad.
          </p>
        </div>
      </div>

      <div className="relative">
        <div aria-hidden className="absolute top-2 bottom-0 left-[0.4375rem] w-0.5 bg-paper/25" />
        <div
          aria-hidden
          data-line
          className="absolute top-2 bottom-0 left-[0.4375rem] w-0.5 origin-top bg-orange"
        />
        <ol data-list className="grid gap-14 lg:gap-20">
          {results.map((r) => (
            <li key={r.event} data-entry className="relative pl-10 sm:pl-14">
              <span
                aria-hidden
                data-marker
                className="absolute top-1.5 left-0 size-4 border-2 border-orange bg-orange"
              />
              <p className="leading-snug font-medium">
                {r.event}
                <span className="block font-normal">{r.date}</span>
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.875rem,3.6vw,4rem)] leading-none font-extrabold tracking-[-0.03em] text-balance">
                {r.result}
              </h3>
              <div
                className={
                  r.certificate &&
                  "grid items-start gap-x-8 gap-y-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,17rem)]"
                }
              >
                <div>
                  <p className="mt-4 max-w-[38rem] text-[1.1875rem] leading-normal">{r.text}</p>
                  <p className="mt-3 max-w-[38rem] text-[0.9375rem] leading-snug">Project: {r.project}</p>
                  <p className="mt-2 flex flex-wrap gap-x-6">
                    {r.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className={`inline-flex min-h-11 items-center ${linkStyle}`}
                      >
                        {l.label}
                      </a>
                    ))}
                  </p>
                </div>
                {r.certificate && (
                  <div className="xl:pt-5">
                    <Certificate image={r.certificate} name={r.event} kind={r.certificateKind} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="lg:col-start-2">
        <h3 className="font-display text-[1.375rem] leading-tight font-bold tracking-tight">Also entered</h3>
        <ul className="mt-4 grid gap-x-10 gap-y-5 border-t border-paper/30 pt-5 sm:grid-cols-2">
          {others.map((o) => (
            <li key={o.name}>
              <a href={o.href} className={`leading-snug ${linkStyle}`}>
                {o.name}
              </a>
              <p className="mt-2 text-[0.9375rem] leading-snug">{o.event}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
