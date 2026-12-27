// A sample call, drawn in the page. There is no recording of the real demo,
// so the caption says plainly that this is an example.
const turns = [
  {
    who: "Caller",
    urdu: "السلام علیکم، کیا جمعرات کو اپائنٹمنٹ مل سکتی ہے؟",
    english: "Hello, can I get an appointment on Thursday?",
  },
  { action: "Checks Google Calendar" },
  {
    who: "Agent",
    urdu: "جی ہاں، شام چار بجے کا وقت خالی ہے۔ آپ کا نام؟",
    english: "Yes, 4 pm is free. What is your name?",
  },
  { action: "Saves the booking to Google Sheets" },
];

export function ExampleCall() {
  return (
    <figure data-call>
      <div className="rounded-md bg-slate p-4 text-paper sm:p-7">
        <div aria-hidden className="mb-5 flex h-10 items-center gap-1 sm:mb-6 sm:h-12">
          {Array.from({ length: 48 }, (_, i) => (
            <span
              key={i}
              className="wave w-full rounded-full bg-orange"
              style={{
                height: `${Math.round(18 + 82 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)))}%`,
                animationDelay: `${(i % 8) * -0.17}s`,
              }}
            />
          ))}
        </div>
        <ol className="grid gap-3">
          {turns.map((turn) =>
            turn.action ? (
              <li key={turn.action} className="flex items-center gap-3 py-1 font-medium">
                <svg viewBox="0 0 20 20" aria-hidden className="size-5 shrink-0">
                  <rect width="20" height="20" rx="4" fill="#ff5500" />
                  <path d="m5 10.5 3.4 3.4L15 7" fill="none" stroke="#111" strokeWidth="2.4" />
                </svg>
                {turn.action}
              </li>
            ) : (
              <li
                key={turn.who}
                className={`max-w-[34rem] rounded-md px-4 py-3 leading-snug ${
                  turn.who === "Agent" ? "ml-auto w-[92%] bg-paper text-ink" : "w-[92%] bg-paper/12"
                }`}
              >
                <span className="text-[0.9375rem]">{turn.who}</span>
                <span lang="ur" dir="rtl" className="mt-1 block text-lg leading-loose">
                  {turn.urdu}
                </span>
                <span className="mt-1 block text-[0.9375rem]">{turn.english}</span>
              </li>
            ),
          )}
        </ol>
      </div>
      <figcaption className="mt-3 text-[0.9375rem]">Example call, written to show how it works.</figcaption>
    </figure>
  );
}
