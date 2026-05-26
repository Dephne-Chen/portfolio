# AGENTS.md

This file is the long-term AI development memory for Dephne Chen's personal portfolio site. Future Codex sessions should read this before making changes.

## 1. Project Goal

This project is a pure static personal resume and portfolio website for 陳晏綾 Dephne.

The website supports job applications and personal branding for roles such as:

- AI Automation Specialist
- AI Workflow / Workflow Designer
- AI Automation / Process Automation
- Data Analyst / Data Analysis related roles

The positioning is not a generic resume page. It should communicate that Dephne has a business management and operations background, understands real workflow pain points, and is developing into a cross-functional practitioner who can connect AI workflow, process optimization, system integration, and data analysis.

The site should feel polished enough for recruiters, hiring managers, and collaborators to quickly understand:

- What Dephne specializes in
- Which projects prove the specialization
- How her operations, marketing, AI, cloud, and data analysis experience connect
- How to contact her without exposing unnecessary personal information

## 2. Technical Architecture

This project must remain a static frontend-only website.

Current file structure:

```text
.
├── AGENTS.md
├── index.html
├── style.css
├── script.js
└── assets/
    └── images/
        ├── profile.jpg
        └── projects/
            ├── project-01-sales-report.png
            ├── project-02-human-value.png
            ├── project-03-pilates-booking.png
            ├── project-04-cafe-chatbot.png
            ├── project-05-churn-model.png
            └── project-06-ai-kol.png
```

Core responsibilities:

- `index.html`: semantic page structure, content, section anchors, modal markup, image references.
- `style.css`: all visual design, layout, responsive behavior, hover states, animation timing, modal styling.
- `script.js`: navigation behavior, typewriter animation, scroll reveal, active nav state, project modal data and interactions.

Deployment target:

- GitHub Pages
- Google Cloud Storage static website hosting
- Any static host that can serve HTML, CSS, JS, and local assets

Do not add:

- Backend services
- Build tools unless explicitly requested
- React/Vue/Svelte or other frontend frameworks
- Package managers or dependencies
- Server-rendered logic

## 3. Design Style

The current design language is modern, minimal, professional, and portfolio-oriented.

Primary visual direction:

- Black, white, warm gray, and soft off-white surfaces
- Orange-red accent color for emphasis
- Clean SaaS / product designer / UI portfolio aesthetic
- Editorial but not decorative
- Professional enough for job applications
- Human-centered and warm, not overly technical

Current CSS design tokens:

- `--bg: #f7f6f3`
- `--surface: #ffffff`
- `--surface-soft: #f1efeb`
- `--ink: #181818`
- `--muted: #66635f`
- `--line: #dedad3`
- `--accent: #e4572e`
- `--accent-dark: #be3d1d`
- `--accent-soft: #fff0ea`
- `--radius: 8px`

Use these variables first instead of introducing one-off colors.

Avoid one-note palettes. The site should not drift into all-orange, all-beige, cyberpunk, neon, or heavy dark tech styling.

## 4. UI/UX Principles

The first screen should immediately communicate identity and positioning:

- Name: `陳晏綾 Dephne`
- The Chinese name is smaller than `Dephne`
- `Dephne` uses outlined typography
- The role line is a typewriter-style phrase:
  `AI Workflow | 流程優化 | 資料分析 | 自動化整合 | 跨域協作`
- The old separate `AI Automation Specialist` title was intentionally removed from the Hero area
- The old Hero skill pills were intentionally removed

Navigation:

- Fixed top navigation
- Smooth scrolling to sections
- Active nav state while scrolling
- Mobile hamburger menu
- About section has been removed; do not re-add it unless explicitly requested

Content hierarchy:

- Keep copy concise and recruiter-friendly
- Prioritize project proof over long self-description
- Use section headings with English kicker and Chinese title
- Avoid large instructional text explaining how to use the site

Project presentation:

- The Projects section is now a `Modern Floating Case Study Cards` wall
- It should feel like a UI/UX designer portfolio showcase, not a traditional resume card grid
- It should not look like a retro Polaroid wall
- Project cards open a modal case study with cover image, time, description, highlights, tags, and Canva PPT link

Contact:

- Contact uses a full-width two-column editorial layout with a Google Apps Script-connected front-end form UI
- Contact section currently shows editorial copy and the form only; no separate email, GitHub, or LinkedIn link pills
- Do not show phone number or detailed address

## 5. Coding Rules

General:

- Keep the site pure HTML/CSS/JavaScript.
- Preserve the three-file frontend structure unless the user explicitly asks for a larger restructure.
- Use semantic HTML where practical.
- Keep class names descriptive and consistent with current naming patterns.
- Prefer small scoped changes over broad rewrites.
- Do not remove working interactions while editing styles.

HTML rules:

- Maintain section IDs used by navigation: `home`, `projects`, `experience`, `skills`, `certificates`, `contact`.
- If a section is removed from the page, remove its nav link too.
- Keep image `alt` text meaningful.
- Project cards must remain keyboard-focusable buttons because they open modals.

CSS rules:

- Use `:root` variables for color, spacing concepts, shadows, and radius when possible.
- Preserve `letter-spacing: 0`; do not use negative letter spacing.
- Keep card radius around `8px` unless matching an existing local pattern.
- Do not nest visual cards inside other cards unless there is a clear functional reason.
- Avoid oversized hero typography inside compact UI surfaces.
- Text must not overflow buttons, cards, or modal panels on mobile.

JavaScript rules:

