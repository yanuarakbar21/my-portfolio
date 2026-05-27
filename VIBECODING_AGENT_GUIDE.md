# 🎨 Vibecoding dengan OpenClaude Agents

Panduan praktis untuk menggunakan OpenClaude agents dalam membuat project dengan fokus pada visual, animasi, dan user experience.

## 🚀 Quick Start: Buat Project Baru dengan Agent

### 1. Setup Folder Baru
```powershell
mkdir my-vibecoding-project
cd my-vibecoding-project
npm init -y
```

### 2. Jalankan OpenClaude
```powershell
openclaude
```

### 3. Mulai dengan Planning
```
@Plan Saya ingin membuat website portfolio yang vibey dengan:
- Hero section dengan animated gradient
- Project showcase dengan glassmorphism cards
- Smooth scroll animations
- Dark mode toggle dengan smooth transition
- Modern typography dan spacing
Stack: React, TypeScript, Tailwind CSS, Framer Motion

Buatkan saya:
1. Folder structure yang clean
2. Component architecture
3. Setup files yang dibutuhkan (tsconfig, vite config, dll)
```

Agent akan menghasilkan struktur proyek lengkap!

---

## 🎯 Agent Prompts untuk Setiap Fase

### Fase 1: PROJECT SETUP

```
@Plan Buat project structure untuk React + Vite + Tailwind:
- File layout yang clean
- Config files yang diperlukan
- Cara setup tailwind
- Folder organization

Tunjukkan command yang perlu dijalankan step by step
```

### Fase 2: DESIGN SYSTEM

```
@Code Buatkan design system dengan:
1. colors.ts - Warna palette (vibrant, modern)
2. typography.ts - Font scales
3. spacing.ts - Spacing system
4. animations.ts - Reusable animation definitions

Gunakan Tailwind dan CSS-in-JS untuk animasi
```

### Fase 3: COMPONENT CREATION

#### 3.1 Hero Section dengan Vibey Feel
```
@frontend-dev Buatkan Hero component dengan:
- Animated gradient background (gerak subtle, responif ke mouse)
- Hero text dengan character animation (fade in + slide up saat load)
- CTA button dengan interactive hover effect (scale + shadow)
- Scroll indicator yang animated
- Responsive untuk mobile

Pakai Framer Motion untuk animasi smooth
```

#### 3.2 Project Card dengan Glassmorphism
```
@frontend-dev Buatkan ProjectCard component:
- Glassmorphism background (semi-transparent + blur)
- Gradient border yang animated on hover
- Image dengan parallax effect on scroll
- Overlay dengan project details
- Smooth transition semua elements

Style: Modern, vibey, mewah
```

#### 3.3 Smooth Scroll Animations
```
@Code Buatkan custom hook: useScrollAnimation
- Detect element coming into view
- Trigger animations saat element visible
- Smooth fadeIn + slideUp effect
- Parallax effect optional

Gunakan Intersection Observer API
```

### Fase 4: ANIMATIONS & POLISH

#### 4.1 Advanced Animations
```
@frontend-dev Tambahkan advanced animations:
1. Page transition animations
2. Staggered animations untuk list items
3. Mouse follow effect untuk background
4. Smooth scroll behavior
5. Loading skeleton animations

Library: Framer Motion + CSS modules
```

#### 4.2 Theme System
```
@Code Implementasikan dark/light theme dengan:
- Smooth color transition (0.3s duration)
- Persistent theme setting (localStorage)
- CSS variables untuk semua colors
- Provider component untuk context

Pakai React Context API
```

### Fase 5: OPTIMIZATION & REFINEMENT

```
@Refactor Optimize seluruh project:
1. Code splitting
2. Component memoization
3. Animation performance
4. Image optimization
5. Bundle size reduction

Tunjukkan before/after metrics
```

---

## 📋 Pre-Made Prompts (Copy-Paste Ready)

### Prompt 1: Animated Button Component
```
@frontend-dev Create an interactive button component with:
- Primary and secondary variants
- Hover effect: slight scale up + shadow glow
- Click animation: ripple effect
- Loading state dengan spinning icon
- Disabled state dengan opacity
- Smooth transitions (150ms)

Use: Tailwind CSS + Framer Motion
```

### Prompt 2: Smooth Scrollbar
```
@Code Create a custom scrollbar component:
- Hide default scrollbar
- Custom styled progress bar
- Animated when scrolling
- Smooth behavior
- Responsive height

Use: CSS + React hooks
```

### Prompt 3: Animated Counter
```
@frontend-dev Create NumberCounter component:
- Animasi count dari 0 ke final number
- Triggered when comes into view
- Smooth easing animation
- Format numbers dengan separators
- Duration: 2 seconds

Use: Framer Motion + Intersection Observer
```

### Prompt 4: Gradient Text Animation
```
@frontend-dev Create animated gradient text:
- Text dengan gradient yang gerak/animate
- Effect: smooth color shift (merah -> biru -> ungu -> merah)
- Duration: 3 seconds infinite
- Hover effect: speed up
- Responsive text size

Use: CSS + Tailwind utilities
```

