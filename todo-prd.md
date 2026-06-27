# TODO-PRD.md

## Project: Lawctopus Course Landing Page

**Goal:** Deliver a premium, modern, conversion‑focused landing page for the *Mastering Contract Drafting & Freelancing* course, adhering to the design and technical specifications outlined in `design-prd.md` and `tech-prd.md`.

---

# Project Phases & Modules

The project is split into **four phases**. Each phase contains **modules**; each module is broken into **atomic tasks**. After completing every module, a Git commit checkpoint is created. Folder structure for each module is defined to keep the codebase organised and to enforce one‑feature‑at‑a‑time development.

---

## Phase 1 – Project Foundations

| Module | Description | Folder Structure (new/updated) | Atomic Tasks | Git Checkpoint |
|--------|-------------|--------------------------------|--------------|----------------|
| **1.1 Repository & Tooling** | Initialise repo, add tooling config files. | `/.git/`, `/.github/` (optional CI) | 1. Verify `git init` succeeded. 2. Add `.gitignore` (Node, OS artefacts). 3. Create `README.md` with project overview. 4. Commit. | `git commit -m "✅ Init repo, add README & .gitignore"` |
| **1.2 Folder Skeleton** | Create top‑level directories for assets, styles, scripts, and content. | `src/`, `src/assets/`, `src/styles/`, `src/scripts/`, `src/components/` | 1. `mkdir -p src/assets/images src/assets/icons`. 2. `mkdir -p src/styles`. 3. `mkdir -p src/scripts`. 4. `mkdir -p src/components`. 5. Commit. | `git commit -m "✅ Add project folder skeleton"` |
| **1.3 HTML Boilerplate** | Basic HTML file with meta tags, SEO basics, and placeholder sections. | `src/index.html` | 1. Create `index.html` with `<!DOCTYPE html>`, `<html lang="en">`, `<head>` (title, meta description, viewport, Open Graph). 2. Add empty `<header>`, `<main>`, `<footer>` placeholders reflecting sections from `doc-prd.md`. 3. Link `src/styles/main.css` and `src/scripts/main.js`. 4. Commit. | `git commit -m "✅ Add HTML boilerplate with SEO tags"` |
| **1.4 CSS Reset & Global Styles** | Minimal reset and global typographic token file. | `src/styles/reset.css`, `src/styles/global.css` | 1. Add modern CSS reset (e.g., `box-sizing: border-box`). 2. Define global font‑family, base font‑size, colour variables (primary, secondary, neutrals). 3. Import reset into `main.css`. 4. Commit. | `git commit -m "✅ Implement CSS reset & global design tokens"` |

---

## Phase 2 – Core Layout & Static Sections

| Module | Description | Folder Structure (new/updated) | Atomic Tasks | Git Checkpoint |
|--------|-------------|--------------------------------|--------------|----------------|
| **2.1 Navigation Bar** | Sticky navigation with logo and CTA button. | `src/components/nav/` (HTML template, CSS) | 1. Create `nav.html` with `<nav>` markup. 2. Style sticky behaviour, colour palette (orange primary CTA). 3. Add responsive breakpoints (mobile hamburger). 4. Insert component into `index.html`. 5. Commit. | `git commit -m "✅ Nav bar component – sticky, responsive"` |
| **2.2 Hero Section** | Full‑screen hero per design spec. | `src/components/hero/` | 1. Add hero markup: title, subtitle, primary & secondary CTA buttons. 2. Add gradient background, illustration placeholder. 3. Implement smooth scroll to next section on CTA. 4. Commit. | `git commit -m "✅ Hero section with primary & secondary CTAs"` |
| **2.3 Course Overview & Benefits** | Static content blocks describing the course and key benefits. | `src/components/overview/`, `src/components/benefits/` | 1. Populate HTML with headings & bullet lists from `doc‑prd.md`. 2. Style cards (rounded, soft shadow). 3. Add placeholder icons for benefits. 4. Commit. | `git commit -m "✅ Add Overview & Benefits sections"` |
| **2.4 Learning Outcomes** | List of outcomes with icons. | `src/components/outcomes/` | 1. Create card layout for each outcome. 2. Apply typography hierarchy. 3. Commit. | `git commit -m "✅ Learning outcomes section"` |
| **2.5 Instructor Section** | Instructor profile card. | `src/components/instructor/` | 1. Add markup for image, name, bio, achievements. 2. Style with balanced image‑text layout. 3. Commit. | `git commit -m "✅ Instructor profile component"` |
| **2.6 Testimonials Section** | Static testimonial cards. | `src/components/testimonials/` | 1. Create card template with photo, name, rating, review. 2. Populate with 3 placeholder testimonials. 3. Commit. | `git commit -m "✅ Testimonials static cards"` |
| **2.7 Pricing Section** | Pricing card with badge and enroll button. | `src/components/pricing/` | 1. Add original & discounted price markup. 2. Style badge, CTA button (orange primary). 3. Commit. | `git commit -m "✅ Pricing card component"` |
| **2.8 FAQ Accordion** | Simple accordion for FAQs. | `src/components/faq/` | 1. Create HTML structure for question/answer pairs. 2. Add minimal CSS for collapsed state. 3. Commit. | `git commit -m "✅ FAQ static accordion"` |
| **2.9 Footer** | Footer with company info, links, social icons. | `src/components/footer/` | 1. Add markup for sections listed in doc‑prd. 2. Style with neutral colour palette. 3. Commit. | `git commit -m "✅ Footer component"` |

---

