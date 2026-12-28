const services = [
  {
    name: "AI agents and automation",
    text: "Agents that handle multi-step tasks and ask before doing anything risky.",
    example: "Invoice Automation",
  },
  {
    name: "AI voice receptionists",
    text: "Calls answered and appointments booked, in Urdu and English.",
    example: "AI Voice Receptionist",
  },
  {
    name: "Chatbots for your documents",
    text: "Answers from your own files, with sources people can check.",
    example: "ScholarFlow AI",
  },
  {
    name: "AI web apps",
    text: "From first idea to a live product, including the backend and interface.",
    example: "Digital Farmers",
  },
  {
    name: "Data and dashboards",
    text: "Clean data, clear Power BI reports and predictions you can use.",
    example: "Superstore Sales",
  },
];

export function Services() {
  return (
    <section id="services" className="px-(--gutter) py-20 lg:py-32">
      <h2
        data-title
        className="font-display text-[clamp(2.5rem,5.6vw,6.25rem)] leading-[0.9] font-extrabold tracking-[-0.04em]"
      >
        What I can build for you
      </h2>
      <p className="mt-6 max-w-[56rem] font-display text-[clamp(1.375rem,2.5vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.02em] text-balance lg:mt-9">
        Tell me what slows your business down. I’ll automate it with AI, from a single task to your entire
        workflow.
      </p>
      <ul className="mt-12 border-b-2 border-ink lg:mt-20">
        {services.map((s) => (
          <li
            key={s.name}
            data-row
            className="grid gap-x-[clamp(2rem,4.5vw,5rem)] gap-y-4 rule py-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-9"
          >
            <h3 className="font-display text-[clamp(1.75rem,3.9vw,4.25rem)] leading-none font-extrabold tracking-[-0.035em] text-balance">
              {s.name}
            </h3>
            <div className="lg:pt-1">
              <p className="max-w-[34rem] text-[1.1875rem] leading-normal">{s.text}</p>
              <p className="mt-2 flex items-center gap-2.5 text-[0.9375rem]">
                <span aria-hidden className="size-2.5 shrink-0 bg-orange" />
                <span>Example: {s.example}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="mt-10 inline-flex min-h-12 items-center rounded-md bg-ink px-5 font-medium text-paper transition-colors hover:bg-orange hover:text-black"
      >
        Tell me about your project
      </a>
    </section>
  );
}
