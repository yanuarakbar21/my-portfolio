# OpenClaude Configuration Guide

## ✅ Completed Setup Steps

### 1. Installation
- OpenClaude CLI v0.14.0 installed globally
- Run: `npm install -g @gitlawb/openclaude` (already done)

### 2. Configuration File
- File: `C:\Users\lenovo\.openclaude.json`
- Provider: OpenAI (gpt-4o)
- Status: Template created, awaiting API key

## 📝 Next Steps: Edit Your Configuration

1. **Open** `C:\Users\lenovo\.openclaude.json` in any text editor or VS Code
2. **Find** this line:
   ```json
   "apiKey": "sk-your-openai-api-key-here"
   ```
3. **Replace** with your actual OpenAI API key (starts with `sk-`)
4. **Save** the file

## 🚀 How to Use OpenClaude

### Start OpenClaude
Open PowerShell/Terminal in any directory and run:
```powershell
openclaude
```

### Available Commands Inside OpenClaude
- `/provider` - Change or configure AI provider
- `/model` - Switch to different model
- `/agents` - View AI agents
- Type normally to chat with AI
- Use file tools: `edit file.txt`, `cat file.txt`, `grep search`, `bash ls -la`

### Example Workflow
```
> /provider
> openai  # (if you choose this option)
> Tell me what files are in this directory
> @gpt-4o Let me refactor this code
> /tasks   # View available tasks
```

## 📚 Provider Configuration Options

If you want to switch providers later, add to `.openclaude.json`:

### Multiple Providers Setup
```json
{
  "agentModels": {
    "gpt-4o": {
      "type": "openai",
      "apiKey": "sk-your-openai-key",
      "model": "gpt-4o"
    },
    "ollama-local": {
      "type": "openai",
      "baseUrl": "http://localhost:11434/v1",
      "model": "qwen2.5-coder:7b"
    }
  },
  "agentRouting": {
    "default": "gpt-4o",
    "Explore": "ollama-local"
  }
}
```

## 💡 Tips for VS Code Integration

**Option 1: Terminal in VS Code**
- Open integrated terminal: Ctrl + `
- Run: `openclaude`

**Option 2: External Terminal**
- Open PowerShell
- Navigate to any project folder
- Run: `openclaude`

**Option 3: PivotCLI Extension**
- Install "PivotCLI" extension in VS Code
- Provides sidebar to launch OpenClaude

## 🔗 Resources
- Docs: https://github.com/Gitlawb/openclaude
- Windows Setup: https://github.com/Gitlawb/openclaude/blob/main/docs/quick-start-windows.md
- Provider Config: https://github.com/Gitlawb/openclaude#supported-providers

## ⚠️ Important Notes
- Keep your API key secret - don't commit `.openclaude.json` to git
- First run: OpenClaude might ask for `/provider` setup - follow the interactive prompts
- All configuration is stored in `~/.openclaude.json` (user home directory)

---

# OpenClaude Agents for Project Creation

## 🤖 What Are Agents?

Agents are specialized AI workflows in OpenClaude designed for specific tasks:
- **Explore** - Codebase exploration and Q&A
- **Plan** - Project planning and architecture
- **Code** - General coding and development
- **Refactor** - Code refactoring and optimization
- And more custom agents...

## 🚀 Using Agents for Vibecoding Project Creation

### Step 1: Start OpenClaude
```powershell
cd your-project-folder
openclaude
```

### Step 2: List Available Agents
Inside OpenClaude CLI, type:
```
/agents
```

You'll see all available agents. Example output:
```
Available Agents:
1. Explore      - Codebase exploration and analysis
2. Plan         - Architecture and planning
3. Code         - General coding
4. Refactor     - Code optimization
5. frontend-dev - Frontend development specialist
6. backend-dev  - Backend development specialist
```

### Step 3: Use Specific Agent
To use a specific agent for your task, use the `@` prefix or `/select-agent`:

```
@Explore Map the current project structure
@Plan Create architecture for a portfolio website
@frontend-dev Build a React component for hero section
```

Or switch agents:
```
/select-agent Plan
Tell me how to structure a portfolio project
```

### Step 4: Practical Vibecoding Workflow

#### A. Project Planning Phase
```
@Plan Design a modern portfolio website with these sections:
- Hero with animated gradient background
- Services/Skills showcase with cards
- Portfolio/Projects grid
- Testimonials slider
- Contact form with animations
- Smooth scrolling and transitions
```

#### B. Architecture Phase
```
@Plan Create folder structure and component hierarchy for this portfolio:
- Use React + TypeScript + Tailwind CSS
- Component-based architecture
- Utility functions for animations
- Custom hooks for scroll effects
```

#### C. Development Phase
```
@frontend-dev Create a React component for the Hero section with:
- Animated gradient background that responds to mouse movement
- Dynamic text animation on scroll
- CTA buttons with hover effects
- Responsive design
```

#### D. Refinement Phase
```
@Code Help me enhance the animations in the Hero component:
- Add Framer Motion for complex animations
- Optimize performance
- Add accessibility features
```

## 📋 Practical Command Examples

### Create New Component
```
@frontend-dev Generate a React component for testimonials slider with:
- Infinite auto-scroll
- Manual navigation arrows
- Responsive grid (1-3 columns based on screen)
- Hover effects
```

### Analyze Existing Code
```
@Explore Review my project structure and explain:
- Component hierarchy
- File organization
- Data flow patterns
```

### Optimize Code
```
@Refactor Look at my components folder and:
- Identify code duplication
- Extract shared logic
- Suggest performance improvements
```

### Debug Issues
```
@Code Debug this CSS animation issue:
- Smooth scrolling not working on Safari
- Suggest fixes with code examples
```

## 🎨 Vibecoding Tips with Agents

### 1. Visual/Animation-Focused Requests
```
@frontend-dev I want a "glassmorphism" card component with:
- Semi-transparent background with blur effect
- Gradient border animation on hover
- Smooth transitions
- Works on dark/light theme
```

### 2. Multi-Step Projects
```
@Plan Help me break down building a portfolio into phases
@Code Generate component templates for each phase
@Refactor Optimize the components for performance
```

### 3. Design System Creation
```
@Code Create a design system with:
- Color palette definitions
- Typography scale
- Reusable component library
- Animation utilities
```

## 🔄 Agent Routing (Advanced)

If you want different agents to use different models (cost optimization):

Edit `.openclaude.json`:
```json
{
  "agentModels": {
    "gpt-4o": {
      "type": "openai",
      "apiKey": "sk-your-key",
      "model": "gpt-4o"
    },
    "gpt-4-turbo": {
      "type": "openai",
      "apiKey": "sk-your-key",
      "model": "gpt-4-turbo"
    }
  },
  "agentRouting": {
    "Plan": "gpt-4o",
    "Explore": "gpt-4-turbo",
    "frontend-dev": "gpt-4o",
    "default": "gpt-4o"
  }
}
```

## 💡 Pro Tips

### Tip 1: Context Awareness
Agents understand your project context. They can:
- Read files you mention
- Execute bash/grep commands
- Preview changes before applying

### Tip 2: Interactive Workflow
```
User: @frontend-dev Create a button component
Agent: [Generates code] Would you like me to also:
       1. Add more variants (primary, secondary, ghost)?
       2. Add loading state?
       3. Add disabled state?

