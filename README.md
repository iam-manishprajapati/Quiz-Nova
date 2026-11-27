# QuizNova — Personalized Learning & Quiz Platform

**QuizNova** is a static, zero-dependency personalized learning web application built with HTML5, CSS3, and Vanilla JavaScript. It combines 10 subject categories (200 topic-tagged questions), Smart Weakness Analysis, Learn from Mistakes review, Exam & Practice modes, Daily Challenges, Gamification (XP, streaks, badges), a Student Analytics Dashboard, 6 customizable themes, and full accessibility controls.

## Key Features

- **Smart Weakness Analyzer:** Groups each quiz attempt by category and sub-topic (`<70%` vs `70%+`), surfaces tailored study tips, and launches a targeted revision quiz for weak topics.
- **Learn from Mistakes:** Filters answer review to missed questions with full explanations and one-click **"Practice This Topic Again"** revision sessions.
- **Student Analytics Dashboard (`analytics.html`):** Tracks total quizzes attempted, average & best score, XP/level, learning streak, category-wise accuracy, strongest/weakest topics, recent history, and unlocked achievement badges from real `localStorage` data.
- **Exam Mode & Practice Mode:** Exam Mode enforces a persistent countdown clock (`3m`/`5m`/`8m`) and hides explanations until submission; Practice Mode runs untimed with instant feedback and explanations after each answer.
- **Daily Challenge:** Deterministic 5-question cross-subject daily sprint on the homepage with `+30 XP` bonus protection against repeated completions on the same day.
- **Gamification:** Transparent XP (`+10` per correct answer, `+20` completion bonus, `+30` daily bonus), level progression, calendar-day streaks, and 8 real milestone badges.
- **Theme & Accessibility Controls:** 6 themes (**Light**, **Dark**, **Purple**, **Blue**, **Green**, **Sunset**), 4 font scales (`90%`–`125%`), High-Contrast mode, Reduced-Motion support, skip links, and keyboard shortcuts (`1–4`, `ArrowLeft`/`ArrowRight`, `Escape`).

## Project Structure

```text
quiznova/
├── index.html          # Home page, Daily Challenge, Progress Pulse, Categories & Config modal
├── analytics.html      # Student Analytics Dashboard
├── instructions.html   # Learning modes, rules & keyboard shortcuts
├── quiz.html           # Exam Mode & Practice Mode quiz workspace
├── result.html         # Score summary, Smart Weakness Analyzer & Learn from Mistakes
├── about.html          # Project description, tech stack & editable team cards
├── css/
│   └── style.css       # 6 themes, accessibility modes & responsive glassmorphism UI
├── js/
│   ├── themes.js       # Theme & accessibility preferences manager + mobile nav
│   ├── questions.js    # 200 topic-tagged questions, Daily & Revision selectors
│   ├── progress.js     # XP, streaks, badges, Daily Challenge & Weakness Analyzer
│   ├── categories.js   # Category grid, Daily Challenge hub & Quiz Config modal
│   ├── quiz.js         # Exam/Practice quiz controller & keyboard shortcuts
│   ├── result.js       # Result evaluation, Weakness Analyzer UI & Mistake Review
│   └── analytics.js    # Student Analytics Dashboard controller
└── README.md
```

## How to Run Locally

```bash
cd quiznova
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

# Quiz-Nova
QuizNova is a personalized learning and quiz platform built with HTML, CSS, and Vanilla JavaScript. It features category-based randomized quizzes, customizable themes, timed Exam Mode, Practice Mode with instant feedback, Smart Weakness Analysis, Learn from Mistakes, Daily Challenges, gamification, and a student analytics dashboard.

