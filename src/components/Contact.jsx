import { useState } from "react";
import { Mail, Phone, Linkedin, Github, Send } from "./icons.jsx";
import Reveal from "../revel.jsx";

const CONTACT_ITEMS = [
  { icon: Mail, label: "bhawsardivya791@gmail.com", href: "mailto:bhawsardivya791@gmail.com" },
  { icon: Phone, label: "+91 7067236880", href: "tel:+917067236880" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/divya-bhawsar-166309258" },
  { icon: Github, label: "GitHub", href: "https://github.com/Divya-Bhawsar" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    const WHATSAPP_NUMBER = "917067236880"; // apna number country code ke saath, bina + ya spaces

    const handleSubmit = (e) => {
      e.preventDefault();
      setStatus("sending");
    
      const text = `New message from portfolio:%0A%0A*Name:* ${form.name}%0A*Email:* ${form.email}%0A*Message:* ${form.message}`;
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    
      setTimeout(() => {
        window.open(whatsappUrl, "_blank");
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      }, 400);
    };
  

  return (
    <section id="contact" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Let's Connect
          </h2>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal delay={100}>
            <form onSubmit={handleSubmit} className="surface rounded-2xl p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-8">
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-transparent px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 transition-colors focus:border-brand-purple"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-transparent px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 transition-colors focus:border-brand-purple"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Message"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full resize-none rounded-xl border border-slate-300 dark:border-white/10 bg-transparent px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 transition-colors focus:border-brand-purple"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-70"
                >
                  <Send className="h-4 w-4" />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                {status === "sent" && (
                  <p role="status" className="animate-[fadeIn_0.4s_ease-out] text-sm text-emerald-500">
                    Thanks — your message has been noted. I'll get back to you
                    soon.
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          <Reveal delay={200}>
            <div className="surface flex h-full flex-col justify-center gap-4 rounded-2xl p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-8">
              {CONTACT_ITEMS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 dark:text-slate-300 transition-all hover:translate-x-1 hover:bg-slate-100 dark:hover:bg-white/5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-gradient text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
