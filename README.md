# Branch Watch 🏢

> A lightweight, offline-first field supervision log for tracking branch visits, statuses, and notes — built with React 19 and stored entirely in your browser.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black&style=flat-square)
![CSS](https://img.shields.io/badge/CSS-Vanilla-1572B6?logo=css3&logoColor=white&style=flat-square)
![Build](https://img.shields.io/badge/Build-Create%20React%20App-09D3AC?logo=createreactapp&logoColor=white&style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 📑 Table of Contents

1. [Overview](#-overview)
2. [Features](#-features)
3. [Project Structure](#️-project-structure)
4. [Component Architecture](#-component-architecture)
5. [Data Flow](#-data-flow)
6. [Design System](#-design-system)
7. [Responsive Behaviour](#-responsive-behaviour)
8. [Tech Stack](#️-tech-stack)
9. [Getting Started](#-getting-started)
10. [Usage Guide](#-usage-guide)
11. [localStorage Schema](#-localstorage-schema)
12. [Contributing](#-contributing)
13. [License](#-license)

---

## 📋 Overview

**Branch Watch** is a single-page React application designed for field supervisors and managers who need a quick, friction-free way to log and track branch visits. It replaces messy spreadsheets or paper logs with a clean, colour-coded interface that works **entirely offline** — no backend, no accounts, no friction.

All visit records are persisted in the browser's `localStorage`, meaning your data survives page refreshes, browser restarts, and system reboots — as long as you use the same browser profile.

### Why Branch Watch?

| Problem | Branch Watch Solution |
|---|---|
| Paper visit logs get lost | Data persists in the browser's `localStorage` |
| Spreadsheets are slow to update | Single-form entry, instant feedback |
| No quick status overview | Live stat tiles at the top of every session |
| Hard to filter by status | One-click filter pills (All / Visited / Pending / Issue) |
| Sharing requires cloud tools | Zero-dependency — share the repo, run locally |

---

## ✨ Features

| Feature | Description |
|---|---|
| **Live Stats Dashboard** | At-a-glance counters for Total, Visited, Pending, and Issue entries that update in real time as you log or filter |
| **Visit Logging Form** | Add entries with branch name, visit date, status (dropdown), and an optional free-text note |
| **Status Badges** | Colour-coded `Visited` (green), `Pending` (amber), and `Issue` (red) pill badges on every card |
| **Colour Rail** | A left-side colour rail on each visit card provides instant visual status recognition |
| **Filter Bar** | Instantly filter the visit list by status: All · Visited · Pending · Issue — stats update to reflect the current filter |
| **Delete Individual Entries** | Remove any single visit record with one click via the ✕ button |
| **Clear All** | Wipe the entire log with a confirmation guard dialog to prevent accidental loss |
| **Persistent Storage** | Data is saved to `localStorage` — survives refreshes and browser restarts with no server needed |
| **Responsive Layout** | Adapts to mobile screens (≤ 480 px); stat grid collapses to 2 columns, form fields stack vertically |
| **Zero Runtime Dependencies** | No external state library, no UI kit — pure React + Vanilla CSS |

---

## 🗂️ Project Structure

```
Branch-watch-app/
├── public/
│   ├── index.html          # HTML shell — sets page title, meta tags
│   ├── favicon.ico         # Browser tab icon
│   ├── manifest.json       # PWA web app manifest (name, icons, theme)
│   ├── logo192.png         # PWA icon (192×192)
│   ├── logo512.png         # PWA icon (512×512)
│   └── robots.txt          # Search engine crawl rules
└── src/
    ├── components/
    │   ├── FilterBar.jsx   # Status filter pill buttons (All / Visited / Pending / Issue)
    │   ├── Stats.jsx       # Summary stat tiles (Total, Visited, Pending, Issue)
    │   ├── VisitForm.jsx   # Add-visit form (branch name, date, status, note)
    │   ├── VisitItem.jsx   # Single visit card with colour rail, badge, and delete button
    │   └── VisitList.jsx   # Maps visit array → list of VisitItem cards
    ├── App.js              # Root component — global state, filtering logic, handlers
    ├── App.css             # All styles (design tokens, layout, components, responsive)
    ├── App.test.js         # Smoke test — verifies the app renders without crashing
    ├── index.js            # React entry point — mounts <App /> into #root
    ├── index.css           # Base resets
    ├── reportWebVitals.js  # Core Web Vitals performance logging helper
    └── setupTests.js       # Jest + Testing Library global setup
```

---

## 🧱 Component Architecture

```
App                         (global state owner)
├── Stats                   ← receives filteredVisits; shows total / visited / pending / issue counts
├── FilterBar               ← reads filterBy; calls setFilterBy on pill click (state lifted to App)
├── VisitForm               ← owns its own controlled-input state; calls onAddNewVisit on submit
├── [Clear All button]      ← inline, calls handleClearAll with confirm guard
└── VisitList               ← receives filteredVisits; renders a VisitItem per entry
    └── VisitItem           ← renders one card; calls onDeleteItem(id) on ✕ click
```

### State Ownership

| State | Location | Type |
|---|---|---|
| `log` | `App` | `Array<Visit>` — source of truth for all visit records |
| `filterBy` | `App` | `string` — one of `"All"`, `"Visited"`, `"Pending"`, `"Issue"` |
| `branch`, `date`, `status`, `note` | `VisitForm` | Local controlled inputs, reset on submit |

> **Design principle:** State is lifted to `App.js`. All child components except `VisitForm` are **fully stateless** — they receive props and call handlers.

---

## 🔄 Data Flow

```
VisitForm (local state)
  │  user fills form → submits { id, branch, date, status, note }
  │  calls onAddNewVisit(visit)
  ▼
App.js ──── useState: log[] ──── useEffect: localStorage.setItem("branchWatchLog", …)
  │                                   ▲
  │  computes filteredVisits           │ hydrated on first render via lazy initialiser
  │  (log filtered by filterBy)        │
  ▼                                   │
Stats / FilterBar / VisitList     localStorage.getItem("branchWatchLog")
      ↕
  VisitItem ── onDeleteItem(id) ──► App filters out item by id → log updates → effect re-syncs
```

### Key Lifecycle Steps

1. **Hydration** — `useState` lazy initialiser reads `branchWatchLog` from `localStorage` on the very first render; no extra `useEffect` needed for hydration.
2. **Write-through** — `useEffect([log])` serialises and writes the full log back to `localStorage` every time `log` changes.
3. **Filtering** — `App` derives `filteredVisits` synchronously from `log` + `filterBy` before rendering children; no separate state slice or memo needed at this scale.
4. **Deletion** — `handleDeleteItem(id)` uses functional `setLog` to filter the old array, ensuring the latest state is used even if multiple deletions happen quickly.
5. **Clear All** — `handleClearAll` calls `window.confirm` before calling `setLog([])`, which cascades to clear `localStorage` via the write-through effect.

---

## 🎨 Design System

The UI is built with **Vanilla CSS** using CSS custom properties (design tokens) defined in `:root`:

### Colour Tokens

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#eef1f5` | Page background |
| `--surface` | `#ffffff` | Cards & form background |
| `--ink` | `#1e2a38` | Primary text |
| `--ink-soft` | `#5b6b7c` | Secondary / muted text |
| `--accent` | `#2c5ba0` | Buttons, active filter pill |
| `--visited` | `#2f8f5b` | Visited status colour (green) |
| `--pending` | `#c08a1e` | Pending status colour (amber) |
| `--issue` | `#c44536` | Issue status colour (red) |
| `--line` | `#dce3ea` | Borders, dividers |

### Typography

Fonts are loaded via Google Fonts:

| Font | Weight(s) | Usage |
|---|---|---|
| **Space Grotesk** | 500, 700 | Headings, section titles, form titles |
| **IBM Plex Sans** | 400, 500 | Body text, labels, inputs |
| **IBM Plex Mono** | 500, 600 | Stat numbers, status badges, visit dates |

### Spacing & Layout

- Max content width: **720 px**, centred
- Card border-radius: **10–12 px**
- Consistent gap scale: `0.5rem` → `0.75rem` → `1rem` → `1.5rem` → `2rem`

---

## 📱 Responsive Behaviour

| Breakpoint | Stats grid | Visit form fields |
|---|---|---|
| `> 480 px` (desktop / tablet) | 4 columns | Branch, Date, Status in a single row |
| `≤ 480 px` (mobile) | 2 columns (2×2) | All fields stacked in a column |

The layout uses CSS Grid for the stats tiles and CSS Flexbox everywhere else, making it straightforward to extend.

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.x | Declarative UI framework |
| **React DOM** | 19.x | DOM rendering and reconciliation |
| **React Scripts (CRA)** | 5.0.1 | Zero-config build toolchain (webpack, Babel, ESLint) |
| **@testing-library/react** | 16.x | Component testing utilities |
| **@testing-library/jest-dom** | 6.x | Custom DOM matchers (`toBeInTheDocument`, etc.) |
| **@testing-library/user-event** | 13.x | Simulated user interactions in tests |
| **Web Vitals** | 2.x | Core Web Vitals performance metrics |
| **Google Fonts** | — | Typography: Space Grotesk, IBM Plex Sans/Mono |

**No additional runtime dependencies.** The application has zero third-party UI libraries, state managers, or icon sets.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **v16 or later** (v18 LTS recommended)
- **npm** (bundled with Node.js) — v8 or later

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

Opens [http://localhost:3000](http://localhost:3000) in your default browser. The page **hot-reloads** on every file save thanks to CRA's built-in webpack dev server.

### Building for Production

```bash
npm run build
```

Creates an optimised, minified, tree-shaken bundle in the `build/` folder. This output is ready to deploy to any static host:

| Platform | Deploy command / method |
|---|---|
| **Netlify** | Drag & drop the `build/` folder, or `netlify deploy --prod --dir=build` |
| **Vercel** | `vercel --prod` (auto-detects CRA) |
| **GitHub Pages** | Add `"homepage"` to `package.json`, then `npm run deploy` with `gh-pages` |
| **Any static server** | `npx serve -s build` |

### Running Tests

```bash
npm test
```

Launches Jest in interactive watch mode. The current test suite includes a smoke test that verifies the app renders without throwing. Extend tests by adding files matching `**/*.test.js` or `**/*.spec.js` in `src/`.

---

## 📖 Usage Guide

### Adding a Visit

1. Fill in the **Branch Name** field (e.g., "North Branch").
2. Select a **Date** using the date picker.
3. Choose a **Status** from the dropdown: `Visited`, `Pending`, or `Issue`.
4. Optionally type a **Note** (e.g., "Staffing full, all clear.").
5. Click **Add Visit** — the new card appears at the bottom of the list instantly.

### Filtering Visits

Click any pill in the **filter bar** to narrow the list:
- **All** — shows every logged visit
- **Visited** — shows only confirmed visits
- **Pending** — shows branches not yet visited
- **Issue** — shows branches with flagged problems

> The **Stats** tiles at the top always reflect the current filter, so counts update in real time as you switch filters.

### Removing a Visit

Click the **✕** button on any visit card to delete that individual record. The deletion is immediate and permanently updates `localStorage`.

### Clearing the Entire Log

Click the red **Clear all** button below the form. A browser confirmation dialog will appear — confirm to wipe all records, or dismiss to cancel.

> ⚠️ **This action cannot be undone.** There is no undo / restore functionality. Consider exporting your log before clearing if you need a backup.

---

## 💾 localStorage Schema

All data is stored under the key **`branchWatchLog`** as a JSON-serialised array:

```json
[
  {
    "id": 1720520400000,
    "branch": "North Branch",
    "date": "2025-06-12",
    "status": "Visited",
    "note": "All clear, staffing full."
  },
  {
    "id": 1720606800000,
    "branch": "East Branch",
    "date": "2025-06-13",
    "status": "Pending",
    "note": ""
  }
]
```

| Field | Type | Description |
|---|---|---|
| `id` | `number` | `Date.now()` timestamp used as a unique key |
| `branch` | `string` | Human-readable branch name |
| `date` | `string` | ISO date string from the `<input type="date">` |
| `status` | `string` | One of `"Visited"`, `"Pending"`, or `"Issue"` |
| `note` | `string` | Free-text note; empty string if omitted |

> **Tip:** You can inspect or manually edit the stored data in your browser's DevTools under **Application → Local Storage → localhost:3000**.

---

## 🤝 Contributing

Contributions, bug reports, and feature suggestions are welcome!

1. **Fork** the repository on GitHub
2. **Create** a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit** your changes with a descriptive message:
   ```bash
   git commit -m "feat: add export-to-CSV functionality"
   ```
4. **Push** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Open a Pull Request** on the main repository — describe what you changed and why

### Commit Message Convention

This project loosely follows [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Use for |
|---|---|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation changes |
| `style:` | CSS / formatting changes (no logic change) |
| `refactor:` | Code restructuring without behaviour change |
| `test:` | Adding or updating tests |
| `chore:` | Build scripts, config, dependencies |

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<p align="center">Built with ☕ and React · <a href="https://github.com/Olamilekan-oluwayomi/Branch-watch-app">GitHub Repository</a></p>
