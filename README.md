# Ayush Gaikwad — Portfolio Website

A polished, recruiter-facing portfolio website for **Ayush Anil Gaikwad**, Senior Accountant. Built with **React + Vite + TypeScript + Tailwind CSS 4**, featuring scroll-triggered animations, a navy + gold finance-professional design system, and a working contact form.

## Tech Stack

- **React 19** + **Vite 6** — fast dev server and builds
- **TypeScript 5** — strict typing throughout
- **Tailwind CSS 4** — utility-first styling via `@tailwindcss/vite`
- **Framer Motion** — scroll-reveal & staggered animations, animated stat counters
- **Lucide React** — icon set
- **Radix UI Toast** — accessible toast notifications (shadcn/ui pattern)

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (defaults to http://localhost:5173)
npm run dev

# 3. Build for production (outputs to dist/)
npm run build

# 4. Preview the production build locally
npm run preview
```

> You can replace `npm` with `pnpm`, `yarn`, or `bun` — the lockfile is not pinned.

## Project Structure

```
react-portfolio/
├── index.html                  # HTML shell + Google Fonts (Playfair + Inter + Geist Mono)
├── public/
│   ├── ayush-profile-square.jpg  # 1:1 square profile photo (hero)
│   ├── ayush-profile.jpg         # Original 4:5 portrait (unused, kept for reference)
│   └── logo.svg                  # AG monogram favicon
├── src/
│   ├── main.tsx                 # React root
│   ├── App.tsx                  # Composes all sections
│   ├── index.css                # Tailwind import + design tokens + utilities
│   ├── lib/
│   │   └── utils.ts             # cn() classname merge helper
│   ├── hooks/
│   │   └── use-toast.ts         # Toast state hook (shadcn/ui pattern)
│   └── components/
│       ├── ui/
│       │   ├── toast.tsx        # Radix toast primitives
│       │   └── toaster.tsx      # Toast viewport
│       └── portfolio/
│           ├── navbar.tsx       # Sticky scroll-aware nav + mobile menu
│           ├── hero.tsx         # Hero with name, tagline, photo, animated stat counters
│           ├── about.tsx        # Professional summary, strengths, languages, hobbies
│           ├── experience.tsx   # Vertical timeline of 4 roles
│           ├── skills.tsx       # Animated proficiency bars + competency chips
│           ├── achievements.tsx # 6 outcome cards on dark navy
│           ├── education.tsx    # B.Com / HSC / SSC cards
│           ├── contact.tsx      # Contact info + working form (composes mailto draft)
│           ├── footer.tsx       # Brand, social, nav, back-to-top
│           ├── section-heading.tsx  # Reusable section heading
│           ├── reveal.tsx       # Framer Motion scroll-reveal wrapper
│           ├── counter.tsx      # Animated number counter
│           └── data.ts          # ALL resume content — edit here to update
├── vite.config.ts              # Vite + React + Tailwind + @/ path alias
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── eslint.config.js
└── package.json
```

## Editing Content

All resume content (name, contact, summary, experience, skills, achievements, education) lives in **`src/components/portfolio/data.ts`**. Edit that single file to update any text on the site.

## Editing the Photo

The hero displays `/public/ayush-profile-square.jpg` — a 976×976 (1:1) crop of the original portrait. To replace it:

1. Drop your new square photo at `public/ayush-profile-square.jpg` (keep the same name, or update the `src` in `src/components/portfolio/hero.tsx`).
2. Recommended size: ≥ 800×800 px, 1:1 aspect ratio.

## Design System

- **Palette**: deep navy `#0B203D` + warm gold `#C9A961` + warm off-white `#FCFAF8`
- **Typography**: Playfair Display (serif headings) + Inter (sans body) + Geist Mono (numbers)
- **Section rhythm**: alternating dark navy hero/achievements with light about/skills sections

## License

Personal portfolio for Ayush Anil Gaikwad. All rights reserved.
