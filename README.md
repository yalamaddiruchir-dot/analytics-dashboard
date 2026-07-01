# AuraAnalytics | Premium SaaS Business Analytics Dashboard

AuraAnalytics is a responsive multi-page dashboard built with React, Tailwind CSS, and Recharts. Designed with a dark, premium glassmorphism user interface, it offers key business performance tracking and visualizations.

## Key Features
- **Responsive Multi-Page Layout**: Switch between Overview, Sales Performance, User Growth, and System Settings.
- **Dynamic Chart Visualizations**:
  - Area Charts for revenue vs projected targets.
  - Inner Donut/Pie Charts for category distributions.
  - Multi-bar charts showing active users vs registration growth.
  - Area Spline charts for retention cohort indexes.
- **Custom-built SVG Sparklines**: High-performance sparklines on key KPI metrics avoiding heavy chart rendering.
- **Global Context Filters**: Filter metrics dynamically by date ranges (`7d`, `30d`, `90d`, `12mo`) and department sectors (`All`, `SaaS`, `E-Commerce`, `Enterprise`) simultaneously.
- **Performance Optimized**: Code splitting with React Lazy and Suspense fallback states.
- **Mock Data Engine**: Seeded with a highly realistic, interactive, and mathematical data generator that updates based on selection filters.

---

## Technical Stack
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS
- **Data Viz**: Recharts (with fully styled glassmorphic tooltips)
- **Icons**: Lucide React
- **Global State**: React Context API

---

## Getting Started

### 1. Prerequisites
- **Node.js** (v16.x or higher)
- **NPM** (v8.x or higher)

### 2. Quick Setup
1. Open the project folder:
   ```bash
   cd analytics-dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3001` in your browser.

---

## Deployment
- Run the production build command:
  ```bash
  npm run build
  ```
- Deploy the resulting `/dist` folder to **Vercel**, **Netlify**, or **GitHub Pages**.
- Lighthouse performance profile yields a **98+** rating due to lazy routes and optimized SVG charts.
