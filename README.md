# Branch Watch 🏢

> A lightweight field supervision log for tracking branch visits, statuses, and notes — all stored locally in your browser.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black&style=flat-square)
![CSS](https://img.shields.io/badge/CSS-Vanilla-1572B6?logo=css3&logoColor=white&style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 📋 Overview

**Branch Watch** is a single-page React application designed for field supervisors and managers who need a quick, friction-free way to log and track branch visits. It replaces messy spreadsheets or paper logs with a clean, colour-coded interface that works entirely offline — no backend, no accounts, no friction.

All visit records are persisted in the browser's `localStorage`, so your data survives page refreshes and browser restarts.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Live Stats Dashboard** | At-a-glance counters for Total, Visited, Pending, and Issue entries |
| **Visit Logging Form** | Add entries with branch name, date, status, and an optional note |
| **Status Badges** | Colour-coded `Visited` (green), `Pending` (amber), and `Issue` (red) labels |
| **Filter Bar** | Instantly filter the visit list by status: All · Visited · Pending · Issue |
| **Delete Individual Entries** | Remove any single visit record with one click |
| **Clear All** | Wipe the entire log with a confirmation guard |
| **Persistent Storage** | Data is saved to `localStorage` — survives refreshes and restarts |
| **Responsive Layout** | Adapts to mobile screens (≤ 480 px); stat grid collapses to 2 columns |

---

## 🗂️ Project Structure

```
supervision/
├── public/
│   ├── index.html          # HTML shell
│   ├── manifest.json       # PWA manifest
│   └── ...
└── src/
    ├── components/
    │   ├── FilterBar.jsx   # Status filter pill buttons (All / Visited / Pending / Issue)
    │   ├── Stats.jsx       # Summary stat tiles (Total, Visited, Pending, Issue)
    │   ├── VisitForm.jsx   # Add-visit form (branch, date, status, note)
    │   ├── VisitItem.jsx   # Single visit card with status rail and badge
    │   └── VisitList.jsx   # Renders the list of VisitItem cards
    ├── App.js              # Root component — state, filtering, and handlers
    ├── App.css             # All styles (design tokens, layout, components)
    └── index.js            # React entry point
```

---

## 🧱 Component Architecture

```
App
├── Stats          ← receives filtered visits for live counts
├── FilterBar      ← controls active filter; lifts state up to App
├── VisitForm      ← controlled form; emits new visit object to App
├── [Clear All]    ← inline button, calls handleClearAll
└── VisitList
    └── VisitItem  ← renders one visit card; emits delete event to App
```

State is lifted to `App.js`. Child components are **stateless** (except `VisitForm`, which owns its own input state locally before submission).

---

## 🎨 Design System

The UI is built with **Vanilla CSS** using CSS custom properties defined in `:root`:

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#eef1f5` | Page background |
| `--surface` | `#ffffff` | Cards & form background |
| `--ink` | `#1e2a38` | Primary text |
| `--ink-soft` | `#5b6b7c` | Secondary / muted text |
| `--accent` | `#2c5ba0` | Buttons, active filter pill |
| `--visited` | `#2f8f5b` | Visited status colour (green) |
| `--pending` | `#c08a1e` | Pending status colour (amber) |
| `--issue` | `#c44536` | Issue status colour (red) |

**Typography** is powered by Google Fonts:
- **Space Grotesk** — headings and section titles
- **IBM Plex Sans** — body text and inputs
- **IBM Plex Mono** — stat numbers, badges, and dates

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or later
- npm (bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Olamilekan-oluwayomi/Branch-watch-app.git

# 2. Navigate into the project folder
cd Branch-watch-app

# 3. Install dependencies
npm install
```

### Running Locally

```bash
npm start
```

Opens [http://localhost:3000](http://localhost:3000) in your default browser. The page hot-reloads on every file save.

### Building for Production

```bash
npm run build
```

Creates an optimised, minified bundle in the `build/` folder, ready to deploy to any static host (Netlify, Vercel, GitHub Pages, etc.).

### Running Tests

```bash
npm test
```

Launches the test runner in interactive watch mode using React Testing Library and Jest.

---

## 🔄 Data Flow

```
VisitForm
  │  submits new visit object { id, branch, date, status, note }
  ▼
App.js  ──── useState: log[]  ──── useEffect: localStorage.setItem
  │                                ▲
  │  passes filtered visits        │ hydrates on mount
  ▼                                │
Stats / FilterBar / VisitList     localStorage.getItem("branchWatchLog")
```

1. On mount, `App` reads `branchWatchLog` from `localStorage` to hydrate state.
2. Every time `log` changes, `useEffect` serialises and writes it back.
3. `FilterBar` sets a `filterBy` string in `App`; `App` computes `filterBranch` before passing it to `Stats` and `VisitList`.

---

## 📱 Responsive Behaviour

| Breakpoint | Stats grid | Form fields |
|---|---|---|
| > 480 px | 4 columns | Single row |
| ≤ 480 px | 2 columns | Stacked column |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.x | UI framework |
| React DOM | 19.x | DOM rendering |
| React Scripts | 5.0.1 | CRA build toolchain |
| React Testing Library | 16.x | Component testing |
| Jest DOM | 6.x | DOM matchers for tests |
| Web Vitals | 2.x | Performance metrics |
| Google Fonts | — | Typography (Space Grotesk, IBM Plex) |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<p align="center">Built with ☕ and React</p>