### Prompt 5: Parallax Hero Image
```
@frontend-dev Create hero section dengan:
- Large background image
- Parallax effect saat scroll
- Slower scroll speed than content
- Text yang scroll normal
- Mobile: disable parallax (use fixed instead)

Use: React + CSS transform
```

---

## 🎬 Animation Libraries Integration

### Prompt untuk Framer Motion
```
@Code Implementasikan Framer Motion untuk:
1. Page entrance animations
2. Component stagger animations
3. Gesture interactions (whileHover, whileTap)
4. Variants untuk clean code
5. Exit animations

Setup: npm install framer-motion
```

### Prompt untuk AOS (Animate On Scroll)
```
@Code Setup AOS library untuk:
1. Fade animations on scroll
2. Slide animations
3. Custom offset
4. Trigger timing

Setup: npm install aos
```

---

## 🔧 Troubleshooting dengan Agent

### Issue 1: Animasi Tidak Smooth
```
@Code Bantu debug animasi yang tidak smooth:
- Current animation: [paste code]
- Masalah: jitter/lag saat scroll
- Hardware: [describe device]

Suggest: GPU acceleration, requestAnimationFrame, memo()
```

### Issue 2: Mobile Performance
```
@Refactor Optimize mobile performance:
- Reduce animation complexity on mobile
- Disable expensive animations
- Use CSS animations instead of JS
- Check dengan Chrome DevTools

Target: 60 FPS on mobile
```

### Issue 3: Responsive Issues
```
@Code Help me fix responsive design:
- Desktop: working fine
- Tablet: [describe issue]
- Mobile: [describe issue]

Code: [paste relevant component]
```

---

## 💡 Pro Tips & Tricks

### Tip 1: Reusable Animation Variants
```
@Code Buatkan variants.ts untuk Framer Motion:
- fadeIn
- slideInUp
- slideInLeft
- scaleIn
- staggerContainer
- staggerChild

Pakai di semua components
```

### Tip 2: Multi-Agent Workflow
Workflow optimal untuk project besar:
```
1. @Plan - Define architecture & features
2. @Code - Setup project structure
3. @frontend-dev - Build UI components
4. @Code - Add animations & effects
5. @Refactor - Optimize & polish
```

### Tip 3: Incremental Development
Jangan minta semuanya sekaligus:
```
❌ JANGAN: Buatkan seluruh website sekarang

✅ LAKUKAN:
1. @Plan Design structure
2. @frontend-dev Buat Header component
3. @frontend-dev Buat Hero component
4. @Code Add animations
... (step by step)
```

### Tip 4: Version Control
Setelah agent generate code:
```powershell
git add .
git commit -m "feat: Initial setup from OpenClaude agent"
```

---

## 🎨 Vibey Color Combinations

Minta agent untuk styling:
```
@Code Implementasikan color scheme dengan:
Primary: #7C3AED (Purple Vibrant)
Secondary: #06B6D4 (Cyan Modern)
Accent: #EC4899 (Pink Bold)
Background: #0F172A (Dark)
Text: #F1F5F9 (Light)

Gunakan Tailwind custom colors
```

---

## 📱 Responsive Design Pattern

```
@frontend-dev Create responsive component:
- Mobile (< 640px): Single column, larger touch targets
- Tablet (640-1024px): Two columns, optimized spacing
- Desktop (> 1024px): Full layout, dense information

Use Tailwind breakpoints: sm, md, lg, xl
```

---

## 🚀 Testing dengan Agent

```
@Code Buatkan unit tests untuk components:
- Test rendering
- Test interactions
- Test animations trigger

Use: Vitest + React Testing Library
```

---

## 📊 Performance Monitoring

```
@Code Tambahkan performance monitoring:
- Track animation FPS
- Monitor bundle size
- Check Core Web Vitals
- Console warnings untuk slow animations

Use: Web Vitals library
```

---

## 🎯 Common Vibecoding Goals

| Goal | Agent | Example Prompt |
|------|-------|---|
| Smooth animations | @frontend-dev | "Add smooth scroll animations to sections" |
| Modern design | @frontend-dev | "Create glassmorphism cards with gradient borders" |
| Interactive UI | @Code | "Add mouse follow parallax effect" |
| Performance | @Refactor | "Optimize animations for 60 FPS" |
| Accessibility | @Code | "Add ARIA labels and keyboard navigation" |

---

## 🔗 Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Animations](https://tailwindcss.com/docs/animation)
- [Web APIs: Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [OpenClaude GitHub](https://github.com/Gitlawb/openclaude)

---

## 📞 Getting Help

Jika agent tidak mengerti:
1. Berikan konteks yang lebih jelas
2. Paste code yang problematic
3. Describe expected behavior vs actual
4. Use `/select-agent` untuk switch agent jika perlu

Contoh yang baik:
```
@Code Debug this animation, currently:
[paste code]

Expected: Smooth 0.3s fade in
Actual: Jumpy, takes 1 second

Device: MacBook Pro M1, Chrome 120
```

---

**Happy Vibecoding! 🎨✨**
