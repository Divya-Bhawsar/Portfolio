# Divya Bhawsar — Portfolio

A React + Vite + Tailwind CSS portfolio site with a dark/light theme toggle,
matching the provided design (purple → pink → blue gradient accents on a
dark hero, cards for projects/skills/education, and a contact form).

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Structure

```
portfolio/
├── public/
├── src/
│   ├── assets/
│   │   ├── images/        # put your photo, project screenshots, etc. here
│   │   └── icons/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── icons.jsx      # small inline SVG icon set (no extra deps)
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── education.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Customizing

- **Photo**: the hero currently shows a gradient "DB" placeholder avatar
  (no photo of a real person is bundled). Drop your photo into
  `src/assets/images/`, import it in `Hero.jsx`, and swap the placeholder
  `<div>` for an `<img>` tag.
- **Resume**: put your PDF at `public/resume.pdf` — the "Download Resume"
  button already links to `/resume.pdf`.
- **Content**: edit `src/data/projects.js`, `src/data/skills.js`, and
  `src/data/education.js` to update your projects, skills, and education
  history without touching component code.
- **Colors**: the palette lives in `tailwind.config.js` under
  `theme.extend.colors.brand` and `backgroundImage['brand-gradient']`.
- **Contact form**: `Contact.jsx` currently only shows a success message on
  submit. Wire it up to a backend of your choice (Formspree, EmailJS, your
  own API route, etc.) inside `handleSubmit`.
