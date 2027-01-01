"use client";

import { useCallback, useEffect, useRef } from "react";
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
  repo: string;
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
    name: "Water Quality Forecasting",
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
    name: "Water Quality Prediction",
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
    repo: "Hidayah-Way",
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
            href={`https://github.com/MuhammadUsman-Khan/${p.repo}`}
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

type RowProps = { title: string; projects: Project[]; copies: number; reverse?: boolean };

// Reads where a sliding row is, and lets it be moved. x is how far it has slid to the left.
function rowPosition(track: HTMLElement, count: number, reverse?: boolean) {
  const card = track.querySelector("li")!;
  const pitch = card.offsetWidth + parseFloat(getComputedStyle(card.parentElement!).columnGap);
  const loop = pitch * count;
  const animation = track.getAnimations()[0];
  // With reduced motion, or while tabbing through the cards, nothing slides by itself.
  if (!animation) return { pitch, loop, x: 0, setX: null };

  const duration = Number(animation.effect!.getTiming().duration);
  const progress = (Number(animation.currentTime) % duration) / duration;
  return {
    pitch,
    loop,
    x: loop * (reverse ? 1 - progress : progress),
    setX(x: number) {
      const part = (((x / loop) % 1) + 1) % 1;
      animation.currentTime = duration * (reverse ? 1 - part : part);
    },
  };
}

