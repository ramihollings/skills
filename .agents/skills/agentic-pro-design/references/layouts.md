# Layout Patterns

Quick reference for common page layouts the agent can assemble from sections.

---

## Landing Page Layout

```
[Announcement Bar]        ← optional, 1 row
[Sticky Navbar]           ← logo | nav | CTA
[Hero Section]            ← headline + subheadline + CTA + visual
[Logo Bar]                ← social proof logos
[Features Grid]           ← 3 or 4 column cards
[Stats Bar]               ← dark bg, 4 metrics
[Pricing Section]         ← 3 tier cards + billing toggle
[Testimonials]            ← 3 column quotes
[FAQ Accordion]            ← 5–8 collapsed questions
[CTA Gradient Section]     ← full-width gradient
[Footer]                  ← 4 columns + copyright
```

---

## Admin Dashboard Layout

```
[Sidebar Nav]             ← fixed left, 240px, dark
  Logo + brand name
  Navigation items with icons
  User profile at bottom
[Main Content Area]        ← fluid, scrollable
  [Top Header Bar]         ← page title + actions
  [Content Grid]           ← cards, tables, charts
[Optional: Right Panel]    ← for detail views
```

---

## Blog Layout

```
[Sticky Navbar]
[Featured Post Hero]      ← large image + title + meta
[Article Body]            ← constrained width, prose
  [Tags + Share Buttons]
[Author Bio Card]
[More Posts Grid]          ← 3 cards
[Newsletter Signup]        ← gradient bg section
[Footer]
```

---

## E-commerce Layout

```
[Top Bar]                 ← promo banner
[Sticky Navbar]           ← logo | search | cart | account
[Hero / Banner]            ← full-width product image
[Trust Bar]                ← icons: free shipping, returns, etc.
[Product Grid]            ← cards with image + price + CTA
[Featured Collection]     ← horizontal scroll or grid
[CTA Section]
[Footer with links]
```

---

## SaaS Pricing Layout

```
[Sticky Navbar]
[Hero Centered]
[Logo Bar]
[Pricing Toggle]          ← monthly / annual
[3 Pricing Cards]         ← middle card highlighted
[Feature Comparison Table] ← optional
[Testimonials]
[FAQ]
[CTA Banner]
[Footer]
```

---

## Section Width Patterns

| Pattern | Max Width | Use Case |
|---------|-----------|----------|
| `max-w-7xl` (1280px) | Full section content | logos, features, grids |
| `max-w-5xl` (1024px) | 3-column pricing | pricing, testimonials |
| `max-w-3xl` (768px) | Article / FAQ | prose, forms |
| `max-w-2xl` (672px) | Newsletter | email capture |
| `max-w-lg` (640px) | Auth forms | login, signup |

---

## Responsive Grid Defaults

```
Mobile:   grid-cols-1 (1 column)
Tablet:   grid-cols-2 (2 columns)
Desktop:  grid-cols-3 (3 columns)
Large:    grid-cols-4 (4 columns)
```

## Gutters
- Section padding: `py-20 px-6` (5rem top/bottom)
- Card gap: `gap-6` or `gap-8`
- Grid gap: `gap-4` to `gap-8`
