
import education from "../data/education.js";
import Reveal from "../revel.jsx";

export default function Education() {
  return (
    <section id="education" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            <span aria-hidden="true">🎓</span> Education
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="surface mt-6 rounded-2xl p-8 shadow-sm transition-shadow hover:shadow-lg">
            <ol className="relative ml-3 border-l-2 border-slate-200 dark:border-white/10">
              {education.map((edu, i) => (
                <Reveal key={edu.id} delay={150 + i * 120} as="li" className="mb-8 ml-6 last:mb-0">
                  <span className="absolute -left-[29px] mt-1.5 h-4 w-4 rounded-full bg-brand-gradient ring-4 ring-white dark:ring-base-darkcard" />
                  <p className="text-xs font-medium uppercase tracking-wide text-brand-purple">
                    {edu.years}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {edu.degree} — {edu.school}, {edu.university}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {edu.fullDegree}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
