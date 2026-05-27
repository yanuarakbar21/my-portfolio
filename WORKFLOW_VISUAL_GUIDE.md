# 📊 Vibecoding Project Creation Workflow

Visual step-by-step guide untuk membuat project vibey menggunakan OpenClaude agents.

---

## Workflow Overview

```
┌─────────────────────────────────────────────────────────────┐
│         START: Open Terminal & Run OpenClaude              │
│         $ openclaude                                         │
└─────────────────┬───────────────────────────────────────────┘
                  │
        ┌─────────▼──────────┐
        │  Phase 1: PLANNING  │
        └─────────┬──────────┘
                  │
        ┌─────────▼─────────────────────────────┐
        │ @Plan Design your project             │
        │ - Structure                            │
        │ - Design system                        │
        │ - Technology stack                     │
        │ - File organization                    │
        └─────────┬─────────────────────────────┘
                  │
        ┌─────────▼──────────┐
        │ Phase 2: SETUP      │
        └─────────┬──────────┘
                  │
        ┌─────────▼─────────────────────────────┐
        │ @Code Generate project structure      │
        │ - Folder layout                        │
        │ - Config files                         │
        │ - Base components                      │
        │ - Utilities & hooks                    │
        └─────────┬─────────────────────────────┘
                  │
        ┌─────────▼──────────────┐
        │ Phase 3: COMPONENTS     │
        └─────────┬──────────────┘
                  │
                  ├─► @frontend-dev Create Header
                  ├─► @frontend-dev Create Hero
                  ├─► @frontend-dev Create Cards
                  ├─► @frontend-dev Create Forms
                  └─► @frontend-dev Create Footer
                  │
        ┌─────────▼──────────────┐
        │ Phase 4: ANIMATIONS     │
        └─────────┬──────────────┘
                  │
        ┌─────────▼─────────────────────────────┐
        │ @Code Add animations & effects        │
        │ - Scroll animations                    │
        │ - Hover effects                        │
        │ - Page transitions                     │
        │ - Interactive elements                 │
        └─────────┬─────────────────────────────┘
                  │
        ┌─────────▼──────────────┐
        │ Phase 5: OPTIMIZATION   │
        └─────────┬──────────────┘
                  │
        ┌─────────▼─────────────────────────────┐
        │ @Refactor Polish & optimize           │
        │ - Performance                          │
        │ - Bundle size                          │
        │ - Accessibility                        │
        │ - Mobile responsive                    │
        └─────────┬─────────────────────────────┘
                  │
        ┌─────────▼────────┐
        │  ✨ DONE!         │
        │ Ready to deploy   │
        └───────────────────┘
```

---

## Phase 1: Planning (5-10 minutes)

### Screenshot of what you'll see:
```
┌──────────────────────────────────────────────┐
│ OpenClaude v0.14.0                           │
│ Provider: OpenAI (gpt-4o)                    │
│ Type /help for commands                      │
├──────────────────────────────────────────────┤
│ > _                                           │
└──────────────────────────────────────────────┘
```

### What you type:
```
@Plan I want to create a vibey portfolio website with:
- Hero section (animated gradient + text animation)
- Services showcase (glassmorphism cards)
- Projects grid (with hover effects)
- Testimonials (infinite slider)
- Contact form
- Dark mode toggle (smooth transition)

Tech stack: React 18 + TypeScript + Tailwind CSS + Framer Motion
Target: Modern, smooth, premium feeling

Show me:
1. Folder structure
2. Component hierarchy
3. Setup instructions
4. Design system (colors, typography, spacing)
```

### What agent returns:
```
✓ Complete folder structure
✓ Component list & hierarchy
✓ npm packages to install
✓ Design tokens
✓ Setup steps
```

---

## Phase 2: Setup (10-15 minutes)

### Create new project
```powershell
mkdir my-portfolio
cd my-portfolio
npm init -y
npm install react react-dom
npm install -D vite @vitejs/plugin-react typescript
npm install -D tailwindcss postcss autoprefixer
npm install framer-motion
```

### In OpenClaude, ask:
```
@Code Setup React + Tailwind + Vite:
1. Create vite.config.ts
2. Setup tailwind.config.js
3. Create index.html
4. Create src/main.tsx with React entry
5. Create App.tsx with basic structure
6. Add build scripts to package.json

Show all files with content
```

### What you get:
```
✓ vite.config.ts (configured)
✓ tailwind.config.js (with custom colors)
✓ Complete App.tsx skeleton
✓ package.json with scripts
✓ Ready to run: npm run dev
```

---

## Phase 3: Components (30-45 minutes)

### Build one component at a time

#### 3.1 Header Component
```
@frontend-dev Create Header component:
- Navigation menu
- Logo
- Dark mode toggle
- Smooth hover effects
- Mobile responsive menu

File: src/components/Header.tsx
Export named export
```

#### 3.2 Hero Section
```
@frontend-dev Create Hero section:
- Animated gradient background (follows mouse slightly)
- Hero title with character animation (fade + slide up)
- Subtitle with fade in delay
- CTA buttons with ripple effect
- Scroll indicator animated

Use: Framer Motion
File: src/components/Hero.tsx
Duration: 0.5-0.8s for animations
```

#### 3.3 Service Cards
```
@frontend-dev Create ServiceCard component:
- Glassmorphism design
- Semi-transparent white background
- Blur effect
- Gradient border (animated on hover)
- Icon + title + description
- Smooth scale effect on hover

File: src/components/ServiceCard.tsx
Use Tailwind CSS
```

---

