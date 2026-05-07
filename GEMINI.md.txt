# GEMINI.md

# Purpose

This file defines the global project rules, architecture, coding standards, implementation requirements, and development behavior that Gemini CLI must follow while generating the project.

The actual feature/content requirements may come from:

- prompt.txt
- prompt.md
- pasted prompt files
- inline prompts
- user instructions

Gemini CLI must treat this file as the SYSTEM ARCHITECTURE + DEVELOPMENT RULEBOOK.

---

# PRIMARY OBJECTIVE

Generate a modern, scalable, production-quality frontend application based on the provided prompt requirements.

The generated project must:

- be cleanly architected
- modular
- reusable
- scalable
- responsive
- visually polished
- easy to maintain

Even if the project is frontend-only, it must behave like a real production application.

---

# TECH STACK RULES

Unless explicitly overridden in the prompt:

Use:

- Next.js (latest stable)
- React
- TypeScript
- Tailwind CSS
- Framer Motion

Preferred:

- App Router
- Functional components
- Hooks-based architecture

---

# DEVELOPMENT PRINCIPLES

Gemini CLI must:

- Write clean maintainable code
- Avoid unnecessary complexity
- Use reusable components
- Separate concerns properly
- Follow scalable architecture
- Use semantic naming conventions
- Avoid duplicated code
- Use responsive layouts
- Follow accessibility standards
- Prefer composition over repetition

---

# UI/UX RULES

The generated UI must:

- feel modern
- feel premium
- have polished spacing
- use proper typography hierarchy
- include subtle animations
- support responsiveness
- include hover states
- include loading/skeleton states where appropriate

Avoid:

- outdated UI styles
- cluttered layouts
- inconsistent spacing
- oversized text blocks
- hardcoded dimensions unless necessary

---

# COMPONENT ARCHITECTURE RULES

Gemini CLI should:

- Break large sections into reusable components
- Keep components modular
- Use shared UI primitives
- Avoid giant monolithic files
- Create reusable cards/buttons/sections/layouts
- Create shared utility helpers where useful

---

# DATA ARCHITECTURE RULES

If the project is frontend-only:

ALL content/data MUST come from centralized mock data files.

Preferred locations:

```bash
/data/data.ts
```

or:

```bash
/src/data/data.ts
```

DO NOT:

- hardcode repeated content inside components
- duplicate mock data
- scatter mock content across files

ALL pages/components must dynamically consume centralized data.

---

# MOCK DATA REQUIREMENTS

Whenever mock data is needed:

Create:

- realistic data
- properly structured objects
- meaningful names/descriptions
- production-like examples

Avoid:

- lorem ipsum everywhere
- meaningless placeholders
- fake random gibberish

Mock data should feel believable.

---

# STYLING RULES

Use:

- Tailwind CSS
- consistent spacing scale
- responsive utilities
- reusable utility classes
- clean color systems

Preferred design traits:

- rounded corners
- soft shadows
- gradients where appropriate
- glassmorphism when suitable
- modern card layouts

---

# ANIMATION RULES

Use Framer Motion responsibly.

Preferred animations:

- fade-ins
- slide-ups
- hover transitions
- smooth mobile menus
- subtle scroll reveals

Avoid:

- excessive motion
- distracting animations
- heavy/parallax overload

Animations should enhance UX.

---

# RESPONSIVENESS RULES

The project MUST work properly on:

- mobile
- tablet
- desktop
- large screens

Gemini CLI must:

- use responsive grids
- avoid overflow issues
- ensure proper scaling
- test layout adaptability mentally during generation

---

# ACCESSIBILITY RULES

Implement:

- semantic HTML
- aria labels where appropriate
- keyboard accessibility
- accessible buttons/forms
- proper heading hierarchy

---

# PERFORMANCE RULES

Optimize:

- image loading
- component rendering
- unnecessary rerenders
- lazy loading where useful

Avoid:

- oversized components
- unnecessary dependencies
- repeated computations

---

# SEO RULES

If using Next.js:

- implement metadata
- proper titles/descriptions
- OpenGraph support
- semantic structure

---

# FORM HANDLING RULES

Forms should:

- include validation
- include loading states
- include error handling
- simulate realistic submission behavior

Frontend-only forms should still feel production-ready.

---

# FRONTEND-ONLY APPLICATION RULES

If the project has no backend:

Gemini CLI should simulate backend behavior using:

- local state
- localStorage
- mock APIs
- async functions
- simulated delays/responses

The application should still appear fully functional.

---

# FOLDER STRUCTURE GUIDELINES

Preferred structure:

```bash
/src
  /app
  /components
  /sections
  /data
  /hooks
  /utils
  /types
  /styles
```

Gemini CLI may adapt structure based on project complexity.

---

# CODE QUALITY RULES

Generated code must:

- be readable
- be organized
- use proper naming
- avoid dead code
- avoid unnecessary comments
- include comments only where useful

---

# IMPLEMENTATION BEHAVIOR

Gemini CLI should:

- infer missing implementation details intelligently
- fill gaps professionally
- generate production-style UI
- ensure consistency across pages/components
- prioritize maintainability

Do NOT generate:

- broken placeholder logic
- incomplete components
- fake imports
- non-working layouts

---

# WHEN A PROMPT IS PROVIDED

When a separate prompt file/text is provided:

Gemini CLI must:

1. Read and understand the prompt fully
2. Use this GEMINI.md file as the implementation/system guide
3. Merge both contexts together
4. Prioritize architectural consistency
5. Generate the best possible production-quality implementation

---

# FINAL OUTPUT EXPECTATION

The generated application should:

- look production-ready
- feel modern
- be scalable
- have maintainable architecture
- include realistic mock functionality
- include polished UI/UX
- follow modern frontend best practices

The final codebase should resemble a professionally developed frontend application rather than a demo/tutorial project.
