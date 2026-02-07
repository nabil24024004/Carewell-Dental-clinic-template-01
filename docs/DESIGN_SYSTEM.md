# Design System Documentation

## 🎨 Color Palette

### Light Mode
```css
--color-bg-primary: #FFFFFF
--color-bg-secondary: #F9FAFB
--color-text-primary: #1F2937
--color-text-secondary: #6B7280
--color-text-tertiary: #9CA3AF
```

### Dark Mode
```css
--color-bg-primary: #0F0F0F
--color-bg-secondary: #1A1A1A
--color-text-primary: #F3F4F6
--color-text-secondary: #D1D5DB
--color-text-tertiary: #9CA3AF
```

### Accent Colors
```css
--color-accent-purple: #8B5CF6
--color-accent-purple-soft: rgba(139, 92, 246, 0.1)
--color-accent-pink: #F472B6
--color-accent-pink-soft: rgba(244, 114, 182, 0.1)
```

## 📐 Spacing System

Based on 8px unit system:

```css
--spacing-xs: 0.5rem   /* 8px */
--spacing-sm: 1rem     /* 16px */
--spacing-md: 1.5rem   /* 24px */
--spacing-lg: 2rem     /* 32px */
--spacing-xl: 3rem     /* 48px */
--spacing-2xl: 4rem    /* 64px */
--spacing-3xl: 6rem    /* 96px */
```

## ✍️ Typography

### Font Families
- **Headings**: Sora (Google Fonts)
- **Body**: Inter (Google Fonts)

### Font Sizes
```css
--font-size-xs: 0.75rem    /* 12px */
--font-size-sm: 0.875rem   /* 14px */
--font-size-base: 1rem     /* 16px */
--font-size-lg: 1.125rem   /* 18px */
--font-size-xl: 1.25rem    /* 20px */
--font-size-2xl: 1.5rem    /* 24px */
--font-size-3xl: 1.875rem  /* 30px */
--font-size-4xl: 2.25rem   /* 36px */
--font-size-5xl: 3rem      /* 48px */
```

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Extra Bold: 800

## 🔲 Border Radius

```css
--radius-sm: 0.5rem    /* 8px */
--radius-md: 1rem      /* 16px */
--radius-lg: 1.5rem    /* 24px */
--radius-xl: 2rem      /* 32px */
--radius-full: 9999px  /* Pills */
```

## 🌑 Shadows

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1)
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15)
```

## 🎭 Motion & Animation

### Timing Functions
```css
--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1)
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

### Durations
- **Fast**: 150ms - Micro-interactions
- **Medium**: 300ms - Standard transitions
- **Slow**: 500ms - Page transitions

### Framer Motion Variants

**Fade In Up**
```javascript
{
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}
```

**Stagger Children**
```javascript
{
  animate: { transition: { staggerChildren: 0.1 } }
}
```

## 🧩 Component Patterns

### Buttons
- Primary: Purple gradient background
- Secondary: Outline with hover fill
- Minimum touch target: 44x44px (WCAG)

### Cards
- Glass morphism effect
- Backdrop blur with subtle background
- Hover lift effect (translateY: -4px)

### Form Inputs
- Consistent padding: 1rem
- Border radius: var(--radius-md)
- Focus ring: Purple accent

## ♿ Accessibility

### Contrast Ratios
- Normal text: 4.5:1 (WCAG AA)
- Large text: 3:1 (WCAG AA)
- Interactive elements: 3:1

### Focus States
All interactive elements have visible focus indicators:
```css
outline: 2px solid var(--color-accent-purple);
outline-offset: 2px;
```

### Reduced Motion
Respects user preference:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

**Note**: All CSS variables are defined in `src/App.css` and can be customized globally.
