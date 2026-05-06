# Animation & Motion Reference

---

## CSS Transitions

Default duration: **250ms** | Easing: `cubic-bezier(0.4, 0, 0.2, 1)`

```css
.element {
  transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

Specific property transitions:
```css
.element {
  transition: color 150ms ease, background-color 200ms ease;
}
```

---

## Keyframe Animations

### Fade In Up (common for scroll reveals)
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
.fade-in-up {
  animation: fadeInUp 500ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
```

### Fade In (simpler)
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
```

### Scale In (modals, popovers)
```css
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.92); }
  to   { opacity: 1; transform: scale(1); }
}
```

### Spin (loading)
```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
.spinner { animation: spin 800ms linear infinite; }
```

### Pulse (attention)
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

### Shimmer (skeleton loading)
```css
@keyframes shimmer {
  from { background-position: -200% 0; }
  to   { background-position: 200% 0; }
}
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
```

---

## Staggered Animations

Delay each child by 80ms:

```css
.children { display: flex; flex-direction: column; gap: 1rem; }
.children > *:nth-child(1) { animation-delay: 0ms; }
.children > *:nth-child(2) { animation-delay: 80ms; }
.children > *:nth-child(3) { animation-delay: 160ms; }
.children > *:nth-child(4) { animation-delay: 240ms; }
```

---

## Hover Micro-interactions

### Button press
```css
.btn:active { transform: scale(0.97); }
```

### Card lift
```css
.card {
  transition: box-shadow 200ms ease, transform 200ms ease;
}
.card:hover {
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  transform: translateY(-4px);
}
```

### Icon bounce
```css
.icon:hover { animation: bounce 300ms ease; }
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-4px); }
}
```

### Link underline slide
```css
.link {
  position: relative;
}
.link::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 0;
  width: 0; height: 2px;
  background: currentColor;
  transition: width 250ms ease;
}
.link:hover::after { width: 100%; }
```

---

## prefers-reduced-motion

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Scroll Reveal (Intersection Observer)

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```

```css
.reveal { opacity: 0; transform: translateY(20px); transition: all 600ms ease; }
.reveal.in-view { opacity: 1; transform: translateY(0); }
```

---

## Duration Scale

| Token | Value | Use |
|-------|-------|-----|
| `--duration-fast` | 150ms | Micro-interactions (hover, press) |
| `--duration-normal` | 250ms | Standard transitions |
| `--duration-slow` | 400ms | Page transitions, reveals |
| `--duration-slower` | 600ms | Large element reveals |
