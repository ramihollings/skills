name: agentic-pro-design
description: >
  Generates production-ready frontend UI using a structured JSON component catalog organized
  by ecosystem (html-tailwind, html-bootstrap, html-css, react, wordpress, shopify, webflow).
  Activate when the user asks to build, design, or generate any web UI component, page, or
  section. Reads the components catalog, enforces anti-pattern rules, loads brand tokens,
  and outputs clean code to /workspace/ui-outputs/.
  Trigger phrases: "build", "create a", "design", "generate UI", "make a page", "add a section",
  "set up a", "generate HTML", "build in [framework]", "add [component]"
version: 1.0.0
category: design
tags: [ui, design, frontend, html, tailwind, bootstrap, react, wordpress, shopify, webflow]
author: Built from Hermes UI-Designer architecture, adapted for OpenClaw

# UI Designer Skill

## Ecosystem Catalog — 311 Components Across 7 Stacks

**Stacks:** html-tailwind | html-bootstrap | html-css | react | wordpress | shopify | webflow

---

## Architecture

```
SKILL.md              ← This file — agent state machine
metadata/
  components.json     ← 311 components, keyed by name, organized by ecosystem
  anti-patterns.json  ← Universal + per-component rules (obey always)
references/
  design-system.md     ← Default brand tokens (override with actual brand)
  brand-tokens.md      ← User's actual brand values (create when known)
templates/
  landing-page.html   ← Landing page base (for html-tailwind, html-css)
  admin-dashboard.html ← Dashboard base (for html-tailwind, html-css)
  html-tailwind/      ← Per-ecosystem template files
  html-bootstrap/
  html-css/
  react/
  wordpress/
  shopify/
  webflow/
```

---

## Step 1 — Identify Intent

Extract from user request:
1. **Component name** — what do they want? Hero, pricing table, data table, nav...
2. **Ecosystem/stack** — html-tailwind (default), html-bootstrap, react, wordpress, shopify, webflow, html-css
3. **Style** — minimalist, bold, luxury, playful, dark mode...
4. **Product type** — SaaS, e-commerce, portfolio, dashboard, blog...

If no stack specified → default to **html-tailwind** (most flexible, CDN-first).

---

## Step 2 — Find Component in Catalog

Read `metadata/components.json` using the `read` tool.

Search for the component by:
1. Exact key match (e.g. `"PricingSection"`)
2. Fuzzy user_asks match (e.g. "pricing table" matches PricingSection)
3. Category scan (e.g. searching "ecommerce" finds all shopify/woo components)

Get from the matched component:
- `intent.stack` — must match one of the 7 ecosystems
- `intent.design_tokens` — apply these CSS variables
- `intent.style` — match the visual style requested
- `usage.slots` — template slots to fill
- `usage.antiPatterns` — rules to obey before generating
- `usage.file_path` — which template to load

---

## Step 3 — Read Anti-Patterns + Design System

1. Read `metadata/anti-patterns.json` — strictly obey all rules listed
2. Read `references/design-system.md` — apply default tokens
3. If `references/brand-tokens.md` exists → override with actual brand values

---

## Step 4 — Load Template

Read the template file at `usage.file_path`.

For missing templates: generate from the `html-tailwind` base, adapting:
- Tailwind classes → Bootstrap classes (for html-bootstrap)
- JSX syntax (for react)
- Liquid/WordPress template syntax (for wordpress)
- Shopify Liquid (for shopify)
- Webflow embed/custom code (for webflow)
- Clean semantic HTML/CSS (for html-css)

---

## Step 5 — Generate + Deliver

1. Inject user's content into the template slots
2. Apply brand tokens from design-system or brand-tokens.md
3. Output production-ready code to `/workspace/ui-outputs/[component]-[stack]-[timestamp].html`
4. Report file path to user

---

## Ecosystem Stack Rules

| Stack | Output Format | CSS Approach | Notes |
|-------|--------------|--------------|-------|
| html-tailwind | Single HTML file | Tailwind CDN + custom CSS vars | Default. Best for prototypes |
| html-bootstrap | Single HTML file | Bootstrap 5 CDN | .btn, .card, .grid classes |
| html-css | Single HTML file | Inline `<style>` block + semantic HTML | No frameworks. Pure CSS |
| react | JSX component file | CSS modules or Tailwind | Functional component, hooks |
| wordpress | PHP template + HTML | style.css child theme | action/filter hooks, WP rest API |
| shopify | Liquid + HTML | theme.scss.liquid | Section + snippet structure |
| webflow | HTML + custom code embed | Webflow native + embed | Use Webflow component first, embed for custom |

---

## Output Naming

```
/workspace/ui-outputs/
├── hero-html-tailwind-2026-05-04.html
├── pricing-react-2026-05-04.jsx
├── product-card-shopify-2026-05-04.liquid
├── pricing-wordpress-2026-05-04.php
└── ...
```

---

## Standards

- Mobile-first responsive (min-width breakpoints)
- Semantic HTML5 (`<nav>`, `<main>`, `<article>`, `<button>`)
- ARIA labels on all interactive elements
- 44x44px minimum touch targets
- Color contrast ≥ 4.5:1
- CSS custom properties for all brand tokens
- No inline styles
- No `!important`
- No `z-index` values outside the layer scale