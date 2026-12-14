import Reveal from "../revel.jsx";

export default function About() {
  return (
    <section id="about" className="px-6 py-0">
      <div className="mx-auto max-w-6xl">

        <Reveal>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            <span aria-hidden="true">🧑‍💻</span> About Me
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="surface mt-6 grid gap-8 rounded-2xl p-8 shadow-sm transition-shadow hover:shadow-lg md:grid-cols-3">

            {/* About Text */}
            <div className="text-slate-600 dark:text-slate-300 md:col-span-2 space-y-4">

              <p>
                I'm a Full Stack Web Developer with an MCA completed from
                SVIMS, RGPV University, and a BCA background from Government Holkar
                Science College Indore, DAVV University.
              </p>

              <p>
                I enjoy building responsive, user-friendly and practical web
                applications using both frontend and backend technologies. I
                like working with databases, APIs, modern web interfaces, and
                Generative AI to turn real-world ideas into useful solutions.
              </p>

              <p>
                Most recently, I built{" "}
                <strong className="text-brand-purple">Vidya Motion</strong>, an
                AI-powered educational motion graphics generator built with
                Next.js 15, TypeScript, Google Gemini API, Remotion, Edge-TTS,
                FFmpeg, and MongoDB Atlas that transforms STEM concepts into
                60–90 second vertical animated explainer videos. Previously, I
                also developed{" "}
                <strong className="text-brand-pink">Alumni Connect</strong> for
                my college to help manage alumni profiles, events, jobs, and
                communication.
              </p>

              <p>
                I am continuously improving my skills in full-stack development
                and AI integration, and I'm looking for opportunities where I
                can learn, contribute, and grow as a Full Stack Web Developer.
              </p>

            </div>

            {/* Details */}
            <ul className="space-y-3 text-sm">

              <li className="flex justify-between border-b border-slate-200 dark:border-white/10 pb-2">
                <span className="text-slate-500 dark:text-slate-400">
                  Education
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  MCA — Completed
                </span>
              </li>

              <li className="flex justify-between border-b border-slate-200 dark:border-white/10 pb-2">
                <span className="text-slate-500 dark:text-slate-400">
                  Degree
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  SVIMS, RGPV University
                </span>
              </li>

              <li className="flex justify-between border-b border-slate-200 dark:border-white/10 pb-2">
                <span className="text-slate-500 dark:text-slate-400">
                  Focus
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  Full Stack &amp; AI Apps
                </span>
              </li>

              <li className="flex justify-between border-b border-slate-200 dark:border-white/10 pb-2">
                <span className="text-slate-500 dark:text-slate-400">
                  Recent Project
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  Vidya Motion
                </span>
              </li>

              <li className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">
                  Open to
                </span>

                <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-100">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Jobs & Internships
                </span>
              </li>

            </ul>

          </div>
        </Reveal>

      </div>
    </section>
  );
}