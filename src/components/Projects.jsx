import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import projects from "../data/projects.js";
import {
  Github,
  ExternalLink,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "./icons.jsx";
import Reveal from "../revel.jsx";

function ProjectCard({ project }) {
  return (
    <article className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
      <div className="surface group relative flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
        {/* Category badge */}
        <span className="absolute left-3 top-3 z-10 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">
          {project.category}
        </span>

        {/* Featured badge */}
        {project.featured && (
          <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-white/90 dark:bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-purple shadow-sm backdrop-blur">
            <Sparkles className="h-3 w-3" />
            Featured
          </span>
        )}

        {/* Project Header */}
        <div
          className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
        >
          {project.image && (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                if (e.currentTarget.nextElementSibling) {
                  e.currentTarget.nextElementSibling.style.display = "flex";
                }
              }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <span
            style={{ display: project.image ? "none" : "flex" }}
            className="h-full w-full items-center justify-center px-5 text-center font-display text-base font-semibold text-white/95 transition-transform duration-500 group-hover:scale-105"
          >
            {project.title}
          </span>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/45 to-transparent" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {project.title}
          </h3>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.description}
          </p>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-gradient px-3 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}

            {project.watchDemo && (
              <a
                href={project.watchDemo}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-brand-gradient px-3 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                ▶ Watch Demo
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-100 dark:hover:bg-white/5"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category))],
    []
  );

  const [filter, setFilter] = useState("All");
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter]
  );

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: 0 });
    const raf = requestAnimationFrame(updateScrollState);
    window.addEventListener("resize", updateScrollState);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [filter, visible.length, updateScrollState]);

  const slideBy = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector("article");
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section id="projects" className="px-6 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Heading + Filters */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              <span aria-hidden="true">🚀</span> Featured Projects
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    filter === cat
                      ? "bg-brand-gradient text-white shadow-glow"
                      : "border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Horizontal Carousel */}
        {visible.length > 0 ? (
          <Reveal delay={100}>
            <div className="relative mt-6">
              <div
                ref={trackRef}
                key={filter}
                onScroll={updateScrollState}
                className="no-scrollbar flex animate-[fadeIn_0.4s_ease-out] items-stretch gap-6 overflow-x-auto scroll-smooth py-2 snap-x snap-mandatory"
              >
                {visible.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>

              {/* Carousel Controls */}
              {(canScrollLeft || canScrollRight) && (
                <div className="mt-4 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => slideBy(-1)}
                    disabled={!canScrollLeft}
                    aria-label="Previous project"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 transition-all hover:border-brand-purple hover:text-brand-purple disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => slideBy(1)}
                    disabled={!canScrollRight}
                    aria-label="Next project"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 transition-all hover:border-brand-purple hover:text-brand-purple disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        ) : (
          <p className="mt-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}