- Keep vanilla JS only.
- Keep project modal data in the `projects` object unless the user requests an external data file.
- When adding a project, update both `index.html` project button markup and the `projects` object in `script.js`.
- Keep ESC-to-close behavior for modal and mobile nav.
- Keep backdrop click close behavior for modal.
- Keep `prefers-reduced-motion` handling for typewriter behavior.
- After JS edits, run `node --check script.js`.

Asset rules:

- Store site images under `assets/images/`.
- Store project covers under `assets/images/projects/`.
- Use relative paths in HTML/JS so the site works on GitHub Pages and GCP Cloud Storage.
- Do not link to local absolute image paths inside deployable code.

## 6. Animation Style

Animations should be subtle and useful.

Current animation patterns:

- Smooth scroll via CSS
- Header background/shadow changes on scroll
- Hero typewriter animation loops through the full phrase as one sentence
- Scroll reveal uses `.reveal` and `.is-visible`
- Buttons lift slightly on hover
- Skill tags use light accent hover states
- Project cards lift and scale very slightly on hover
- Project cover images scale subtly on hover
- Modal fades in and scale/translates into place

Do:

- Use short transitions around `0.2s` to `0.55s`
- Keep motion calm, minimal, and premium
- Respect `prefers-reduced-motion`

Do not:

- Add bouncing, spinning, parallax-heavy, or overly playful effects
- Add animations that make resume content harder to read
- Animate layout in a way that causes text or cards to jump unpredictably

## 7. Responsive Rules

The site must remain comfortable on desktop, tablet, and mobile.

Current breakpoints:

- `max-width: 980px`
- `max-width: 760px`
- `max-width: 640px`
- `max-width: 420px`

Desktop:

- Hero uses a two-column layout: text left, image right.
- Projects use a 3-column by 2-row case study wall.
- Skills use category rows with descriptions and manually controlled single-line keyword lists.
- Certificates use a Credential Bento Grid with secondary learning tags.
- Timeline uses date column plus content column.

Tablet:

- Hero remains two-column but with reduced image width and tighter gap.
- Projects shift to 2 columns; credential bento shifts into a simpler two-column composition.
- Modal shifts from left-image/right-text to single column.
- Timeline becomes a simpler vertical format.

Mobile:

- Navigation collapses into hamburger menu.
- Hero becomes single column.
- Projects become single column with a max card width.
- Skills capability items become single column; Contact keeps the same stacked copy and form structure; certificates become compact credential rows on mobile.
- Modal becomes stacked content with image above text.
- Maintain readable line length and avoid cramped CTA buttons.

When editing responsive styles, test at least:

- Desktop width around 1200px
- Tablet width around 768px
- Mobile width around 390px

## 8. Completed Features

Current completed features:

- Static portfolio page using `index.html`, `style.css`, and `script.js`
- Fixed navigation bar with scroll state
- Mobile hamburger navigation
- Smooth section navigation
- Active nav link tracking
- Hero section with split name styling
- Repeating typewriter phrase under the name
- Updated Hero intro focused on business pain points, n8n, LLM API, Workflow Design, and operations efficiency
- Hero CTA buttons: `查看專案` and `聯絡我`
- Hero portrait currently uses a single clean composite image at `assets/images/profile-hero.png`; avoid the discarded `profile-person.png` layered experiment because it caused finger/clipping artifacts.
- About section removed
- Projects section redesigned as `Modern Floating Case Study Cards`
- Projects section uses a clean soft solid background without grid, pattern, or decorative texture
- Six project cover images are stored locally under `assets/images/projects/`
- Project cards are fully horizontal and aligned without rotation or tilt
- Project card hover lift, shadow, border accent, and image zoom
- Project modal with backdrop, close button, ESC close, and backdrop click close
- Modal left-image/right-text layout on desktop
- Modal stacked layout on smaller screens
- Project modal includes Canva PPT links for all six projects
- Experience timeline section with a lightweight education endpoint, not a separate card
- Skills section uses clean category rows with single-line keyword lists and manual arrow controls
- Credential Bento Grid with secondary learning tags
- Full-width two-column Contact section with editorial copy, subtle links, and Google Apps Script fetch POST form handling
- Minimal two-line footer with JavaScript-populated year, muted typography, and a short left-aligned divider

## 9. In-Progress / Pending Features

These are not finished product issues, but known areas likely to change:

- Project PPT cover images are currently local screenshots; future replacements should preserve the same relative asset structure and image aspect handling.
- Project links currently point to Canva view URLs. If public portfolio pages are created later, update modal buttons and labels accordingly.
- The site does not yet include downloadable resume/PDF behavior. Add only if explicitly requested.
- No automated visual regression setup exists; manual browser checks are currently the expected verification method.

## 10. Prohibited Changes

Do not:

- Add backend code, databases, API servers, or server-side rendering.
- Convert the project to React, Next.js, Vue, Svelte, or another framework without explicit approval.
- Add package manager dependencies for simple static behavior.
- Reintroduce the removed About section unless explicitly requested.
- Reintroduce the old Hero role line `AI Automation Specialist` as a separate visible title unless explicitly requested.
- Reintroduce the old Hero skill pill list.
- Change the Projects section back to retro Polaroid styling, thick white frames, pins, or a lifestyle photo wall aesthetic.
- Use heavy cyberpunk, neon, overly technical, overly cute, or student-project visual styles.
- Show phone number or detailed address.
- Use absolute local file paths in deployable HTML/CSS/JS.
- Break ESC close, backdrop close, keyboard focusability, or mobile nav behavior.
- Remove `prefers-reduced-motion` support.
- Make text overflow on mobile or hide important content behind fixed navigation.

## Maintenance Note

When a new feature is completed, update this file in the same change. Keep the document factual and aligned with the actual project state, not aspirational.