## Phase 3 – Interactivity & Enhancements

| Module | Description | Folder Structure (new/updated) | Atomic Tasks | Git Checkpoint |
|--------|-------------|--------------------------------|--------------|----------------|
| **3.1 Smooth Scrolling & Anchor Links** | Enable smooth scroll for navigation clicks. | `src/scripts/navigation.js` | 1. Write JS to intercept anchor clicks, `scrollIntoView({behavior:"smooth"})`. 2. Import script in `index.html`. 3. Commit. | `git commit -m "✅ Smooth scrolling implementation"` |
| **3.2 CTA Button Analytics Hook** | Add data‑layer push for enrollment clicks. | `src/scripts/analytics.js` | 1. Create `trackEvent(eventName)` stub. 2. Attach to primary CTA. 3. Commit. | `git commit -m "✅ CTA click tracking stub"` |
| **3.3 Responsive Hamburger Menu** | Mobile navigation toggle. | `src/scripts/menu.js` | 1. Write JS to toggle `nav` visibility on hamburger icon. 2. Add ARIA attributes. 3. Commit. | `git commit -m "✅ Mobile hamburger navigation"` |
| **3.4 Lazy Load Images & Icons** | Optimize load time. | `src/scripts/lazyload.js` | 1. Implement IntersectionObserver to lazy‑load images in hero, testimonials, etc. 2. Add `loading="lazy"` fallback. 3. Commit. | `git commit -m "✅ Image lazy‑loading implementation"` |
| **3.5 Form Validation (Enroll Button)** | Simple email capture modal (optional). | `src/components/enroll-modal/` | 1. Add hidden modal markup. 2. Write validation script (email regex). 3. Wire CTA to open modal. 4. Commit. | `git commit -m "✅ Enroll modal with validation"` |

---

## Phase 4 – polish, QA, & Deployment

| Module | Description | Folder Structure (new/updated) | Atomic Tasks | Git Checkpoint |
|--------|-------------|--------------------------------|--------------|----------------|
| **4.1 Visual Polish & Micro‑Animations** | Subtle hover/fade effects per design spec. | `src/styles/animations.css` | 1. Add transition definitions for cards, buttons, section entrance. 2. Apply to components. 3. Commit. | `git commit -m "✅ Micro‑animations & hover effects"` |
| **4.2 Accessibility Audit** | Verify colour contrast, focus order, ARIA. | `audit/` (reports) | 1. Run axe‑core audit (or manual checklist). 2. Fix any violations. 3. Commit. | `git commit -m "✅ Accessibility fixes"` |
| **4.3 Performance Optimisation** | Minify CSS/JS, optimise images. | `build/` (generated) | 1. Add npm scripts (`npm run build`) using `csso` and `uglify-js`. 2. Convert images to WebP. 3. Commit. | `git commit -m "✅ Build scripts & asset optimisation"` |
| **4.4 SEO Enhancements** | Structured data, Open Graph tags. | `src/index.html` | 1. Add JSON‑LD schema for Course. 2. Add OG meta tags (image, title, description). 3. Commit. | `git commit -m "✅ SEO meta & structured data"` |
| **4.5 Final Testing & Cross‑Browser Check** | Verify on Chrome, Firefox, Safari, Edge. | `test/report/` | 1. Manual test checklist (layout, interactivity). 2. Capture screenshots. 3. Commit report. | `git commit -m "✅ Cross‑browser QA report"` |
| **4.6 Deployment to GitHub Pages** | Publish live site. | `/.github/workflows/` (optional CI) | 1. Create `gh-pages` branch workflow. 2. Push built assets. 3. Verify live URL. 4. Commit. | `git commit -m "✅ Deploy landing page to GitHub Pages"` |

---

# Folder Structure Overview

```
landing-page/
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ index.css
│  ├─ assets/
│  │   └─ images/
│  │       ├─ contract-drafting-hero.webp
│  │       ├─ instructor-headshot.webp
│  │       ├─ student-1.webp
│  │       ├─ student-2.webp
│  │       └─ student-3.webp
│  ├─ data/
│  │   └─ course.js
│  ├─ hooks/
│  │   └─ useScrollSpy.js
│  ├─ utils/
│  │   └─ analytics.js
│  └─ components/
│      ├─ layout/
│      │   ├─ Navbar.jsx
│      │   └─ Footer.jsx
│      ├─ sections/
│      │   ├─ Hero.jsx
│      │   ├─ CourseOverview.jsx
│      │   ├─ Benefits.jsx
│      │   ├─ LearningOutcomes.jsx
│      │   ├─ Testimonials.jsx
│      │   ├─ Pricing.jsx
│      │   └─ FAQ.jsx
│      └─ common/
│          ├─ LazyImage.jsx
│          └─ EnrollModal.jsx
├─ .gitignore
├─ README.md
├─ package.json
├─ package-lock.json
├─ vite.config.js
├─ postcss.config.js
├─ tailwind.config.js
├─ index.html
└─ .github/
    └─ workflows/
        └─ deploy.yml
```

---

# Development Guidelines

- **One feature at a time**: Only start the next module after the previous Git checkpoint is merged.
- **Branching**: Use short‑lived feature branches (`feat/nav`, `feat/hero`, …) and PR back to `main`.
- **Testing**: Manual visual QA after each module; automated linting (`eslint`, `stylelint`) can run on every commit via CI.
- **Documentation**: Update `README.md` with a running checklist of completed modules.

---

*Prepared based on `doc-prd.md`, `design-prd.md`, and `tech-prd.md`.*
