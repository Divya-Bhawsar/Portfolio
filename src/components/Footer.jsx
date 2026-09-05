import { Heart } from "./icons.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-white/10 px-6 py-6">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-1.5 text-center text-sm text-slate-500 dark:text-slate-400">
        © {year} Divya Bhawsar. All rights reserved.
        <Heart className="h-3.5 w-3.5 text-brand-pink" />
      </p>
    </footer>
  );
}