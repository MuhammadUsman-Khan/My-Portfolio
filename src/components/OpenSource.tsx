type Contribution = {
  project: string;
  about: string;
  summary: string;
  facts?: { value: string; label: string }[];
  merged: string;
  href: string;
};

// Merged work only: pull requests I opened, or commits that credit me as co-author.
const contributions: Contribution[] = [
  {
    project: "Streamlit",
    about: "The popular Python framework for building data apps",
    summary:
      "Apps started from Python ignored settings passed as environment variables. I found the cause and proposed the fix. The Streamlit team built on it and credited me as co-author.",
    merged: "Co-author, merged 30 November 2026",
    href: "https://github.com/streamlit/streamlit/pull/18176",
  },
  {
    project: "awesome-llm-apps",
    about: "A free library of AI apps with almost 150,000 stars on GitHub",
    summary:
      "Seven of its apps stopped working when Google retired the Gemini models they used. I moved them all to current models and made the model a setting, so the next change won’t break them.",
    facts: [
      { value: "7", label: "apps fixed" },
      { value: "28", label: "tests added" },
      { value: "31", label: "files updated" },
    ],
    merged: "Merged 20 December 2026",
    href: "https://github.com/Shubhamsaboo/awesome-llm-apps/pull/1549",
  },
];

export function OpenSource() {
  return (
    <section id="open-source" className="px-(--gutter) py-20 lg:py-32">
      <h2
        data-title
        className="font-display text-[clamp(2.5rem,5.6vw,6.25rem)] leading-[0.9] font-extrabold tracking-[-0.04em]"
      >
        Open source
      </h2>
      <ul className="mt-10 border-b-2 border-ink lg:mt-16">
        {contributions.map((c) => (
          <li
            key={c.href}
            data-row
            className="grid gap-x-[clamp(2rem,4.5vw,5rem)] gap-y-8 rule py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-12"
          >
            <div>
              <p className="w-fit rounded-md bg-orange px-3 py-1.5 text-[0.9375rem] leading-none font-medium">
                {c.merged}
              </p>
              <h3 className="mt-5 font-display text-[clamp(1.875rem,3.3vw,3.5rem)] leading-none font-extrabold tracking-[-0.035em]">
                {c.project}
              </h3>
              <p className="mt-4 max-w-[26rem] leading-normal">{c.about}</p>
            </div>
            <div>
              <p className="max-w-[42rem] text-[1.1875rem] leading-normal lg:text-[1.375rem]">{c.summary}</p>
              {c.facts && (
                <dl className="mt-8 grid max-w-[42rem] grid-cols-3 gap-4">
                  {c.facts.map((f) => (
                    <div key={f.label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-2 text-[0.9375rem] leading-snug">{f.label}</dt>
                      <dd
                        data-count
                        className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-none font-extrabold tracking-[-0.045em]"
                      >
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <a
                href={c.href}
                className="mt-8 inline-flex min-h-12 items-center rounded-md bg-ink px-5 font-medium text-paper transition-colors hover:bg-orange hover:text-black"
              >
                See the {c.project} pull request
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
