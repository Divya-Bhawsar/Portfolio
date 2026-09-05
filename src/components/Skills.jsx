
import { useEffect, useState } from "react";
import skills from "../data/skills.js";
import Reveal from "../revel.jsx";

const CATEGORIES = Object.keys(skills);

function SkillBar({ skill }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    setWidth(0);
    const t = setTimeout(() => setWidth(skill.level ?? 0), 80);
    return () => clearTimeout(t);
  }, [skill]);

  return (
    <div className="surface group flex flex-col gap-3 rounded-2xl p-4 transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold shadow-sm"
          style={{
            backgroundColor: skill.color,
            color: skill.dark ? "#111" : "#fff",
          }}
          aria-hidden="true"
        >
          {skill.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
            {skill.name}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            {skill.level ?? 0}% proficiency
          </p>
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-brand-gradient transition-[width] duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState(CATEGORIES[0]);

  return (
    <section id="skills" className="px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            <span aria-hidden="true">🧩</span> Skills
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="surface mt-6 rounded-2xl p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    active === cat
                      ? "bg-brand-gradient text-white shadow-glow"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                  }`}
                >
                  {cat}
                  <span className="ml-1.5 text-xs opacity-70">
                    {skills[cat].length}
                  </span>
                </button>
              ))}
            </div>

            <div
              key={active}
              className="mt-8 grid animate-[fadeIn_0.4s_ease-out] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {skills[active].map((skill) => (
                <SkillBar key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

