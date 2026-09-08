# Dhruv Tapaniya Portfolio — V2 Redesign Specification

## 0. Purpose

Redesign the existing portfolio from a visually interesting personal/experimental website into a **high-end developer portfolio** that is:

- immediately understandable to recruiters
- strongly centered on projects and proof of work
- visually distinctive without becoming distracting
- personal without becoming overly philosophical
- optimized for desktop and mobile
- fast, accessible, and production-ready
- easy to extend with new projects later

### Core positioning

> **Dhruv Tapaniya — Computer Engineering Student building Mobile & AI-powered products.**

### Core design principle

> **Make visitors remember Dhruv and what he built, not just the website.**

The site should communicate:

1. Who Dhruv is
2. What Dhruv builds
3. What technologies Dhruv works with
4. Which projects demonstrate those skills
5. What Dhruv has done professionally
6. How to contact him

---

# 1. What Changes From the Current Website

## Keep

- Strong personal visual identity
- Sanskrit / Indian-rooted identity
- Premium editorial feel
- Dark/light visual contrast where useful
- Smooth motion
- Large typography
- Distinctive visual details

## Reduce

- Large philosophical introductions
- Repeated Sanskrit verses
- Overly long text blocks
- Excessive navigation items
- Generic skill clouds
- Decorative animation with no purpose
- Redundant project presentation
- Older projects receiving the same visual weight as flagship projects

## Remove as major sections

- Philosophy
- Future

These can be represented through a small personal statement inside About.

---

# 2. New Information Architecture

## Primary navigation

```text
Work
About
Experience
Contact
Resume ↗
```

### Do not use

```text
About
Skills
Projects
Journey
Philosophy
Future
Contact
```

The navigation must be short enough to understand instantly.

---

# 3. Homepage Structure

The homepage should follow this exact hierarchy:

```text
1. Navbar
2. Hero
3. Selected Work
4. Additional Projects
5. About
6. Experience
7. Contact
8. Footer
```

Projects should dominate the page.

Target approximate content emphasis:

```text
Hero                 15%
Selected Work        45%
Additional Work       8%
About                12%
Experience             8%
Contact               8%
Footer                4%
```

The exact percentages are not rigid, but the visual priority must clearly favor projects.

---

# 4. Navbar

## Content

**Left**

```text
Dhruv Tapaniya
```

Optional small Sanskrit signature:

```text
॥ श्री ॥
```

**Right**

```text
Work   About   Experience   Contact   Resume ↗
```

## Behavior

- Sticky on scroll
- Transparent/blurred at top if appropriate
- Becomes slightly more solid after scrolling
- Hide/reduce on downward mobile scroll if needed
- Keep Resume accessible on desktop
- On mobile use a simple menu sheet/drawer

## Important

Do not add extra menu categories just to fill navigation space.

---

# 5. Hero Section

## Primary goal

Within approximately 3–5 seconds, the visitor should understand:

> Dhruv is a Computer Engineering student who builds mobile and AI products.

## Recommended copy

### Eyebrow

```text
॥ श्री ॥
```

or

```text
COMPUTER ENGINEERING • MOBILE • AI
```

### Main heading

```text
Dhruv Tapaniya
```

### Main statement

```text
I build mobile & AI-powered products.
```

### Supporting text

```text
Computer Engineering student focused on turning ideas into
well-designed, useful software.
```

### Tech line

```text
Flutter · Dart · Firebase · AI · Python
```

### CTAs

```text
View My Work
Download Resume
```

### Social links

```text
GitHub
LinkedIn
Email
```

## Hero layout

Preferred:

```text
LEFT
Name
Main statement
Supporting text
Tech line
CTAs

RIGHT
Personal visual / abstract mark / subtle portrait / product composition
```

On smaller screens, stack vertically.

## Hero visual rule

The hero visual must support identity, not become the main attraction.

Avoid:

- oversized 3D scenes
- distracting particles
- continuously moving background graphics
- complicated interactive toys

---

# 6. Sanskrit / Personal Identity Treatment

This is a differentiator and should **not** be removed.

However, it should become a signature rather than the main content.

## Good placements

- tiny logo/signature in navbar
- eyebrow above hero
- subtle section dividers
- footer detail
- one concise line in About

## Bad placement

Do not force visitors to read multiple long Sanskrit verses before seeing:

- Dhruv's name
- what he builds
- projects
- resume

## Rule

```text
Personal identity = 20%
Professional portfolio = 80%
```

---

# 7. Selected Work

