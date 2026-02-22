# ⏱️ Simple Timer

A clean, minimal stopwatch built with **React 19**, **Vite**, and **Tailwind CSS**. The timer persists your elapsed time across page refreshes using `localStorage`, so you never lose your count.

---

## ✨ Features

- **Start / Pause** — Toggle the timer on and off at any point
- **Reset** — Clear the timer back to zero
- **Persistent state** — Elapsed time is saved to `localStorage` and restored on reload
- **Auto-focus** — The Start button is focused automatically on page load so you can begin without touching the mouse

---

## 🗂️ Project Structure

```
simple_timer/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── Timer.jsx          # Core logic: state, localStorage, interval management
│   │   ├── TimerDisplay.jsx   # Renders the current elapsed time (seconds)
│   │   └── TimerControls.jsx  # Start/Pause and Reset buttons
│   ├── App.jsx                # Root component — renders <Timer />
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles (Tailwind base)
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

### Component overview

| Component | Responsibility |
|---|---|
| `App.jsx` | App shell — simply renders `<Timer />` |
| `Timer.jsx` | Owns all timer state (`time`, `isRunning`), the `setInterval` ref, and `localStorage` sync |
| `TimerDisplay.jsx` | Pure presentational component — receives `time` (seconds) as a prop and displays it |
| `TimerControls.jsx` | Renders the Start/Pause and Reset buttons; auto-focuses Start on mount |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or newer
- **npm** v9 or newer

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd simple_timer

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build the app for production (output: `dist/`) |
| `npm run preview` | Locally preview the production build |
| `npm run lint` | Run ESLint across the project |

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI library |
| Vite | 7 | Build tool & dev server |
| Tailwind CSS | 4 | Utility-first styling |
| ESLint | 9 | Code linting |

---

## 💡 How It Works

1. **Interval management** — `Timer.jsx` stores the interval ID in a `useRef` so it persists between renders without causing re-renders itself.
2. **State** — `time` (seconds elapsed) and `isRunning` (boolean) are managed with `useState`.
3. **Persistence** — A `useEffect` writes `time` to `localStorage` on every change. The initial state reads from `localStorage` so the count survives a refresh.
4. **Reset** — Clears the interval, sets `time` back to `0`, and removes the `localStorage` entry.

---

## 🔧 Possible Improvements

- Display time in `HH:MM:SS` format instead of raw seconds
- Add lap recording
- Allow the user to set a countdown target
- Add sound or visual alert when a countdown reaches zero
- Add dark mode support

---

## 📄 License

This project is open source. Feel free to use and modify it.
