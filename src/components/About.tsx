const statement =
  "I started with data analysis and machine learning. Now I build complete AI products, from the model to the interface. I care about AI that shows its sources and admits what it doesn’t know.";

const skills = [
  {
    group: "Agents and language models",
    items: "LangChain, LangGraph, RAG, ChromaDB, prompt engineering, Gemini, Groq",
  },
  { group: "Voice and automation", items: "Vapi, ElevenLabs, n8n, Twilio" },
  {
    group: "Machine learning",
    items: "Scikit-learn, TensorFlow, Keras, XGBoost, LightGBM, CatBoost, OpenCV",
  },
  {
    group: "Backend",
    items: "Python, FastAPI, Flask, Django, MySQL, PostgreSQL, Supabase, Firebase, Docker",
  },
  { group: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS, Streamlit" },
  { group: "Data", items: "SQL, Power BI, Excel, Pandas, NumPy, Matplotlib, Seaborn" },
];

export function About() {
  return (
    <section id="about">
      <div className="bg-orange px-(--gutter) py-20 lg:py-32">
        <h2 className="max-w-[40rem] text-[1.1875rem] leading-normal font-medium">
          I’m Usman, an AI engineer in Karachi, studying Artificial Intelligence at Sindh Madressatul Islam
          University.
        </h2>
        <p
          data-statement
          className="mt-8 font-display text-[clamp(1.875rem,5vw,5.5rem)] leading-[1.02] font-extrabold tracking-[-0.035em] lg:mt-12"
        >
          {statement.split(" ").map((word, i) => (
            <span key={i}>
              <span data-word>{word}</span>{" "}
            </span>
          ))}
        </p>
        <p className="mt-8 max-w-[44rem] text-[1.1875rem] leading-normal lg:mt-12 lg:text-[1.375rem]">
          I like working directly with the people who have the problem: understanding how they work, building
          the solution, and staying until it runs.
        </p>
      </div>

      <div className="px-(--gutter) py-20 lg:py-32">
        <h2
          data-title
          className="font-display text-[clamp(2rem,4.3vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.035em]"
        >
          Skills and tools
        </h2>
        <dl className="mt-10 grid gap-x-[clamp(2rem,4.5vw,5rem)] gap-y-9 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-14">
          {skills.map((s) => (
            <div key={s.group} data-row className="rule pt-4">
              <dt className="font-display text-[1.375rem] leading-tight font-bold tracking-tight">
                {s.group}
              </dt>
              <dd className="mt-2 leading-relaxed">{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