User: All three please, and add animation on hover
Agent: [Updates code with all features]
```

### Tip 3: Multi-File Projects
```
@Code Refactor my components to use a shared hooks pattern:
- analyze all components in src/components/
- extract common logic to src/hooks/
- update imports across all files
- show me a summary of changes
```

### Tip 4: Animation Libraries
Ask agents to use popular animation libraries:
```
@frontend-dev Create animated scroll section using:
- Framer Motion for smooth animations
- React Intersection Observer for trigger
- Tailwind CSS for styling
```

## 🛠️ File Operations with Agents

Agents can directly work with files:

```
@Code Edit this file and make these changes:
- Rename all instances of 'Button' to 'CustomButton'
- Add TypeScript types to all functions
- Add comments explaining complex logic
- File: src/components/Button.tsx

@frontend-dev Create new files:
1. src/components/Hero.tsx
2. src/components/Services.tsx
3. src/hooks/useScrollAnimation.ts
4. src/lib/animations.ts
```

## 🧠 Agent Selection Strategy

| Task | Best Agent | Why |
|------|-----------|-----|
| Understand code structure | Explore | Specialized in codebase analysis |
| Design architecture | Plan | Excels at high-level planning |
| Build UI components | frontend-dev | Specialist in frontend development |
| Fix bugs | Code | General debugging capability |
| Clean code | Refactor | Optimizes existing code |
| Complete project setup | Plan + Code | Two-phase approach |

## 📚 Example: Full Portfolio Project Flow

### Phase 1: Planning
```
@Plan Design a complete portfolio site structure:
- Target audience: job seekers/freelancers
- Pages needed: home, projects, blog, contact
- Key features: dark mode, animations, responsiveness
- Technology stack: React, TypeScript, Tailwind
```

### Phase 2: Architecture
```
@Code Generate the project skeleton:
- Create folder structure
- Setup configuration files
- Create base component templates
```

### Phase 3: Component Creation
```
@frontend-dev Build components one by one:
1. @frontend-dev Create Header with navigation
2. @frontend-dev Create Hero section with animations
3. @frontend-dev Create Projects grid with hover effects
4. @frontend-dev Create Contact form
```

### Phase 4: Refinement
```
@Refactor Optimize all components for:
- Performance
- Bundle size
- Accessibility
- Mobile responsiveness
```

### Phase 5: Polish
```
@Code Add finishing touches:
- Add animations using Framer Motion
- Implement theme switching
- Add loading states
- Test on different devices
```

---

## Quick Command Reference

```
/agents              # List all available agents
/select-agent <name> # Switch to specific agent
@Explore [prompt]   # Use Explore agent
@Plan [prompt]      # Use Plan agent
@Code [prompt]      # Use Code agent
@frontend-dev       # Use frontend specialist
/model              # Switch AI model
/provider           # Configure provider
/tasks              # View available tasks
```
