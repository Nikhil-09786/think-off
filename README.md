# THINK-OFF

> **Think. Solve. Submit. Compete.**  
> A competitive knowledge-sharing and problem-solving social network for Indian & global students.

---

## 🌟 Overview

Think-Off combines:
1. **LeetCode & Codeforces Competitive Mechanics**: Subject-wise Elo ratings, global & national percentiles, step-wise rubrics, and timed contests.
2. **Instagram Reels Discovery Feed**: Academic vertical-scrolling feed of high-yield problems, mathematical theorems, and top solver demonstrations.
3. **Dedicated Solution Workspace**: Rich-text LaTeX equations & multi-page handwritten image/PDF uploads with OCR transcription.
4. **AI-Assisted Multi-Dimensional Evaluation**: Evaluates Final Answer, Reasoning Steps, Completeness, Presentation Clarity, and Method Efficiency.
5. **Adaptive Personal AI Teacher**: Learns from student solving history, diagnoses errors, and generates targeted practice questions with authorized source citations.

---

## 🚀 Getting Started

### 1. Set Active Workspace
Set your Antigravity workspace to:
```
C:\Users\Nikhil Yadav\.gemini\antigravity\scratch\think-off
```

### 2. Development Server
Run the local dev server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm start
```

---

## 📚 Core Features & Architecture

| Feature | Description | Route |
| :--- | :--- | :--- |
| **Home (Reels Feed)** | Vertical discovery feed for academic questions with KaTeX math rendering, top solver badges, solve/save/share actions. | `/` |
| **Explore** | Global search across problems, scholars, and live competitive tournaments. | `/explore` |
| **Question Catalog** | Curated directory filtered by Exam (JEE, NEET, UPSC, GATE), Subject, and Difficulty. | `/questions` |
| **Question & Solver Workspace** | Deep dive into problems, progressive hints, rubrics, and live solving stopwatch with typed/handwritten modes. | `/questions/[id]` |
| **Submissions Archive** | Archive of peer academic contributions with step-wise scorecards. | `/submissions` |
| **AI Evaluation Detail** | Comprehensive breakdown of scores, OCR transcription, strengths/weaknesses, and dispute reassessments. | `/submissions/[id]` |
| **Leaderboards** | Multi-tier rankings by Scope (India, State, Global, Friends) and Subject. | `/leaderboards` |
| **Timed Contests** | Synchronized mock exams, countdown clocks, and live arena scoreboards. | `/contests` |
| **AI Personal Mentor** | 24/7 adaptive tutor with source citations and diagnostic practice question generation. | `/ai-teacher` |
| **Academic Social Network** | Activity feed of peer achievements and 1v1 academic duels. | `/friends` |
| **Scholar Profiles** | Public profile URL (`/@username`), Elo ratings, and streak metrics. | `/[username]`, `/profile` |
| **Admin Dashboard** | Question authoring, KaTeX live preview, AI dispute resolution, and security stats. | `/admin` |

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Dark/Light design system
- **Math Rendering**: KaTeX with markdown support
- **State & Data**: Unified persistent database abstraction layer (`src/lib/db.ts`) with zero-external dependency initial startup and Supabase / PostgreSQL relational schema readiness.
