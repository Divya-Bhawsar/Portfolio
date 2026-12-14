// Minimal hand-rolled icon set (stroke-based, 24x24 viewBox) so the project
// has zero extra runtime dependencies. Each icon accepts standard SVG props.

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const Github = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </svg>
);

export const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 11v5M8 8v.01M12 16v-3.2c0-1.3.9-1.8 1.8-1.8s1.7.5 1.7 1.9V16" />
  </svg>
);

export const Mail = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const Code = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
  </svg>
);

export const Rocket = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1Z" />
    <path d="M12 15l-3-3c1-4 3.5-9 9-11 2 5.5-3 8-11 9l3 3c4.5-.5 8-2.5 10.5-5.5-1.5 4.5-4.5 7-8.5 7.5Z" />
  </svg>
);

export const Download = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16" />
  </svg>
);

export const ArrowUp = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M12 19V5m0 0-6 6m6-6 6 6" />
  </svg>
);

export const ExternalLink = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M14 4h6v6M20 4l-9 9M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
  </svg>
);

export const Menu = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const X = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const Sun = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const Moon = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
  </svg>
);

export const GraduationCap = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="m2 9 10-5 10 5-10 5-10-5Z" />
    <path d="M6 11v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5M22 9v6" />
  </svg>
);

export const Sparkles = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M12 3v4M12 17v4M4 12H2M6.3 6.3 4.9 4.9M17.7 6.3l1.4-1.4M6.3 17.7l-1.4 1.4M17.7 17.7l1.4 1.4M22 12h-2" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const Heart = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
    <path d="M12 21s-6.7-4.3-9.3-8.2C1 10 1.6 6.7 4.3 5.2 6.6 4 9.3 4.7 12 8c2.7-3.3 5.4-4 7.7-2.8 2.7 1.5 3.3 4.8 1.6 7.6C18.7 16.7 12 21 12 21Z" />
  </svg>
);

export const Calendar = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);

export const Layers = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5" />
  </svg>
);

export const Send = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="m3 11 18-8-8 18-2-8-8-2Z" />
  </svg>
);

export const Phone = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 2 6a2 2 0 0 1 2-2Z" />
  </svg>
);
export const MouseScroll = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <rect x="7" y="2" width="10" height="16" rx="5" />
    <path d="M12 6v3" />
  </svg>
);

export const ChevronDown = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronLeft = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export const ChevronRight = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const Diamond = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
    <path d="M12 2 3 12l9 10 9-10Z" />
  </svg>
);