## Section title

```text
Selected Work
```

Optional supporting line:

```text
A few products I've designed and built.
```

Do not use generic wording such as:

```text
Things I've made
My creative experiments
My digital universe
```

---

# 8. Featured Project Order

The featured projects must be reordered.

## Featured #1 — AI Finance Coach

This should be the first project because it demonstrates:

- AI
- product thinking
- application development
- data / logic
- interface design
- real-world problem solving

## Featured #2 — DukanWala

This should be the second project because it demonstrates:

- Flutter
- Firebase
- e-commerce / hyperlocal product thinking
- multi-user flows
- AI-assisted discovery
- UI/UX

## Featured #3 — Moodify

This should be the third project because it demonstrates:

- Flutter
- Firebase
- state management / persistence
- polished UI
- user interaction flows

## Secondary

```text
SignSpeak
DhanRakshak
```

Older or less strategically important work should not compete visually with the main three.

---

# 9. Featured Project Card Structure

Every flagship project needs the same information hierarchy.

```text
01

PROJECT NAME

One-sentence product statement

[Large visual / mockups]

Short supporting description

TECH STACK

Problem
Solution
My Role

View Case Study →
GitHub →
Live Demo →  (only when available)
```

## Example — DukanWala

```text
02

DUKANWALA

Hyperlocal commerce platform connecting customers
with nearby local shops.

[Large mobile UI composition]

Flutter · Firebase · AI

Problem
Local shops need a simple digital way to reach
nearby customers.

Solution
A hyperlocal shopping experience focused on nearby
inventory and intelligent product discovery.

My Role
Product design, Flutter development, Firebase
integration, and feature implementation.

View Case Study →
GitHub →
```

Do not overload the card with paragraphs.

---

# 10. Project Visuals

## Highest priority

Use **real screenshots from the actual products**.

Do not use:

- stock screenshots
- random UI kit mockups
- unrelated imagery
- generic AI-generated app screens

## Preferred composition

For mobile projects:

```text
1 large hero phone
+
1–2 secondary phones/screens
+
subtle background shape or grid
```

For AI projects:

```text
main interface screenshot
+
conversation / analysis panel
+
small supporting UI
```

## Visual hierarchy

The project visual should be larger than the body copy.

---

# 11. Project Case Study Pages

Every flagship project should have its own detailed case-study page.

## Case study structure

```text
Project Hero
↓
Overview
↓
Problem
↓
Goal / Idea
↓
My Role
↓
Design
↓
Technical Architecture
↓
Key Features
↓
Challenges
↓
Implementation
↓
Results / Current State
↓
Lessons Learned
↓
Links
```

---

# 12. Case Study Hero

Example:

```text
DUKANWALA

Hyperlocal commerce built around local shops.

Flutter · Firebase · AI

[Hero product visual]

A platform designed to connect nearby customers
with local stores through a simple mobile experience.
```

Then immediately provide:

```text
Role
Product Designer + Developer

Platform
Android / Mobile

Stack
Flutter · Dart · Firebase · AI
```

---

# 13. Case Study — Problem Section

Every project must explain the problem before the solution.

Example:

```text
The Problem

Local shops often have limited digital visibility.
Customers may also struggle to quickly discover
what is available nearby.

The product was designed around a simple question:

How can local commerce become easier to discover
without removing the trust of the neighborhood shop?
```

Keep this concise.

---

# 14. Case Study — My Role

Never use vague wording such as:

```text
I worked on the project.
```

Use specific ownership.

Example:

```text
My Role

I handled product UI design, Flutter implementation,
Firebase integration, application flows, and feature development.
```

Only claim responsibilities that are actually true.

---

# 15. Case Study — Technical Architecture

Show technical thinking where relevant.

Possible sections:

```text
Frontend
Flutter / Dart

Backend
Firebase / Firestore

AI
LLM / AI API integration

Storage
Firestore / local persistence

Tools
Git / GitHub / Figma
```

For advanced projects include a simple architecture diagram.

Avoid turning the case study into a code dump.

---

# 16. Case Study — Challenges

This section is extremely important because it demonstrates engineering thinking.

Use a format like:

```text
Challenge
What was difficult?

Decision
What approach did I try?

Result
What changed after implementation?
```

Example:

```text
Challenge
Keeping application state synchronized with
remote Firebase data.

Decision
Separated local state changes from server persistence
and handled optimistic updates carefully.

Result
Reduced UI inconsistency and made the interaction
feel more responsive.
```

Only use technically accurate examples.

