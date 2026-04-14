# DAP Assistant — Digital Asset Protection

AI-powered platform for detecting, tracking, and flagging unauthorized use of sports media content across the internet.

## 🚀 Features

- **Home Scanner** — Paste a URL or upload media to scan for unauthorized content
- **Dashboard Overview** — Real-time stats, violation trends, platform breakdown charts
- **Content Library** — Grid/list view of all protected assets with fingerprint status
- **Takedown Manager** — Track DMCA and platform takedown requests
- **Propagation Map** — Interactive SVG globe showing global violation distribution
- **AI Assistant** — Chat interface powered by Gemini for queries, takedown drafts, and strategy
- **Settings** — Detection thresholds, scan frequency, API configuration

## 🛠️ Tech Stack

- **HTML5** / **CSS3** / **Vanilla JavaScript** — No frameworks, no build tools
- **Chart.js** (CDN) — Interactive charts and graphs
- **Lucide Icons** (CDN) — Beautiful icon set
- **Google Fonts** — Inter, Space Grotesk, JetBrains Mono

## 📂 Project Structure

```
├── index.html          ← Landing page (Home scanner)
├── overview.html       ← Dashboard with charts
├── library.html        ← Content Library
├── takedowns.html      ← Takedown Manager
├── propagation.html    ← Propagation Map
├── assistant.html      ← AI Assistant Chat
├── settings.html       ← Settings
├── css/
│   └── styles.css      ← Full design system
├── js/
│   ├── mockData.js     ← Mock data generator
│   ├── sidebar.js      ← Shared sidebar & header
│   ├── home.js         ← Home page logic
│   ├── overview.js     ← Dashboard charts
│   ├── library.js      ← Content Library logic
│   ├── takedowns.js    ← Takedown Manager logic
│   ├── propagation.js  ← Propagation Map logic
│   ├── assistant.js    ← AI Assistant chat
│   └── settings.js     ← Settings page
└── logo.png            ← App logo
```

## 🏃 How to Run

Simply open `index.html` in any modern browser. No server required.

```bash
# Or serve locally
npx serve .
```

## 🎨 Design

- Dark theme with pure black/grey palette
- Glassmorphism cards with subtle gradients
- Smooth animations and micro-interactions
- Responsive layout with mobile support

## 📋 Built For

**Google Developer Groups (GDG) Solutions Challenge 2026**

---

*Powered by Google Gemini AI*
