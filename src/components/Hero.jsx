import { useEffect, useState } from "react";
import {
  Github, Linkedin, Mail, Code, Rocket, Download, Calendar, Heart,
  MouseScroll, ChevronDown, Diamond,
} from "./icons.jsx";
import education from "../data/education.js";
import Reveal from "../revel.jsx";
import useCountUp from "../usecountup.js";

const ROLES = [
  "Full Stack Web Developer",
  "AI Full-Stack Developer",
  "GenAI Developer",
  "React Developer",
  "Python Developer",
  "PHP Developer",
  "Problem Solver",
];

const STATS = [
  { icon: Rocket, label: "Projects Completed", sub: "Real-world solutions", end: 5, suffix: "+" },
  { icon: Calendar, label: "Years of Learning", sub: "Continuous growth", end: 2, suffix: "+" },
  { icon: Code, label: "Technologies", sub: "Always exploring", end: 10, suffix: "+" },
  { icon: Heart, label: "Problem Solver", sub: "Love to code", text: "Passionate" },
];

const SOCIALS = [
  { icon: Github, href: "https://github.com/Divya-Bhawsar", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/divya-bhawsar-166309258", label: "LinkedIn" },
  { icon: Mail, href: "mailto:divya@example.com", label: "Email" },
  { icon: Code, href: "#projects", label: "View code" },
];

function TypingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    const full = ROLES[roleIndex];
    let timeout;

    if (phase === "typing") {
      if (text.length < full.length) {
        timeout = setTimeout(() => setText(full.slice(0, text.length + 1)), 55);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), 1400);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 700);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(full.slice(0, text.length - 1)), 30);
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [text, phase, roleIndex]);

  return (
    <span className="text-gradient">
      {text}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-brand-purple align-middle" style={{ height: "1em" }} />
    </span>
  );
}

function StatCard({ stat }) {
  const { ref, display } = useCountUp(stat.end ?? 0, { suffix: stat.suffix ?? "" });
  return (
    <div ref={ref} className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow">
        <stat.icon className="h-5 w-5" />
      </span>
      <div>
        <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {stat.text ?? display}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
        {stat.sub && (
          <p className="text-[11px] text-slate-400 dark:text-slate-500">{stat.sub}</p>
        )}
      </div>
    </div>
  );
}