---

# 17. Additional Projects

After the flagship work, create a compact section:

```text
Other Work
```

Use a grid or list.

Example:

```text
SignSpeak
AI / ML accessibility project
Python · ML

DhanRakshak
Finance-focused application
Flutter · Firebase
```

These should use smaller visuals than the featured projects.

---

# 18. About Section

## Section title

```text
About
```

## Recommended copy

```text
I'm Dhruv, a Computer Engineering student focused on
building mobile applications and AI-powered products.

I enjoy taking an idea from interface design through
development and turning it into working software.

My current interests sit around Flutter, AI, Firebase,
product design, and practical software development.
```

Do not use:

```text
I am a passionate, hardworking, enthusiastic individual...
```

Avoid cliché language.

---

# 19. About Facts

Add a compact information strip:

```text
EDUCATION
Computer Engineering

CURRENTLY
7th Semester

FOCUS
Mobile Development
AI Applications

CORE STACK
Flutter
Firebase
Python
AI APIs
```

Only display facts that are current and accurate.

---

# 20. Skills Section

Do not create a giant logo wall.

Instead group skills into categories.

## Mobile

```text
Flutter
Dart
Android
```

## AI / Data

```text
Python
AI / LLM APIs
Machine Learning
```

## Backend / Cloud

```text
Firebase
Firestore
REST APIs
SQL
```

## Tools

```text
Git
GitHub
Figma
Android Studio
```

## Rule

Every important skill should be backed by a visible project or experience.

---

# 21. Experience Section

## Title

```text
Experience
```

### Kryosync Technologies

```text
Android Development Intern

Kryosync Technologies

Worked on Android application development and UI
implementation during a 15-day internship.

Android Studio · Java
```

Keep this concise.

Do not make a simple calculator project the central professional story.

---

# 22. Education

Show education separately or directly after Experience.

Suggested structure:

```text
Bachelor of Engineering
Computer Engineering

7th Semester
```

If institution, location, dates, CGPA, or other details are included, ensure they match the current resume.

---

# 23. Recruiter-Focused Proof

Add small proof signals where real.

Possible examples:

```text
5+ Projects
Mobile + AI Focus
Open to Opportunities
```

Or:

```text
Flutter Developer
AI Builder
Computer Engineering Student
```

Do not invent metrics.

Do not use fake statistics.

---

# 24. Contact Section

The contact section should feel like the end of a story, not a form dumped at the bottom.

## Heading

```text
Let's build something useful.
```

## Supporting line

```text
Have an interesting idea, internship opportunity,
or project in mind? I'd love to hear about it.
```

## Actions

```text
Email Me
LinkedIn
GitHub
```

Use a large, highly visible CTA.

---

# 25. Footer

Keep it simple.

```text
Dhruv Tapaniya
Building mobile & AI products.

GitHub · LinkedIn · Email

© 2026 Dhruv Tapaniya
```

Optional Sanskrit signature:

```text
॥
```

Do not clutter the footer.

---

# 26. Visual Design System

## Overall aesthetic

Target:

> **Indian-rooted editorial minimalism + modern software portfolio**

It should feel:

- premium
- intentional
- technical
- warm
- distinctive
- restrained

It should not feel:

- like a SaaS landing page
- like a gaming website
- like a generic developer template
- like a personal diary
- like an art experiment

---

# 27. Color Direction

Use a restrained palette.

## Light mode

```text
Background: warm off-white
Primary text: near-black
Secondary text: muted charcoal
Accent: restrained saffron / terracotta
Border: soft neutral
Surface: slightly different warm neutral
```

## Dark mode

```text
Background: near-black
Primary text: warm white
Secondary text: muted gray
Accent: restrained saffron / terracotta
Border: subtle gray
Surface: dark neutral
```

## Important

Do not use multiple bright accent colors.

One strong accent is enough.

---

# 28. Typography

Use only 2 type systems at most.

## Display

Use a distinctive editorial / serif / characterful display face.

Purpose:

- hero name
- major section headings
- project headings

## UI / Body

Use a clean sans-serif.

Purpose:

- navigation
- descriptions
- buttons
- metadata
- technical information

## Typography hierarchy

```text
Display XL
Display L
Display M
Heading
Body L
Body
Caption
Mono / metadata
```

Use consistent spacing between levels.

---

# 29. Layout Principles

## Large content width

Use a wide desktop container with generous margins.

Example:

```text
max-width: 1200–1400px
```

Do not make every section full width.

## Vertical rhythm