## Phase 4: Animations (20-30 minutes)

### Add smooth scrolling
```
@Code Create custom hook useScrollAnimation:
- Detect when element enters viewport
- Trigger fade-in + slide-up animation
- 0.3s duration
- Use Intersection Observer API

File: src/hooks/useScrollAnimation.ts

Usage: const animationControls = useScrollAnimation()
```

### Add page transitions
```
@Code Add page entrance animations:
- Fade in on mount
- Stagger child elements
- Use Framer Motion layoutId for smooth transitions
- 0.4s duration

Apply to: All major sections
```

### Theme toggle animation
```
@Code Implement theme system:
- React Context for theme state
- Smooth color transition (0.3s)
- localStorage persistence
- Icon animation (sun ↔️ moon)

File: src/providers/ThemeProvider.tsx
```

---

## Phase 5: Optimization (15-20 minutes)

### Performance check
```
@Refactor Check and optimize:
1. Remove unused imports
2. Add React.memo() where needed
3. Code split components
4. Optimize images
5. Check bundle size

Command: npm run build
Target: < 200KB bundle
```

### Accessibility
```
@Code Add accessibility:
1. Semantic HTML
2. ARIA labels
3. Keyboard navigation
4. Color contrast
5. Focus management
```

---

## Example: Complete Hero Component Request

```
@frontend-dev Create a vibey Hero component:

Features:
- Full-height hero section
- Animated gradient background (purple → cyan)
- Background responds subtly to mouse movement (parallax)
- Hero text animates on load:
  * Main title: character animation (staggered fade in)
  * Subtitle: fade in 0.3s delayed
- Two buttons (Call-to-action):
  * Primary: scale + glow effect on hover
  * Secondary: outline style with border animation
- Scroll indicator: animated chevron at bottom (bounces)
- Responsive: Stack on mobile, full on desktop

Styling:
- Use Tailwind CSS for base styles
- Use Framer Motion for animations
- Colors: gradient from purple (#7C3AED) to cyan (#06B6D4)
- Typography: Large, bold, premium

Code structure:
- src/components/Hero.tsx (main component)
- src/lib/animations.ts (animation variants)
- Use absolute positioning for scroll indicator
- All animations GPU-accelerated

Show me: Full component code + usage example
```

### What you receive:
```tsx
// Hero.tsx - Complete with animations
// animation variants - Reusable
// Usage example
// Mobile responsive version
// Dark mode support
```

---

## Copy-Paste Workflow

### Day 1 Setup
```powershell
mkdir vibey-portfolio
cd vibey-portfolio
npm init -y
npm install react react-dom framer-motion
npm install -D vite tailwindcss typescript
openclaude
```

### In OpenClaude (Day 1)
```
@Plan Design portfolio architecture
@Code Setup Vite + Tailwind
```

### Day 2-3: Components
```
@frontend-dev Create [component name]
@Code Add animations to [section]
```

### Day 4: Polish
```
@Refactor Optimize performance
@Code Add accessibility features
```

---

## Real-World Example: Full Session

### 1️⃣ Start
```powershell
cd my-vibey-site
openclaude
```

### 2️⃣ Plan (Type this)
```
@Plan Design a portfolio for a designer with:
- Animated hero
- Portfolio grid showcase
- Client testimonials carousel
- Contact form
- About section with timeline

Tech: React + TypeScript + Tailwind + Framer Motion
```

### 3️⃣ Setup (Type this)
```
@Code Initialize project:
1. Create folder structure
2. Setup Tailwind
3. Create App.tsx with layout
4. Define color system
5. Create base component templates
```

### 4️⃣ Build Components (Type each)
```
@frontend-dev Create Header with dark mode toggle
@frontend-dev Create animated Hero section
@frontend-dev Create PortfolioGrid component
@frontend-dev Create TestimonialCarousel
```

### 5️⃣ Add Animations (Type each)
```
@Code Add scroll animations to all sections
@Code Add hover effects to interactive elements
@Code Create page transition animations
```

### 6️⃣ Polish (Type this)
```
@Refactor Optimize performance, add accessibility, check mobile
```

---

## Time Estimate

| Phase | Time | Tasks |
|-------|------|-------|
| Planning | 5-10 min | Architecture, design tokens |
| Setup | 10-15 min | Vite, Tailwind, structure |
| Components | 30-45 min | 5-8 components |
| Animations | 20-30 min | Effects, transitions |
| Optimization | 15-20 min | Performance, a11y |
| **Total** | **80-120 min** | **Complete project** |

---

## Troubleshooting During Development

### If animation is janky:
```
@Code Fix animation jitter:
- Add will-change: transform
- Use transform instead of margin
- Check for layout shifts
- Enable GPU acceleration
```

### If mobile looks bad:
```
@frontend-dev Fix mobile responsive:
- Stack components on small screens
- Reduce animation complexity on mobile
- Test on actual device
```

### If performance is slow:
```
@Refactor Optimize for performance:
- Remove unused code
- Lazy load components
- Optimize images
- Code split routes
```

---

## Final Checklist

Before deploying:
```
□ All animations smooth (60 FPS)
□ Mobile responsive tested
□ Dark mode working
□ Accessibility checked
□ Performance optimized
□ SEO meta tags added
□ Error handling added
□ Loading states implemented
□ Form validation working
□ Images optimized
```

---

## Next Steps

1. **Edit `.openclaude.json`** with your real API key
2. **Open terminal** in this folder
3. **Run `openclaude`**
4. **Start with @Plan** prompt
5. **Follow the workflow above**

Good luck! 🚀✨
