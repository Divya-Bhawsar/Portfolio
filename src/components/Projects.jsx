import { useMemo, useState } from "react";
import projects from "../data/projects.js";
import { Github, ExternalLink, Sparkles } from "./icons.jsx";
import Reveal from "../revel.jsx";

export default function Projects() {
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category))],
    []
  );

  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">

            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              <span aria-hidden="true">🚀</span> Featured Projects
            </h2>

            <div className="flex flex-wrap gap-2">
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

        {/* Projects */}
        <div
          key={filter}
          className="mt-6 grid animate-[fadeIn_0.4s_ease-out] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visible.map((project, i) => (
            <Reveal key={project.id} delay={i * 90} as="article">

              <div className="surface group relative flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">

                {/* Featured */}
                {project.featured && (
                  <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-white/90 dark:bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-purple shadow-sm backdrop-blur">
                    <Sparkles className="h-3 w-3" />
                    Featured
                  </span>
                )}

                {/* Project Header */}
                <div
                  className={`flex h-32 items-center justify-center bg-gradient-to-br ${project.gradient} text-center text-sm font-semibold text-white/90 px-4 transition-transform duration-500 group-hover:scale-105`}
                >
                  {project.title}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">

                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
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

                    {/* Live Demo */}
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

                    {/* Watch Demo */}
                    {project.watchDemo && (
                      <a
                        href={project.watchDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-brand-gradient px-2 py-2 text-xs font-semibold text-white"
                     //   className="flex flex-1 items-center gap-1.2 rounded-lg bg-brand-gradient px-3 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
                      >
                        ▶ Watch Demo
                      </a>
                    )}

                    {/* GitHub */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-100 dark:hover:bg-white/5"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>

                  </div>

                </div>
              </div>

            </Reveal>
          ))}
        </div>

        {/* Empty */}
        {visible.length === 0 && (
          <p className="mt-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No projects in this category yet.
          </p>
        )}

      </div>
    </section>
  );
}