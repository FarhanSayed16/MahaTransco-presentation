# The AI Masterclass

An interactive, web-based presentation and workshop toolkit for **The AI Masterclass** — training administrative officers to use AI effectively and safely.
 

Unlike a traditional static PowerPoint, this project is a fully functional web application built to train government officers on how to use Artificial Intelligence effectively, securely, and responsibly.

---

## 🎯 The Importance of this Project

As Artificial Intelligence tools like ChatGPT, Claude, and Gemini become ubiquitous, government and utility organizations face a dual challenge:
1. **Capitalizing on Efficiency:** Using AI to draft circulars, summarize massive reports, and analyze data to save thousands of hours.
2. **Mitigating Extreme Risk:** Preventing the accidental upload of confidential citizen data (PII) to public AI tools, and training officers to identify highly sophisticated deepfakes and misinformation.

This project exists to bridge that gap. It provides a highly interactive, engaging, and hands-on environment to teach senior officers the "Officer Operating System (OS)"—a set of daily disciplines for interacting with AI safely.

---

## ✨ Key Features

Because this presentation is a React application, it includes interactive features that are impossible in standard slide decks:

- **The Prompt Playground (`/playground`)** 
  An embedded, interactive tool where officers can learn how to structure high-quality prompts (Role, Context, Task, Audience). It includes one-click copying to external LLMs and teaches the importance of prompt engineering.
- **Drag-and-Drop Data Tier Game** 
  An interactive sorting drill where the presenter drags realistic government documents (like FIRs, Tenders, and Press Releases) into the correct security tier (Public, Enterprise, Confidential, Classified).
- **The 6-Step Deepfake Drill** 
  An interactive, step-by-step UI walking officers through the "S.H.I.E.L.D Protocol" (Pause, Source, Inspect, Search, Verify, Escalate) to defend against viral deepfakes.
- **Built-in Markdown Resource Viewer** 
  A dedicated document viewer that beautifully renders the "Take-Home Resource Pack" (Playbooks, Checklists, Cheat Sheets). It also includes an educational UI explaining *why* Markdown is the native language of AI.
- **Data-Driven Content Engine** 
  All slide text, drills, and resources are decoupled from the code and stored in simple JSON and Markdown files. This allows content updates without touching the underlying React components.

---

## 📸 Visuals

<div align="center">
  <img src="docs/images/1.png" width="48%" />
  <img src="docs/images/2.png" width="48%" />
  <img src="docs/images/3.png" width="48%" />
  <img src="docs/images/4.png" width="48%" />
  <img src="docs/images/5.png" width="48%" />
  <img src="docs/images/6.png" width="48%" />
  <img src="docs/images/7.png" width="48%" />
  <img src="docs/images/8.png" width="48%" />
</div>

---

## 🛠️ How We Approached It (The Architecture)

### 1. Technology Stack
- **Framework:** Next.js 16 (App Router) & React 19 for blazing-fast static generation and modern routing.
- **Styling:** Tailwind CSS v4 for rapid, responsive UI development.
- **Icons & Visuals:** `lucide-react` for crisp, professional iconography.
- **Markdown Parsing:** `react-markdown` and `@tailwindcss/typography` for beautifully rendering AI-native document files directly in the browser.
- **Data Validation:** `zod` to strictly type-check all presentation content files.

### 2. Separation of Content and Code
To ensure the workshop could evolve over time, we built a custom "Scene Rendering" engine. 
- The React components (`components/scenes/layouts/*`) dictate *how* a slide looks.
- The JSON files (`content/scenes/*.json`) dictate *what* the slide says.
- The `SceneSwitcher` dynamically pairs the JSON data with the correct layout component based on the URL hash (e.g., `#01-opening`).

### 3. Design Philosophy
We designed the UI to feel **authoritative yet approachable**. 
- Using a clean, professional color palette (Deep Navy, Teal, Soft White).
- Ensuring high contrast and large typography so slides are easily readable from the back of a large conference room.
- Adding subtle micro-animations (card lifts, scale effects) to make the experience feel premium and engaging.

---

## 🚀 Getting Started

To run this workshop application locally:

```bash
# 1. Install dependencies
pnpm install

# 2. Run the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the presentation. You can navigate through slides using the on-screen buttons or the Left/Right arrow keys on your keyboard.

### Additional Commands
- `pnpm build` - Build the highly optimized static assets for production deployment.
- `pnpm start` - Start the production server.
- `pnpm validate` - Run the Zod schema validation script against all JSON content files to ensure no formatting errors exist before presenting.