Large projects need generous spacing.

Avoid:

```text
heading
10px gap
paragraph
10px gap
image
```

Prefer strong editorial spacing.

---

# 30. Cards

Avoid turning everything into cards.

## Use cards for

- secondary projects
- factual metadata
- compact experience entries

## Do not use cards for

- every sentence
- every section
- the hero
- every technology

The primary project experience should feel editorial, not dashboard-like.

---

# 31. Borders and Corners

Use:

- thin borders
- subtle dividers
- controlled corner radius

Avoid:

- huge pill shapes everywhere
- excessive floating glass panels
- glowing borders around every element

---

# 32. Animation System

Animation should guide attention.

## Use

- hero text reveal
- project image reveal
- subtle image scale on hover
- smooth section entrance
- navigation transition
- page transition
- small CTA interactions

## Avoid

- constant floating particles
- heavy cursor trails
- random parallax
- excessive 3D movement
- animation on every text line
- long blocking intro animations

## Timing

General guideline:

```text
Micro interaction: 150–250ms
Standard transition: 300–500ms
Hero / showcase transition: 500–800ms
```

Keep animation smooth and purposeful.

---

# 33. Intro Animation Rule

The current website's long intro should be replaced with a compact branded transition.

Preferred:

```text
॥ श्री ॥

fade / slide

Dhruv Tapaniya
```

Then the actual homepage should appear quickly.

The visitor should not have to wait through a cinematic sequence before reaching the portfolio.

---

# 34. Hover Behavior

## Project card

On hover:

- image moves/scales slightly
- metadata becomes clearer
- arrow shifts a few pixels
- border or divider becomes slightly stronger

Do not:

- enlarge the entire card aggressively
- shake content
- trigger distracting effects

---

# 35. Cursor Effects

A custom cursor is optional.

Only keep it if:

- it performs well
- it does not harm accessibility
- it does not interfere with text selection
- it works well on desktop
- it is disabled on touch devices

The portfolio does not need a custom cursor to feel premium.

---

# 36. Responsive Design

Mobile is a first-class experience.

Required test widths:

```text
360px
390px
430px
768px
1024px
1280px
1440px+
```

## Mobile priorities

1. Name and positioning visible immediately
2. CTA accessible without scrolling too far
3. Project screenshots remain large and legible
4. No horizontal overflow
5. Comfortable touch targets
6. Fast loading
7. Simple navigation

---

# 37. Mobile Navbar

Use:

```text
Dhruv Tapaniya       ☰
```

Menu:

```text
Work
About
Experience
Contact
Resume ↗
```

Do not squeeze all desktop nav items into a mobile header.

---

# 38. Accessibility

Required:

- semantic HTML
- keyboard navigation
- visible focus states
- adequate contrast
- alt text for meaningful images
- reduced-motion support
- accessible buttons/links
- no interaction that relies only on hover
- touch targets of adequate size
- proper heading hierarchy

Respect:

```text
prefers-reduced-motion
```

---

# 39. Performance

Because the website is a portfolio, speed matters.

## Optimize

- image sizes
- WebP/AVIF where appropriate
- lazy loading below-the-fold imagery
- font loading
- unnecessary JS
- animation complexity
- third-party scripts

## Avoid

- loading huge uncompressed screenshots
- unnecessary video backgrounds
- giant 3D libraries for decorative effects
- excessive client-side rendering where not needed

---

# 40. SEO

Set a clear metadata foundation.

## Title

```text
Dhruv Tapaniya — Mobile & AI Developer
```

Alternative:

```text
Dhruv Tapaniya — Computer Engineering Student | Mobile & AI
```

## Description

```text
Portfolio of Dhruv Tapaniya, a Computer Engineering student
building mobile applications and AI-powered products.
```

## Open Graph

Create a branded social preview containing:

```text
Dhruv Tapaniya
Mobile & AI Developer
```

plus a subtle project/product visual.

---

# 41. Project Metadata

Each project should have structured information.

Recommended model:

```ts
{
  title: string,
  slug: string,
  category: string,
  year: string,
  description: string,
  role: string,
  stack: string[],
  featured: boolean,
  image: string,
  screenshots: string[],
  github?: string,
  demo?: string,
  problem: string,
  solution: string,
  challenges: string[],
  learnings: string[]
}
```

This makes the website easier to maintain.

---

# 42. Recommended Project Categories

Use useful categories rather than vague labels.

Examples:

```text
AI / Product
Mobile
AI / ML
Productivity
Accessibility
```

