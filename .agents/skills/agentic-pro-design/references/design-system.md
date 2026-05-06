# Design System Reference — Brand Tokens
# All values MUST be used via CSS custom properties — never hard-code colors or font sizes

---

## Brand Colors (CSS Custom Properties)

```css
:root {
  /* Primary palette — brand core */
  --color-primary:        #6366F1;  /* Indigo — buttons, links, active states */
  --color-primary-hover:  #4F46E5;  /* Indigo darker — hover states */
  --color-primary-light:  #EEF2FF;  /* Indigo tint — subtle backgrounds */

  /* Secondary palette — supporting */
  --color-secondary:      #F59E0B;  /* Amber — accents, highlights, badges */
  --color-secondary-hover:#D97706;  /* Amber darker */
  --color-accent:         #10B981;  /* Emerald — success, positive, CTA secondary */

  /* Neutrals */
  --color-bg:             #FFFFFF;  /* Page background */
  --color-surface:         #F9FAFB; /* Card, panel, sidebar backgrounds */
  --color-surface-raised: #FFFFFF; /* Elevated cards */
  --color-border:         #E5E7EB;  /* Borders, dividers */
  --color-border-strong:  #D1D5DB;  /* Strong borders, input outlines */

  /* Text */
  --color-text:           #111827;  /* Primary text — 4.8:1 on white */
  --color-text-muted:      #6B7280;  /* Secondary text — 4.6:1 on white */
  --color-text-subtle:    #9CA3AF;  /* Placeholder, disabled — 3.1:1 */
  --color-text-inverse:   #FFFFFF;  /* Text on dark backgrounds */

  /* Semantic */
  --color-success:        #10B981;  /* Emerald */
  --color-success-bg:     #ECFDF5;
  --color-warning:        #F59E0B;  /* Amber */
  --color-warning-bg:     #FFFBEB;
  --color-error:          #EF4444;  /* Red */
  --color-error-bg:       #FEF2F2;
  --color-info:           #3B82F6;  /* Blue */
  --color-info-bg:        #EFF6FF;

  /* Dark mode (optional — use @media (prefers-color-scheme: dark)) */
  --dark-bg:              #0F172A;
  --dark-surface:         #1E293B;
  --dark-surface-raised:  #334155;
  --dark-border:          #334155;
  --dark-text:            #F1F5F9;
  --dark-text-muted:      #94A3B8;
}
```

---

## Typography

### Font Stack
```css
/* Google Fonts import */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

--font-heading: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-body:    'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Never use: Arial, Helvetica (overused), Times New Roman (wrong era) */
```

### Type Scale (rem — respects user browser settings)
```css
--text-xs:    0.75rem;    /* 12px — labels, captions */
--text-sm:    0.875rem;   /* 14px — secondary body, table cells */
--text-base:  1rem;       /* 16px — primary body text */
--text-lg:    1.125rem;   /* 18px — lead paragraphs */
--text-xl:    1.25rem;    /* 20px — small headings */
--text-2xl:   1.5rem;     /* 24px — section headings */
--text-3xl:   1.875rem;   /* 30px — page headings */
--text-4xl:   2.25rem;    /* 36px — hero headings */
--text-5xl:   3rem;       /* 48px — marketing hero */

/* Line heights */
--leading-tight:  1.25;   /* Headings */
--leading-normal: 1.5;    /* Body text */
--leading-relaxed: 1.75;  /* Long-form content */

/* Letter spacing */
--tracking-tight:   -0.025em; /* Large headings */
--tracking-normal:  0em;      /* Body */
--tracking-wide:    0.025em;  /* All-caps labels */
--tracking-widest:  0.1em;   /* Section eyebrows */
```

---

## Spacing Scale (rem)
```css
--space-0:   0;
--space-1:   0.25rem;   /* 4px */
--space-2:   0.5rem;    /* 8px */
--space-3:   0.75rem;   /* 12px */
--space-4:   1rem;      /* 16px */
--space-5:   1.25rem;   /* 20px */
--space-6:   1.5rem;    /* 24px */
--space-8:   2rem;      /* 32px */
--space-10:  2.5rem;    /* 40px */
--space-12:  3rem;      /* 48px */
--space-16:  4rem;      /* 64px */
--space-20:  5rem;      /* 80px */
--space-24:  6rem;      /* 96px */
--space-32:  8rem;      /* 128px — section padding top/bottom */
```

---

## Border Radius
```css
--radius-none: 0;
--radius-sm:   0.25rem;   /* 4px — badges, small tags */
--radius-md:   0.5rem;    /* 8px — inputs, cards */
--radius-lg:   0.75rem;   /* 12px — modals, large cards */
--radius-xl:   1rem;       /* 16px — hero sections */
--radius-2xl:  1.5rem;    /* 24px — special cards */
--radius-full: 9999px;     /* Pills, avatar circles */
```

---

## Shadows
```css
/* Light mode shadows */
--shadow-xs:  0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-sm:  0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
--shadow-md:  0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg:  0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl:  0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
--shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
--shadow-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);
```

---

## Z-Index Layer Scale
```css
--z-base:     0;
--z-raised:   10;     /* Cards, floating elements */
--z-dropdown: 20;     /* Dropdown menus */
--z-sticky:   30;     /* Sticky headers */
--z-overlay:  40;     /* Modals, lightboxes */
--z-modal:    50;     /* Critical modals */
--z-toast:    60;     /* Toast notifications */
--z-tooltip:  70;     /* Tooltips */
--z-max:      999;    /* Emergency fallback only */
```

---

## Motion / Animation
```css
--duration-instant:  50ms;
--duration-fast:     100ms;
--duration-normal:   200ms;
--duration-slow:     300ms;
--duration-slower:  500ms;
--ease-default:     cubic-bezier(0.4, 0, 0.2, 1);     /* Standard */
--ease-in:          cubic-bezier(0.4, 0, 1, 1);       /* Entering */
--ease-out:         cubic-bezier(0, 0, 0.2, 1);        /* Leaving */
--ease-bounce:      cubic-bezier(0.34, 1.56, 0.64, 1); /* Elastic */

/* Animation rules:
   - Use transform + opacity only (GPU accelerated)
   - Respect prefers-reduced-motion
   - Never animate z-index, width, or height directly
*/
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Responsive Breakpoints
```css
/* Tailwind standard */
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

---

## Iconography Rules
- Use **Lucide Icons** (lucide.dev) — MIT licensed, consistent 24px grid, 1.5px stroke
- SVG only — never icon fonts (Font Awesome, etc.)
- Always set `width` and `height` attributes
- Default size: `24x24` (use `16x16` for inline text icons, `32x32` for feature icons)
- Stroke color: `currentColor` — inherits text color automatically