/* ---- Space / nebula background: orbs + stars + constellation lines ---- */
/* ---- Background: pastel nebula in light mode, neon nebula in dark mode ---- */
/* ---- Background: pastel nebula (light) / neon nebula (dark) ---- */
/* ---- Background: pastel nebula (light) / neon nebula (dark) ---- */
function HeroBackground() {
  const starsLight =
    "radial-gradient(2px 2px at 40px 60px, #a855f7, transparent), " +
    "radial-gradient(2px 2px at 140px 20px, #ec4899, transparent), " +
    "radial-gradient(1.5px 1.5px at 200px 140px, #a855f7, transparent), " +
    "radial-gradient(1.5px 1.5px at 260px 90px, #3b82f6, transparent), " +
    "radial-gradient(2px 2px at 320px 200px, #ec4899, transparent), " +
    "radial-gradient(1.5px 1.5px at 60px 180px, #a855f7, transparent), " +
    "radial-gradient(1.5px 1.5px at 380px 40px, #3b82f6, transparent)";

  const starsDark =
    "radial-gradient(1.5px 1.5px at 40px 60px, white, transparent), " +
    "radial-gradient(1.5px 1.5px at 140px 20px, white, transparent), " +
    "radial-gradient(1px 1px at 200px 140px, white, transparent), " +
    "radial-gradient(1px 1px at 260px 90px, white, transparent), " +
    "radial-gradient(1.5px 1.5px at 320px 200px, white, transparent), " +
    "radial-gradient(1px 1px at 60px 180px, white, transparent), " +
    "radial-gradient(1px 1px at 380px 40px, white, transparent), " +
    "radial-gradient(1px 1px at 440px 160px, white, transparent), " +
    "radial-gradient(1px 1px at 100px 240px, white, transparent)";

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#f3e8ff_0%,_#ffffff_55%)] dark:bg-[#0a0a12]" />

      {/* corner orbs — sized/positioned like the reference */}
      <div className="absolute -left-32 -top-20 h-[26rem] w-[26rem] rounded-full bg-purple-300/50 blur-[100px] dark:bg-gradient-to-br dark:from-fuchsia-600/60 dark:to-purple-700/50 dark:blur-[110px]" />
      <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-pink-300/50 blur-[90px] dark:bg-pink-500/50 dark:blur-[100px]" />
      <div className="absolute -bottom-24 -left-20 hidden h-80 w-80 rounded-full dark:block dark:bg-purple-600/40 dark:blur-[100px]" />
      <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-blue-300/40 blur-[100px] dark:bg-gradient-to-tr dark:from-blue-600/50 dark:to-purple-600/40 dark:blur-[110px]" />
      <div className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-purple/20 blur-[120px] dark:bg-brand-purple/15" />

      {/* stars */}
      <div
        className="absolute inset-0 block opacity-70 dark:hidden"
        style={{ backgroundImage: starsLight, backgroundRepeat: "repeat", backgroundSize: "400px 280px" }}
      />
      <div
        className="absolute inset-0 hidden opacity-70 dark:block"
        style={{ backgroundImage: starsDark, backgroundRepeat: "repeat", backgroundSize: "440px 300px" }}
      />

      {/* constellation lines — top-left cluster, like the reference */}
      <svg className="absolute left-0 top-0 hidden h-[26rem] w-[26rem] opacity-30 dark:block" viewBox="0 0 400 400">
        <line x1="60" y1="90" x2="130" y2="150" stroke="white" strokeWidth="1" />
        <line x1="130" y1="150" x2="90" y2="230" stroke="white" strokeWidth="1" />
        <line x1="130" y1="150" x2="210" y2="130" stroke="white" strokeWidth="1" />
        <line x1="210" y1="130" x2="260" y2="190" stroke="white" strokeWidth="1" />
        <circle cx="60" cy="90" r="2" fill="white" />
        <circle cx="130" cy="150" r="2" fill="white" />
        <circle cx="90" cy="230" r="2" fill="white" />
        <circle cx="210" cy="130" r="2" fill="white" />
        <circle cx="260" cy="190" r="2" fill="white" />
      </svg>

      {/* flowing wave-grid mesh — bottom, pink-to-purple, curvy like the reference */}
      <svg
        className="absolute inset-x-0 bottom-0 h-56 w-full opacity-25 dark:opacity-70"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="55%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        {[40, 80, 120, 160, 200, 240, 280].map((y, i) => (
          <path
            key={y}
            d={`M0,${y + 20} C150,${y - 30} 300,${y + 40} 450,${y - 10} C600,${y - 50} 750,${y + 30} 900,${y - 20} C1050,${y - 50} 1150,${y + 10} 1200,${y}`}
            fill="none"
            stroke="url(#waveGrad)"
            strokeWidth="1"
            opacity={0.25 + i * 0.08}
          />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={i}
            x1={i * 92}
            y1="0"
            x2={i * 92 - 60}
            y2="300"
            stroke="url(#waveGrad)"
            strokeWidth="0.5"
            opacity="0.2"
          />
        ))}
      </svg>
    </div>
  );
}
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-10 pt-14 md:pt-20">
      <HeroBackground />

      {/* "Scroll Down" vertical indicator — left edge, desktop only */}
      <div className="pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
        <span
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll Down
        </span>
        <span className="h-16 w-px bg-gradient-to-b from-slate-400/60 to-transparent dark:from-slate-500/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-brand-purple" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Left: copy */}
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 px-4 py-1.5 text-sm text-slate-600 dark:text-slate-300">
            👋 Hello, I'm
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-gradient sm:text-5xl lg:text-6xl">
            Divya Bhawsar
          </h1>

          <p className="mt-3 flex min-h-[2em] items-center text-xl font-semibold text-slate-800 dark:text-slate-100 sm:text-2xl">
            <TypingRole />
          </p>

          <p className="mt-5 max-w-md text-slate-600 dark:text-slate-400">
            I build responsive, AI-powered, and scalable web applications
            that solve real-world problems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.03] hover:shadow-[0_0_80px_15px_rgba(139,92,246,0.35)]"
            >
              <Rocket className="h-4 w-4" /> View My Work
            </a>
            <a
              href="/Divya_bhawsar_full-resume.pdf"
              download="Divya_Bhawsar.pdf"
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-100 dark:hover:bg-white/5"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /> Download Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
             <a 
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-purple hover:text-brand-purple hover:shadow-glow"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </Reveal>

        {/* Right: photo ring + education mini-cards */}
        <Reveal delay={150} className="relative flex justify-center md:justify-end">
          <div className="absolute -z-10 h-72 w-72 rounded-full bg-brand-gradient opacity-30 blur-3xl animate-spin-slow sm:h-80 sm:w-80" />

          <div className="relative flex items-center gap-6">
            <div className="relative h-56 w-56 sm:h-64 sm:w-64">
              <div className="h-full w-full animate-float rounded-full bg-gradient-to-tr from-brand-purple via-brand-pink to-brand-blue p-[5px] shadow-glow">
                <div className="h-full w-full rounded-full bg-base-light p-1 dark:bg-base-dark">
                  <img
                    src="/divya.png"
                    alt="Divya Bhawsar"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextElementSibling.style.display = "flex";
                    }}
                    className="h-full w-full rounded-full object-cover"
                  />
                  <div className="hidden h-full w-full items-center justify-center rounded-full bg-brand-gradient">
                    <span className="font-display text-6xl font-bold text-white">DB</span>
                  </div>
                </div>
              </div>

              {/* decorative diamond accent — matches the small marker on the ring in the reference */}
              <span className="absolute bottom-6 right-5 flex h-9 w-9 items-center justify-center rounded-full border-4 border-base-light bg-white shadow-glow dark:border-base-dark">
                <Diamond className="h-4 w-4 text-brand-purple" />
              </span>
            </div>

            <div className="hidden flex-col gap-4 lg:flex">
              {education.map((edu, i) => (
                <Reveal key={edu.id} delay={200 + i * 120}>
                  <div className="surface relative w-56 overflow-hidden rounded-2xl p-4 shadow-sm transition-transform hover:-translate-y-1">
                    <span className="absolute right-0 top-0 h-full w-1 bg-brand-gradient" />
                    <div className="flex items-center gap-2 text-sm font-bold text-brand-pink">
                      🎓 {edu.degree}
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                      {edu.school}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {edu.university}
                    </p>
                    <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                      {edu.years}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Stats bar */}
      <Reveal delay={250} className="surface mx-auto mt-8 grid max-w-6xl grid-cols-2 gap-6 rounded-2xl p-6 shadow-sm sm:grid-cols-4">
        {STATS.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </Reveal>

      {/* mouse scroll indicator — bottom center, matches the reference */}
      <div className="mt-6 hidden justify-center md:flex">
        <a href="#about" aria-label="Scroll to About section" className="flex flex-col items-center gap-2 text-slate-400 dark:text-slate-500">
          <MouseScroll className="h-7 w-7 animate-bounce" />
          <ChevronDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}