Avoid categories like:

```text
Cool
Creative
Experimental
Digital
Future
```

unless they communicate something meaningful.

---

# 43. Project Ordering Logic

Sort featured projects based on:

```text
Relevance to desired roles
+
Technical depth
+
Visual quality
+
Problem-solving complexity
+
Recentness
```

Not simply:

```text
Newest first
```

---

# 44. CTA Strategy

The website should have only a few primary calls to action.

## Primary

```text
View My Work
```

## Secondary

```text
Download Resume
```

## Project

```text
View Case Study
```

## End of page

```text
Email Me
```

Avoid having:

- Contact Me
- Let's Talk
- Get In Touch
- Start a Project
- Hire Me
- Connect
- View Work

all competing at once.

---

# 45. Content Writing Rules

Every piece of copy should be:

- specific
- concise
- evidence-based
- human
- technically credible

Avoid words such as:

```text
passionate
innovative
revolutionary
world-class
hardworking
enthusiastic
visionary
cutting-edge
```

unless the surrounding text proves them.

---

# 46. What the Recruiter Should Remember

After 30–60 seconds, a visitor should be able to say:

> “Dhruv is a Computer Engineering student who builds mobile and AI products. He has worked with Flutter, Firebase, Python and AI APIs, and his strongest projects are AI Finance Coach and DukanWala.”

That is the benchmark.

---

# 47. Recommended Final Homepage Copy

Use this as the base copy, then refine during implementation.

## Hero

```text
॥ श्री ॥

Dhruv Tapaniya

I build mobile & AI-powered products.

Computer Engineering student focused on turning ideas
into useful, well-designed software.

Flutter · Dart · Firebase · AI · Python

[View My Work] [Download Resume]
```

## Selected Work

```text
Selected Work

A few products I've designed and built.
```

## About

```text
About

I'm Dhruv, a Computer Engineering student focused on
building mobile applications and AI-powered products.

I enjoy taking an idea from interface design through
development and turning it into working software.

My current interests sit around Flutter, AI, Firebase,
product design, and practical software development.
```

## Contact

```text
Let's build something useful.

Have an interesting idea, internship opportunity,
or project in mind?

[Email Me]
```

---

# 48. Final Design Philosophy

The final portfolio should not feel like:

```text
A website designed to prove that Dhruv can design websites.
```

It should feel like:

```text
A product designed to prove that Dhruv can build products.
```

The distinction is critical.

The portfolio itself should demonstrate:

- taste
- clarity
- engineering ability
- product thinking
- attention to detail
- communication

without requiring the visitor to decode the experience.

---

# 49. Implementation Priority

Build in this order.

## Phase 1 — Information Architecture

- simplify navigation
- restructure homepage
- reorder projects
- remove Philosophy/Future as major sections
- establish new hero positioning

## Phase 2 — Content

- rewrite hero
- rewrite project summaries
- write About
- clean Experience
- create project metadata

## Phase 3 — Visual System

- typography
- color tokens
- spacing
- container widths
- project visual treatment
- buttons
- dividers
- responsive breakpoints

## Phase 4 — Project Experience

- flagship project sections
- case-study pages
- screenshots
- GitHub/demo actions
- architecture/technical sections

## Phase 5 — Motion

- hero reveal
- project reveal
- subtle hover
- transitions
- reduced-motion support

## Phase 6 — Quality

- mobile QA
- accessibility
- SEO
- performance
- broken-link checks
- image optimization
- final copy proofread

---

# 50. Definition of Done

The redesign is complete only when all of the following are true:

- A visitor understands who Dhruv is within 5 seconds
- The first major visual content after the hero is project work
- AI Finance Coach and DukanWala are clearly the flagship projects
- Every flagship project explains problem, solution, role, stack, challenges, and result/current state
- Sanskrit identity is present but does not obstruct understanding
- Navbar contains only essential destinations
- Skills are grouped and backed by projects
- Experience is concise and truthful
- Resume is accessible from the navbar
- Contact is obvious
- Mobile layout is polished
- Animations enhance rather than distract
- No major section exists only for decoration
- No fake metrics or exaggerated claims exist
- Portfolio loads quickly
- Accessibility basics are satisfied
- SEO metadata is present
- The overall site feels like a **developer/product portfolio**, not a digital art experiment

---

# Final north star

## The website should make the visitor think:

> **“This guy builds real things, understands product, has a distinct point of view, and knows how to present his work.”**

Not:

> **“This website has cool animations.”**
