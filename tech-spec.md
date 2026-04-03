# Elite Plumbing Website - Technical Specification

## Component Inventory

### shadcn/ui Components (Built-in)
| Component | Purpose | Customization |
|-----------|---------|---------------|
| Button | CTAs, form submission | Custom magnetic hover effect |
| Card | Service cards, testimonials | 3D tilt effect |
| Input | Contact form fields | Floating label animation |
| Textarea | Contact form message | Focus border animation |
| Badge | Trust badges, stats | Pulse animation |
| Separator | Section dividers | Gradient styling |

### Third-Party Registry Components
| Component | Registry | Purpose |
|-----------|----------|---------|
| None required | - | Custom implementations preferred for unique effects |

### Custom Components to Build
| Component | Purpose | Complexity |
|-----------|---------|------------|
| FluidHero | WebGL fluid distortion background | High |
| AccordionDeck | Horizontal expanding service cards | High |
| PipelineProcess | Animated vertical timeline | Medium |
| OrbitalCarousel | 3D testimonial carousel | High |
| MagneticButton | Button with magnetic hover | Medium |
| FloatingStats | Animated stat counters | Medium |
| BlueprintImage | Image with animated border | Low |
| BubbleParticles | Rising bubble effect | Medium |

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Hero liquid reveal | Three.js + GSAP | Custom shader with displacement map | High |
| Text split-char stagger | GSAP + SplitType | Character splitting with staggered Y animation | Medium |
| Content panel glass slide | GSAP | X translation with backdrop-filter | Low |
| CTA elastic pop | GSAP | Scale with elastic easing | Low |
| Hero parallax + blur | GSAP ScrollTrigger | Scrubbed Y translation and filter | Medium |
| Service card expansion | GSAP Flip | Layout transition with FLIP technique | High |
| Card 3D tilt | Vanilla JS | Mouse position to rotateX/Y transform | Medium |
| SVG icon draw | GSAP | stroke-dashoffset animation | Low |
| Image blueprint border | GSAP | SVG path drawing animation | Medium |
| Stats counter | GSAP | InnerHTML interpolation with rolling effect | Medium |
| Pipeline liquid fill | GSAP ScrollTrigger | Height animation tied to scroll | Medium |
| Valve turn animation | GSAP | Rotation on scroll trigger | Low |
| Bubble particles | Canvas API | Rising circles with random velocity | Medium |
| 3D carousel rotation | GSAP | rotateY with perspective container | High |
| Inertia drag physics | Custom + GSAP | Draggable with momentum | High |
| Input focus border | GSAP | SVG stroke animation | Low |
| Submit button morph | GSAP | Shape morphing timeline | Medium |
| Smooth scroll | Lenis | Integrated with GSAP ScrollTrigger | Low |

## Animation Library Choices

### Primary: GSAP (GreenSock Animation Platform)
- **Why**: Industry-standard, excellent performance, ScrollTrigger integration
- **Plugins needed**: ScrollTrigger, Flip, TextPlugin
- **Use for**: All scroll-based animations, complex timelines, text effects

### Secondary: Three.js
- **Why**: WebGL capabilities for fluid simulation
- **Use for**: Hero section water ripple effect
- **Fallback**: Static image with CSS animations

### Tertiary: Lenis
- **Why**: Smooth scrolling that integrates with GSAP
- **Use for**: Global scroll damping (1.2)

### Utility: SplitType
- **Why**: Text splitting for character animations
- **Use for**: Headline stagger reveals

## Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   ├── images/
│   │   ├── hero-plumbers.jpg
│   │   ├── about-plumbers.jpg
│   │   ├── service-emergency.jpg
│   │   ├── service-drain.jpg
│   │   ├── service-heater.jpg
│   │   ├── service-pipe.jpg
│   │   ├── service-leak.jpg
│   │   ├── testimonial-1.jpg
│   │   ├── testimonial-2.jpg
│   │   └── testimonial-3.jpg
│   └── fonts/
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn components
│   │   ├── FluidHero.tsx          # WebGL hero section
│   │   ├── AccordionDeck.tsx      # Service cards
│   │   ├── PipelineProcess.tsx    # Process timeline
│   │   ├── OrbitalCarousel.tsx    # Testimonials
│   │   ├── MagneticButton.tsx     # Magnetic CTA
│   │   ├── FloatingStats.tsx      # Animated stats
│   │   ├── BlueprintImage.tsx     # About image
│   │   ├── BubbleParticles.tsx    # Particle effect
│   │   ├── ContactForm.tsx        # Form with animations
│   │   └── Navigation.tsx         # Header nav
│   ├── hooks/
│   │   ├── useMousePosition.ts    # Mouse tracking
│   │   ├── useScrollProgress.ts   # Scroll percentage
│   │   └── useInView.ts           # Intersection observer
│   ├── lib/
│   │   ├── utils.ts               # Utility functions
│   │   └── animations.ts          # GSAP presets
│   ├── shaders/
│   │   └── fluid.frag.ts          # WebGL fragment shader
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── Process.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## Dependencies to Install

### Core
```bash
npm install gsap @gsap/react lenis split-type three @react-three/fiber
```

### Types
```bash
npm install -D @types/three
```

## Performance Optimization Strategy

### Critical Rendering
1. **Hero WebGL**: Lazy load Three.js, show static image first
2. **Images**: Use WebP format with lazy loading
3. **Fonts**: Preload Poppins and Inter, use font-display: swap

### Animation Performance
1. **will-change**: Apply to animated elements before animation
2. **Compositor layers**: Use transform3d() for GPU acceleration
3. **Debounce**: Resize and scroll handlers
4. ** RAF throttling**: Limit animation frame updates

### Accessibility
1. **prefers-reduced-motion**: Disable complex animations
2. **Focus states**: Visible focus indicators
3. **ARIA labels**: For interactive components
4. **Color contrast**: WCAG 4.5:1 minimum

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, stacked sections |
| Tablet | 640-1024px | 2-column grids, reduced animations |
| Desktop | > 1024px | Full layout, all animations |

## Easing Functions Reference

```javascript
// Precision Out - Sharp, mechanical
const precisionOut = "cubic-bezier(0.16, 1, 0.3, 1)";

// Fluid Motion - Liquid-like
const fluidMotion = "cubic-bezier(0.34, 1.56, 0.64, 1)";

// GSAP equivalents
const precisionEase = "power3.out";
const fluidEase = "back.out(1.7)";
```

## Color Variables (Tailwind Config)

```javascript
colors: {
  primary: {
    DEFAULT: '#1d2d5a',
    dark: '#14213d',
    light: '#4a5b8a',
  },
  accent: {
    DEFAULT: '#fca311',
  },
  neutral: {
    light: '#e5e5e5',
    medium: '#d3d3d3',
    dark: '#808080',
  }
}
```

## Typography Scale

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Poppins | 4rem (64px) | 700 |
| H2 | Poppins | 3rem (48px) | 600 |
| H3 | Poppins | 2rem (32px) | 600 |
| Body | Inter | 1rem (16px) | 400 |
| Accent | Oswald | 1.25rem (20px) | 500 |

## Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```
