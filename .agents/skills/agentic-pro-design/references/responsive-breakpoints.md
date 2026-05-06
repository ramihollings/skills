# Responsive Breakpoints

All breakpoints follow Tailwind's default scale. Override in `tailwind.config.js` as needed.

| Name | Min-width | Use |
|------|-----------|-----|
| `sm` | 640px | Large phones, small tablets |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

---

## Common Responsive Patterns

### Text Size Scaling
```html
<!-- Headline: mobile 3xl → tablet 4xl → desktop 5xl -->
<h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
```

### Grid Columns
```html
<!-- Cards: 1 col mobile → 2 col tablet → 3 col desktop -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
```

### Flex Direction
```html
<!-- Hero: stacked on mobile, side-by-side on desktop -->
<div class="flex flex-col lg:flex-row items-center gap-8">
```

### Navigation
```html
<!-- Mobile: hamburger menu, desktop: inline nav links -->
<nav class="flex items-center justify-between">
  <div class="hidden lg:flex gap-6">{{nav}}</div>
  <button class="lg:hidden">{{hamburger}}</button>
</nav>
```

### Padding Scaling
```html
<!-- Section: tighter on mobile, wider on desktop -->
<section class="py-12 px-4 sm:py-16 sm:px-6 lg:py-20 lg:px-8">
```

### Image Aspect Ratios
```html
<!-- Hero image: 16:9 on desktop, square on mobile -->
<img class="w-full aspect-video lg:aspect-video object-cover rounded-2xl">
```

---

## Container Queries (CSS @container)

For component-level responsive design independent of viewport:

```css
@container card (min-width: 300px) {
  .card-body { padding: 2rem; }
}
```

---

## prefers-reduced-motion

Always wrap animations in this media query:

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Mobile-First Checklist

- [ ] Touch targets ≥ 44×44px
- [ ] Text legible without zooming (no fixed font-size in px)
- [ ] No horizontal scroll
- [ ] Images have correct srcset for retina
- [ ] Forms have correct input types (email, tel, date)
- [ ] Hamburger menus work on mobile
- [ ] Bottom nav safe area padding on iOS
