import alphatron1 from "@/assets/certificates/alphatron-batch-1.jpg";
import alphatron2 from "@/assets/certificates/alphatron-batch-2.jpg";
import anthropic from "@/assets/certificates/anthropic.jpg";
import azure from "@/assets/certificates/azure.jpg";
import elevvo from "@/assets/certificates/elevvo.jpg";
import ibm from "@/assets/certificates/ibm-ml.jpg";
import langchain from "@/assets/certificates/langchain.jpg";
import navttc from "@/assets/certificates/navttc.jpg";
import powerBi from "@/assets/certificates/power-bi.jpg";
import sql from "@/assets/certificates/sql.jpg";
import tensorflow from "@/assets/certificates/tensorflow.jpg";
import { Certificate } from "./Certificate";

const roles = [
  {
    when: "July to October 2026",
    title: "AI Engineer Intern, Team Lead",
    // Unsigned copy. Replace the image and delete the note once the signed one arrives.
    certificate: alphatron2,
    note: "Unofficial copy. Signed version to follow.",
    place: "Alphatron Technologies, with the MMSE Lab at NED University",
    text: "Led the team building a multi-agent system that takes software from first requirements to tested code. Worked on the Software Architect agent and connected all the agents into one system. Also helped write a research paper on a Digital Potentiostat Platform.",
  },
  {
    when: "February to May 2026",
    title: "AI Engineer Intern",
    certificate: alphatron1,
    place: "Alphatron Technologies, with the MMSE Lab at NED University",
    text: "Worked on AI-Powered Water Quality Management. Built prediction and forecasting models, a RAG chatbot and Django apps.",
  },
  {
    when: "August to September 2025",
    title: "Data Analyst Intern",
    certificate: elevvo,
    place: "Elevvo Pathways",
    text: "Cleaned real-world data, wrote advanced SQL and built Power BI dashboards.",
  },
  {
    when: "2024 to present",
    title: "BS Artificial Intelligence",
    place: "Sindh Madressatul Islam University, Karachi",
    text: "GPA 3.52 out of 4.0.",
  },
  {
    when: "September to December 2025",
    title: "Artificial Intelligence Course",
    certificate: navttc,
    place: "NAVTTC, Government of Pakistan, at Memon Industrial & Technical Institute",
    text: "Four months of machine learning, deep learning and communication, in the Prime Minister’s Youth Skills Development Program. Grade A+.",
  },
];

const certificates = [
  {
    name: "Azure AI Fundamentals",
    code: "AI-900",
    image: azure,
    by: "Microsoft Certified, 2026. Score 894 out of 1,000",
  },
  { name: "AI Fluency: Framework & Foundations", image: anthropic, by: "Anthropic" },
  { name: "Developing LLM Applications with LangChain", image: langchain, by: "DataCamp, 2026" },
  {
    name: "Introduction to TensorFlow",
    image: tensorflow,
    by: "DeepLearning.AI, 2025",
    href: "https://coursera.org/verify/42YYE1T5ERVF",
  },
  {
    name: "Machine Learning with Python",
    image: ibm,
    by: "IBM, 2025",
    href: "https://coursera.org/verify/EAE64T64AM8Q",
  },
  { name: "SQL Fundamentals", image: sql, by: "DataCamp, 26-hour track, 2025" },
  { name: "Power BI Fundamentals", image: powerBi, by: "DataCamp, 19-hour track, 2025" },
];

export function Experience() {
  return (
    <section id="experience" className="bg-slate px-(--gutter) py-20 text-paper lg:py-32">
      <h2
        data-title
        className="font-display text-[clamp(2.5rem,5.6vw,6.25rem)] leading-[0.9] font-extrabold tracking-[-0.04em]"
      >
        Experience
      </h2>

      <ol className="mt-12 lg:mt-20">
        {roles.map((r) => (
          <li
            key={r.title}
            data-row
            className="grid gap-x-[clamp(2rem,4.5vw,5rem)] gap-y-3 rule [--rule-opacity:0.3] [--rule-size:1px] py-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:py-11"
          >
            <p className="leading-snug font-medium lg:pt-2">{r.when}</p>
            <div>
              <h3 className="font-display text-[clamp(1.75rem,3.3vw,3.5rem)] leading-none font-extrabold tracking-[-0.03em] text-balance">
                {r.title}
              </h3>
              <p className="mt-3 text-[1.1875rem] leading-snug font-medium">{r.place}</p>
              <p className="mt-3 max-w-[42rem] leading-relaxed">{r.text}</p>
              {r.certificate && (
                <figure className="mt-6 max-w-[22rem]">
                  <Certificate
                    image={r.certificate}
                    name={r.place.split(",")[0]}
                    kind={`certificate, ${r.when}`}
                    note={r.note}
                  />
                  {r.note && (
                    <figcaption className="mt-2.5 text-[0.9375rem] leading-snug">{r.note}</figcaption>
                  )}
                </figure>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-x-[clamp(2rem,4.5vw,5rem)] gap-y-6 border-t border-paper/30 pt-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:pt-11">
        <h3 className="font-display text-[1.75rem] leading-none font-extrabold tracking-tight">
          Certificates
        </h3>
        <ul className="grid gap-x-[clamp(2rem,4.5vw,5rem)] gap-y-6 lg:grid-cols-2 lg:gap-y-8">
          {certificates.map((c) => (
            <li key={c.name} className="flex items-center gap-4 sm:gap-5">
              <Certificate image={c.image} name={c.name} small />
              <div>
                <p className="leading-snug font-medium">
                  {c.href ? (
                    <a
                      href={c.href}
                      className="underline decoration-orange decoration-2 underline-offset-4 hover:decoration-paper focus-visible:outline-paper"
                    >
                      {c.name}
                    </a>
                  ) : (
                    <>
                      {c.name}
                      {c.code && (
                        <>
                          {" "}
                          <span className="whitespace-nowrap">({c.code})</span>
                        </>
                      )}
                    </>
                  )}
                </p>
                <p className="mt-0.5 text-[0.9375rem] leading-snug">{c.by}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
