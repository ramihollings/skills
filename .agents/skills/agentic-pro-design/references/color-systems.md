# Color Systems

---

## Color Harmony Formulas

### Complementary
Two colors opposite on the wheel. High contrast, vibrant.
`#6366F1` (indigo) + `#F59E0B` (amber)

### Analogous
Three adjacent colors. Harmonious, cohesive.
`#6366F1` + `#818CF8` + `#A78BFA`

### Triadic
Three colors equally spaced (120° apart). Balanced, rich.
`#6366F1` + `#10B981` + `#F59E0B`

### Split-Complementary
A color + two colors adjacent to its complement. Lower tension than complementary.
`#6366F1` + `#F97316` + `#84CC16`

### Monochromatic
Single hue with varying lightness/saturation.
`#6366F1` → `#EEF2FF` (light tint)

---

## Neutral Systems

### Slate (Tailwind default)
```
#0F172A  #1E293B  #334155  #64748B  #94A3B8  #CBD5E1  #F1F5F9
(950)    (800)    (700)    (500)    (400)    (300)    (100)
```

### Gray (alternative neutral)
```
#111827  #1F2937  #374151  #6B7280  #9CA3AF  #D1D5DB  #F3F4F6
(900)    (800)    (700)    (500)    (400)    (300)    (100)
```

### Stone
```
#1C1917  #292524  #44403C  #78716C  #A8A29E  #D6D3D1  #F5F5F4
(900)    (800)    (700)    (500)    (400)    (300)    (100)
```

---

## Gradient Systems

### Primary Gradient (brand gradient)
```css
background: linear-gradient(135deg, #6366F1 0%, #4338CA 100%);
```

### Subtle Background Gradient
```css
background: linear-gradient(135deg, #EEF2FF 0%, #FFFFFF 100%);
```

### Dark Footer Gradient
```css
background: linear-gradient(180deg, #0F172A 0%, #030712 100%);
```

### Accent Gradient (emerald)
```css
background: linear-gradient(135deg, #10B981 0%, #059669 100%);
```

### Mesh Gradient (hero backgrounds)
```css
background: radial-gradient(at 40% 20%, #6366F1 0px, transparent 50%),
            radial-gradient(at 80% 0%, #818CF8 0px, transparent 50%),
            radial-gradient(at 0% 50%, #4F46E5 0px, transparent 50%),
            #fff;
```

---

## Dark Mode Color Values

When designing with dark mode support:

| Element | Light Mode | Dark Mode |
|---------|------------|-----------|
| Background | `#FFFFFF` | `#0F172A` |
| Surface | `#F9FAFB` | `#1E293B` |
| Border | `#E5E7EB` | `#334155` |
| Text (primary) | `#111827` | `#F1F5F9` |
| Text (secondary) | `#6B7280` | `#94A3B8` |
