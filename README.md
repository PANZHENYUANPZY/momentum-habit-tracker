<div align="center">

# 🔥 Momentum

**Build better habits, one day at a time — streaks, a consistency heatmap, and insights, all local-first.**

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen?style=for-the-badge)](https://zhenyuanpan822.github.io/momentum-habit-tracker/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[**🚀 Live Demo**](https://zhenyuanpan822.github.io/momentum-habit-tracker/) · [Features](#-features) · [How it works](#-how-it-works)

</div>

---

## 🧭 The problem

Most habit apps lock your data behind an account, nag you, or hide the one thing that actually keeps you going: **visible momentum**. Streaks fade, progress is invisible, and motivation dies.

## 💡 What Momentum does

A fast, private, **local-first** habit tracker. Check off today's habits, watch per-habit **streaks** grow, and see months of consistency at a glance in a GitHub-style **heatmap**. No sign-up, no server — your data lives in your browser.

![Momentum screenshot](docs/assets/screenshot.png)

## ✨ Features

| | Feature | What it does |
|---|---|---|
| ✅ | **Daily check-in** | One tap to mark habits done; add habits with emoji + color |
| 🔥 | **Streaks** | Per-habit current streak + an overall active-day streak |
| 🟩 | **Consistency heatmap** | 17-week grid coloured by daily completion — your momentum, visualised |
| 📊 | **Insights** | 30-day completion rate & total check-ins, updated live |
| 🔒 | **Local-first** | All data in `localStorage` — private, instant, offline |

## 🏗️ How it works

A small habit engine (`src/lib.js`) handles dates, the localStorage store, streak computation, and daily completion ratios; the UI reacts to it.

```mermaid
flowchart LR
    A[Check off habit] --> B[localStorage store]
    B --> C[Streak engine]
    B --> D[Daily completion ratio]
    C --> E[Today + per-habit streaks]
    D --> F[Consistency heatmap]
    B --> G[30-day insights]
```

## 🛠️ Tech stack

React 19 · Vite 8 · Tailwind CSS 3 · localStorage · deployed static on GitHub Pages.

## 🚀 Quick start

```bash
git clone https://github.com/ZhenyuanPAN822/momentum-habit-tracker.git
cd momentum-habit-tracker
npm install && npm run dev
```

> The live demo preloads sample habits + history so the heatmap is alive — clear your browser storage to start fresh.

## 📄 License

MIT — see [LICENSE](LICENSE).
