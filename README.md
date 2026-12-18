# Workspace — Five apps, one home (Part 2)

One unified React + Vite app holding **Projects**, **Clients**, **Finance**, **Hiring**, and **Sales**, all built from a small shared design system so every screen looks and behaves like the same product.

- **Live link:** `<add your Vercel / Netlify / GitHub Pages URL>`
- **Repo link:** `<add your GitHub repo URL>`

## What this app includes

### 1. Navigation & 2-app role view
- Persistent sidebar (`Workspace`, `Apps`, `System`) + sticky top bar breadcrumb (`Workspace / Clients / Sunrise Foods · Call brief`) so you always know where you are.
- **Role switcher** in the sidebar bottom (and quick toggle in the top bar):
  - **Arjun Kale · Producer (All 5 apps):** sees `Projects`, `Clients`, `Finance`, `Hiring`, and `Sales`, plus all items on **Home** and **Before the call**.
  - **Sana Dutt · Editor (2 apps):** sees **only** `Projects` and `Clients` in the sidebar, on **Home**, and on **Before the call** (`Finance`, `Hiring`, and `Sales` are hidden automatically, with a short info alert explaining the scope).

### 2. Design System page (`Design System` in nav)
Built as its own screen using CSS custom properties in `src/styles.css` and 8 reusable components in `src/components/ui/`:
- **Colors:** light and dark theme tokens (adapt live when you toggle theme)
- **Type scale:** Plus Jakarta Sans (`32px` H1 → `13.5px` small) + JetBrains Mono for IDs (`12px`)
- **Spacing scale:** 4px base unit (`--space-1` to `--space-12`)
- **8 core components:** `Button`, `Input`, `Card`, `StatusTag` (including `Waiting on us` / `Waiting on client`), `Table` / `TableRow`, `Tabs`, `EmptyState`, and `Alert`

### 3. Home screen
Built using only the 8 core components:
- Next-call spotlight (`Sunrise Foods — in 10 min`) with the last message preview and a direct link to the call brief.
- Clear side-by-side **`Waiting on us`** vs **`Waiting on client`** summary cards that double as quick filters.
- App tiles (`5` for Producer, `2` for Editor) with attention and overdue counts.
- Unified attention queue across visible apps with tabs and live search.

### 4. Before the client call (`Before the call` in nav)
Designed so you can open it 10 minutes before a call and get caught up immediately:
- **Last thing the client said** sits right at the top — visible **without scrolling** on laptop and phone.
- **Waiting on us** vs **Waiting on the client** sit side-by-side right underneath.
- Overdue invoice alert (hidden for Editors who don't have Finance access).
- Tabbed view pulling **Overview** (with a quick talking-points checklist), **Projects**, **Finance**, **Sales**, and **Hiring** for that client, plus a **Copy call agenda** button.
- Client switcher pills let you jump between `Sunrise Foods`, `Bloom Skincare`, `Kestrel Motors`, and `Northwind Telecom`.

### 5. All five app screens
Working, filterable views built strictly with the shared components (`Projects`, `Clients`, `Finance`, `Hiring`, `Sales`). Clicking any row or client opens that client's call brief.

## Sample data

All data is fictional and lives in `src/data/studioData.js` (4 clients, 10 project items, 6 invoices, 4 hiring items, 4 sales deals). The `buildAttentionQueue()` helper pulls active items from each app into **Home** so every screen stays in sync.

## How to run it

Requires Node.js 18+:

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

`vite.config.js` uses `base: "./"` so the built `dist/` folder deploys cleanly on Vercel, Netlify, or GitHub Pages.

## Project structure

- `src/styles.css` — design tokens (light/dark), 8 core component styles, and responsive layout
- `src/components/ui/` — `Button`, `Input`, `Card`, `StatusTag`, `Table`, `Tabs`, `EmptyState`, `Alert`
- `src/components/` — `Sidebar` and `TopBar`
- `src/data/studioData.js` — fictional cross-app data and `buildAttentionQueue()` helper
- `src/pages/` — `HomePage`, `CallPrepPage`, `DesignSystemPage`, `ProjectsPage`, `ClientsPage`, `FinancePage`, `HiringPage`, `SalesPage`

## Note on AI tools

I used an AI coding assistant to help build this React + Vite app, design the shared CSS token system and 8 core components, generate the fictional cross-app sample data, verify the build and responsive screenshots across light and dark themes, and draft this README.
