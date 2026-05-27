# 🚀 OpenClaude Agent Quick Reference Card

## Instant Start

```powershell
openclaude
```

Inside OpenClaude:
```
/agents                    # See all agents
@Plan Your project idea    # Use specific agent
/model                     # Change model
/provider                  # Configure provider
```

---

## Agent Roles

| Agent | Best For | Example |
|-------|----------|---------|
| @Plan | Architecture, design system | "Design portfolio structure" |
| @Code | Implementation, setup | "Setup React + Tailwind" |
| @frontend-dev | UI, components, animations | "Create animated hero" |
| @Explore | Understanding code | "Analyze project structure" |
| @Refactor | Optimization, cleanup | "Optimize performance" |

---

## 🎨 Vibecoding Prompts

### 1. Project Setup
```
@Plan Design a vibey portfolio with:
- Hero + Projects + Contact sections
- Dark mode toggle
- Smooth scroll animations
- Modern colors (purple + cyan)

Tech: React + TypeScript + Tailwind + Framer Motion
```

### 2. Hero Component
```
@frontend-dev Create Hero with:
- Animated gradient background
- Text animation (fade + slide)
- Interactive CTA button
- Scroll indicator

Library: Framer Motion
```

### 3. Smooth Scrolling
```
@Code Add scroll animations:
- Fade in on scroll
- Parallax effects
- Intersection Observer
```

### 4. Glassmorphism Cards
```
@frontend-dev Design card component:
- Semi-transparent + blur background
- Gradient border (animated hover)
- Smooth transitions
```

### 5. Dark Mode
```
@Code Implement theme system:
- Dark/light toggle
- Smooth color transition (0.3s)
- localStorage persistence
```

---

## 💡 Pro Tips

✅ **DO:**
- Start with `@Plan` for architecture
- Give context (device, browser, constraints)
- Ask agent to show changes incrementally
- Test after each component

❌ **DON'T:**
- Ask for entire project at once
- Use vague descriptions
- Skip planning phase
- Ignore performance

---

## File Editing Examples

```
@Code Create new file:
- src/components/Hero.tsx
- src/hooks/useScrollAnimation.ts
- src/lib/animations.ts

@Code Edit existing file:
"In Button.tsx, add loading state animation"

@Refactor Review and optimize:
"src/components/ - find duplicated code"
```

---

## Animation Libraries to Request

- **Framer Motion** - Advanced animations
- **Intersection Observer** - Scroll detection
- **Tailwind CSS** - Utility animations
- **CSS Transitions** - Simple effects
- **AOS** - Animate on scroll library

---

## Performance Checks

After building ask:
```
@Refactor Check performance:
- Bundle size
- Animation FPS
- Core Web Vitals
- Mobile optimization
```

---

## Workflow Example (Complete)

```
# 1. Setup
@Plan Architecture for portfolio site

# 2. Project skeleton
@Code Generate folder structure & configs

# 3. Design system
@Code Create colors/typography utilities

# 4. Components (one by one)
@frontend-dev Create Header component
@frontend-dev Create Hero section
@frontend-dev Create Projects grid
@frontend-dev Create Contact form

# 5. Animations
@Code Add scroll animations
@Code Add hover effects
@Code Add transitions

# 6. Polish
@Refactor Optimize everything
@Code Add accessibility features
@Code Add meta tags & SEO
```

---

## Quick Commands Inside OpenClaude

```
/agents              # List agents
/select-agent NAME   # Switch agent
/model              # Change model
/provider           # Configure provider
/tasks              # View available tasks
help                # Get help
exit                # Exit OpenClaude
```

---

## Getting Unstuck

| Problem | Solution |
|---------|----------|
| Agent not understanding | Give more context, paste code |
| Output too long | Ask for "concise version" |
| Want different style | Say "More modern/minimalist/vibey" |
| Need multiple files | Say "Create these files: ..." |
| Want to restart | Type `exit` and run `openclaude` again |

---

## When to Use Each Agent

**START HERE: @Plan**
- New project
- Major architecture decision
- Design system needed

**THEN: @Code**
- Setup and configurations
- File structure creation
- Utility functions

**THEN: @frontend-dev**
- React/Vue/Angular components
- Styling and animations
- Interactive UI

**FINALLY: @Refactor**
- Performance optimization
- Code cleanup
- Testing setup

---

## Popular Prompts

1. "I want a modern portfolio website. Plan the structure."
2. "Create React boilerplate with TypeScript and Tailwind"
3. "Build a glassmorphism card component with animations"
4. "Add smooth scroll animations to page sections"
5. "Optimize my components for performance"
6. "Create an animated number counter"
7. "Build a dark mode toggle with smooth transition"
8. "Add a parallax effect to hero section"

---

## Resources

- **Docs:** https://github.com/Gitlawb/openclaude
- **Issues:** https://github.com/Gitlawb/openclaude/issues
- **Discussions:** https://github.com/Gitlawb/openclaude/discussions

---

**Save this card and refer back frequently!** 📌

For detailed guides, see:
- `OPENCLAUDE_SETUP.md` - Full setup guide
- `VIBECODING_AGENT_GUIDE.md` - Vibecoding prompts