function Row({ title, projects, copies, reverse }: RowProps) {
  const track = useRef<HTMLDivElement>(null);
  // where the last press is heading, so quick presses add up
  const slide = useRef({ target: 0, frame: 0, resume: 0 });
  const count = projects.length;

  // Stops the row, and any slide still running, then lets it move on by itself.
  const hold = useCallback((wait: number) => {
    const el = track.current!;
    const state = slide.current;
    cancelAnimationFrame(state.frame);
    clearTimeout(state.resume);
    state.frame = 0;
    el.dataset.held = "";
    state.resume = window.setTimeout(() => delete el.dataset.held, wait);
  }, []);

  // Slides the row by a distance, slowing down towards the end.
  const glide = useCallback((from: number, distance: number, time: number, setX: (x: number) => void) => {
    const state = slide.current;
    state.target = from + distance;
    let start: number | undefined;
    const draw = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / time);
      setX(from + distance * (1 - (1 - t) ** 4));
      state.frame = t < 1 ? requestAnimationFrame(draw) : 0;
    };
    state.frame = requestAnimationFrame(draw);
  }, []);

  // Sideways swipes on a touchpad and finger drags on a touch screen move the
  // row. Up and down still scrolls the page.
  useEffect(() => {
    const row = track.current!.parentElement!;
    const position = () => rowPosition(track.current!, count, reverse);

    const swipe = (e: WheelEvent) => {
      const sideways = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (!sideways || (!e.shiftKey && Math.abs(e.deltaX) <= Math.abs(e.deltaY))) return;
      const { x, setX } = position();
      if (!setX) return;
      // also keeps the browser from going back a page
      e.preventDefault();
      hold(2500);
      setX(x + sideways * (e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1));
    };

    let drag: { id: number; startX: number; lastX: number; time: number; speed: number; on: boolean } | null;
    let dragged = false;

    const press = (e: PointerEvent) => {
      dragged = false;
      if (e.pointerType === "mouse" || !e.isPrimary) return;
      drag = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, time: e.timeStamp, speed: 0, on: false };
      // a finger on a gliding row stops it
      if (slide.current.frame) hold(2500);
    };
    const pull = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.on) {
        if (Math.abs(e.clientX - drag.startX) < 8) return;
        // start from here, so the row doesn't jump
        Object.assign(drag, { on: true, lastX: e.clientX, time: e.timeStamp });
        dragged = true;
        row.setPointerCapture(e.pointerId);
      }
      const { x, setX } = position();
      if (!setX) return;
      hold(2500);
      const moved = drag.lastX - e.clientX;
      setX(x + moved);
      const passed = Math.max(1, e.timeStamp - drag.time);
      drag.speed = drag.speed * 0.4 + (moved / passed) * 0.6;
      Object.assign(drag, { lastX: e.clientX, time: e.timeStamp });
    };
    const release = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { on, speed, time } = drag;
      drag = null;
      const { x, setX } = position();
      // a flick carries on; resting the finger before letting go doesn't
      if (!on || !setX || e.timeStamp - time > 80 || Math.abs(speed) < 0.15) return;
      hold(3000);
      glide(x, Math.max(-700, Math.min(700, speed * 260)), 900, setX);
    };
    // letting go after a drag must not open the project under the finger
    const click = (e: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    };

    // React's own wheel events can't be prevented, so that one is added by hand.
    const listening = new AbortController();
    const { signal } = listening;
    row.addEventListener("wheel", swipe, { passive: false, signal });
    row.addEventListener("pointerdown", press, { signal });
    row.addEventListener("pointermove", pull, { signal });
    row.addEventListener("pointerup", release, { signal });
    row.addEventListener("pointercancel", release, { signal });
    row.addEventListener("click", click, { capture: true, signal });
    return () => listening.abort();
  }, [count, reverse, hold, glide]);

  // Lines the next or previous card up with the title.
  const move = (step: 1 | -1) => {
    const el = track.current!;
    const row = el.parentElement!;
    const { pitch, loop, x: from, setX } = rowPosition(el, count, reverse);
    if (!setX) {
      row.scrollBy({ left: step * pitch, behavior: "instant" });
      return;
    }

    const state = slide.current;
    const gutter = parseFloat(getComputedStyle(row.parentElement!.previousElementSibling!).paddingLeft);
    // a slide still running is measured from its target instead
    const index = ((state.frame ? state.target : from) + gutter) / pitch;
    const near = Math.round(index);
    const aligned = Math.abs(index - near) < 0.02;
    const next = aligned ? near + step : step > 0 ? Math.ceil(index) : Math.floor(index);
    state.target = next * pitch - gutter;
    hold(6000);

    // the shorter way round, in case the row looped since the last press
    const distance = state.target - from - Math.round((state.target - from) / loop) * loop;
    glide(from, distance, 600, setX);
  };

  return (
    <div>
      <h3 className="mb-4 px-(--gutter) font-display text-[1.375rem] leading-tight font-bold tracking-tight">
        {title}
      </h3>
      <div className="relative">
        {/* At the edges of the row, level with the middle of the pictures. */}
        {([-1, 1] as const).map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => move(step)}
            aria-label={`${step < 0 ? "Previous" : "Next"} project in ${title}`}
            className={`absolute top-[5.3125rem] z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center glass rounded-full text-black focus-visible:outline-orange sm:top-[7.1875rem] lg:size-12 ${
              step < 0
                ? "left-2 lg:left-[calc(var(--gutter)-1.5rem)]"
                : "right-2 lg:right-[calc(var(--gutter)-1.5rem)]"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className={`size-5 ${step < 0 ? "-translate-x-px rotate-180" : "translate-x-px"}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
        ))}
        {/* Tabbing brings each card fully into view; the row resets once focus leaves. */}
        <div
          className="marquee"
          data-slide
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
            ref={track}
            className="marquee-track"
            data-reverse={reverse || undefined}
            style={{ "--copies": copies, "--seconds": `${projects.length * 9}s` } as React.CSSProperties}
          >
            {Array.from({ length: copies }, (_, i) => (
              <Cards key={i} projects={projects} copy={i > 0} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MoreProjects() {
  return (
    <section aria-labelledby="more-title" className="overflow-clip py-20 lg:py-28">
      <h2
        id="more-title"
        data-title
        className="mb-10 lg:mb-14 px-(--gutter) font-display text-[clamp(2rem,4.3vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.035em]"
      >
        More projects
      </h2>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:gap-16">
        {/* a row needs enough copies to cover very wide screens while it loops */}
        <Row title="AI and machine learning" projects={ai} copies={2} />
        <Row title="Power BI dashboards" projects={dashboards} copies={2} reverse />
      </div>
    </section>
  );
}
