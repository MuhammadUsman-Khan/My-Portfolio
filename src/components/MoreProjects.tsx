"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import adventure from "@/assets/more/adventure-works.png";
import book from "@/assets/more/ml-book-chatbot.png";
import cars from "@/assets/more/car-sales.png";
import courses from "@/assets/more/course-sales.png";
import digits from "@/assets/more/digit-calculator.png";
import forecast from "@/assets/more/water-forecast.png";
import globalSales from "@/assets/more/global-sales.png";
import hidayah from "@/assets/more/hidayah-way.png";
import movies from "@/assets/more/movies.png";
import nexus from "@/assets/more/nexus-quiz.png";
import pizza from "@/assets/more/pizza-sales.png";
import reviewly from "@/assets/more/reviewly.png";
import salaries from "@/assets/more/tech-salaries.png";
import spotify from "@/assets/more/spotify.png";
import superstore from "@/assets/more/superstore.png";
import water from "@/assets/more/water-quality.png";
import youtube from "@/assets/more/youtube-chatbot.png";

type Project = {
  name: string;
  text: string;
  tools?: string;
  image: StaticImageData;
  repo?: string;
  href?: string;
};

const ai: Project[] = [
  {
    name: "YouTube Chatbot",
    text: "Ask questions about any video",
    tools: "Whisper, Gemini, Flask",
    image: youtube,
    repo: "youtube-chatbot",
  },
  {
    name: "Nexus Quiz",
    text: "A quiz that adapts to how well you do",
    tools: "FastAPI, Firebase, Docker",
    image: nexus,
    repo: "Nexus-Quiz",
  },
  {
    name: "Water Forecasting",
    text: "Predicts river oxygen, about 9% average error",
    tools: "SARIMA, Holt-Winters, Pandas",
    image: forecast,
    repo: "Time-Series-Water-Quality-Forecasting",
  },
  {
    name: "ML Book Chatbot",
    text: "Answers questions from a textbook PDF",
    tools: "LangChain, ChromaDB, Gemini",
    image: book,
    repo: "Machine-Learning-RAG-Chatbot",
  },
  {
    name: "Digit Calculator",
    text: "Reads two handwritten digits and does the math",
    tools: "TensorFlow, Streamlit",
    image: digits,
    repo: "MNIST-Digit-Calculator",
  },
  {
    name: "Water Quality",
    text: "Tells safe water from unsafe, 96.4% accurate",
    tools: "Scikit-learn, Flask",
    image: water,
    repo: "Water-Quality-Index-Analysis-and-Classification",
  },
  {
    name: "Hidayah Way",
    text: "Quran, Hadith and prayer times in one app",
    tools: "Python, Streamlit",
    image: hidayah,
    href: "https://hidayah-way.streamlit.app",
  },
  {
    name: "Reviewly AI",
    text: "Code reviews for bugs, speed and security",
    tools: "LangChain, Groq, Streamlit",
    image: reviewly,
    repo: "Reviewly-AI",
  },
];

const dashboards: Project[] = [
  {
    name: "Spotify Listening",
    text: "Songs, artists and habits from 2013 to 2024",
    image: spotify,
    repo: "Spotify-Insights-Dashboard",
  },
  {
    name: "Car Sales",
    text: "Sales, growth and budget for each model",
    image: cars,
    repo: "Cars-Sales-Dashboard",
  },
  {
    name: "Global Sales",
    text: "Orders and top products by country",
    image: globalSales,
    repo: "Sales-Performance-Dashboard",
  },
  {
    name: "Superstore Sales",
    text: "Four years of retail sales",
    image: superstore,
    repo: "Superstore-Sales-Insights-Dashboard",
  },
  {
    name: "Movie Insights",
    text: "9,817 movies by rating, genre and year",
    image: movies,
    repo: "Movies-Insights-Dashboard",
  },
  {
    name: "Adventure Works",
    text: "Bike sales and profit from 2017 to 2020",
    image: adventure,
    repo: "Adventure-Works-Insights-Dashboard",
  },
  {
    name: "Pizza Sales",
    text: "What sells best, and on which days",
    image: pizza,
    repo: "Pizza-Sales-Dashboard",
  },
  {
    name: "Tech Salaries",
    text: "145,000 jobs across 97 countries",
    image: salaries,
    repo: "Salary-Insights-Dashboard",
  },
  {
    name: "Course Sales",
    text: "Enrollments, revenue and completion rates",
    image: courses,
    repo: "Course-Sales-Dashboard",
  },
];

function Cards({ projects, copy = false }: { projects: Project[]; copy?: boolean }) {
  // Extra copies only exist to make the loop seamless, so they are hidden
  // from screen readers and the keyboard. They can still be clicked.
  return (
    <ul
      aria-hidden={copy || undefined}
      className={`flex gap-4 pr-4 lg:gap-5 lg:pr-5 ${copy ? "marquee-copy" : ""}`}
    >
      {projects.map((p) => (
        <li key={p.name} className="flex">
          <a
            href={p.href ?? `https://github.com/MuhammadUsman-Khan/${p.repo}`}
            tabIndex={copy ? -1 : undefined}
            className="group flex w-[17rem] flex-col overflow-clip rounded-md border border-slate bg-slate text-paper transition-colors hover:border-orange hover:bg-orange hover:text-ink focus-visible:-outline-offset-6 focus-visible:outline-orange sm:w-[23rem]"
          >
            <span className="block overflow-clip">
              <Image
                src={p.image}
                alt=""
                sizes="(min-width: 640px) 368px, 272px"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </span>
            <span className="flex grow flex-col p-5 sm:p-6">
              <span className="font-display text-2xl leading-none font-extrabold tracking-tight sm:text-[1.75rem]">
                {p.name}
              </span>
              <span className="mt-3 leading-snug">{p.text}</span>
              {p.tools && <span className="mt-auto pt-4 text-[0.9375rem] leading-snug">{p.tools}</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

type RowProps = { title: string; projects: Project[]; copies: number; paused: boolean; reverse?: boolean };

function Row({ title, projects, copies, paused, reverse }: RowProps) {
  return (
    <div>
      <h3 className="mb-4 px-(--gutter) font-display text-[1.375rem] leading-tight font-bold tracking-tight">
        {title}
      </h3>
      {/* Tabbing brings each card fully into view; the row resets once focus leaves. */}
      <div
        className="marquee"
        onFocus={(e) => {
          if (e.target.matches(":focus-visible")) {
            e.target.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.scrollLeft = 0;
        }}
      >
        <div
          className="marquee-track"
          data-paused={paused || undefined}
          data-reverse={reverse || undefined}
          style={{ "--copies": copies, "--seconds": `${projects.length * 9}s` } as React.CSSProperties}
        >
          {Array.from({ length: copies }, (_, i) => (
            <Cards key={i} projects={projects} copy={i > 0} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function MoreProjects() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="more-title" className="overflow-clip py-20 lg:py-28">
      <div className="mb-10 flex items-center justify-between gap-6 px-(--gutter) lg:mb-14">
        <h2
          id="more-title"
          className="font-display text-[clamp(2rem,4.3vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.035em]"
        >
          More projects
        </h2>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="marquee-button min-h-11 shrink-0 rounded-md border-2 border-ink px-4 font-medium transition-colors hover:bg-ink hover:text-paper"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:gap-16">
        {/* a row needs enough copies to cover very wide screens while it loops */}
        <Row title="AI and machine learning" projects={ai} copies={2} paused={paused} />
        <Row title="Power BI dashboards" projects={dashboards} copies={2} paused={paused} reverse />
      </div>
    </section>
  );
}
