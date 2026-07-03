# Taskflow — Production-Quality Todo App

A beautiful, production-ready Todo application built with **Next.js 15 App Router**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **shadcn/ui** design principles.

![Taskflow Screenshot](./public/screenshot.png)

## ✨ Features

- **Add, Edit, Delete, Complete** tasks with smooth animations
- **Search** tasks in real-time
- **Filter** by All / Active / Completed
- **Priority levels** — Low, Medium, High with colour-coded badges
- **Task counter** — total, active, completed stats
- **Clear completed** tasks in one click
- **Delete confirmation** dialog to prevent accidental deletions
- **Toast notifications** for every action
- **Empty state illustrations** with contextual messages
- **Loading skeleton** on first render
- **Dark / Light mode** toggle with persistent preference
- **localStorage persistence** — tasks survive page reloads
- **Fully accessible** — ARIA roles, keyboard navigation, focus rings
- **Responsive** — works on all screen sizes
- **Glassmorphism** design with animated gradient backgrounds

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (or pnpm / yarn)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/taskflow.git
cd taskflow

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
taskflow/
├── app/
│   ├── layout.tsx          # Root layout — ThemeProvider, Toaster, metadata
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles, Tailwind v4 @utility, CSS vars
├── components/
│   ├── providers/
│   │   └── ThemeProvider.tsx     # next-themes wrapper
│   └── todo/
│       ├── TodoApp.tsx           # Main container — wires all components
│       ├── TodoHeader.tsx        # Logo + dark/light toggle
│       ├── TodoInput.tsx         # Add task input with priority picker
│       ├── TodoFilters.tsx       # Search + filter tabs (All/Active/Done)
│       ├── TodoList.tsx          # Animated list with AnimatePresence
│       ├── TodoItem.tsx          # Individual todo card + inline edit
│       ├── TodoCounter.tsx       # Stats row + clear completed
│       ├── TodoSkeleton.tsx      # Shimmer loading skeleton
│       ├── EmptyState.tsx        # Empty state illustration
│       └── DeleteConfirmDialog.tsx # Confirmation modal
├── hooks/
│   ├── useLocalStorage.ts  # Generic SSR-safe localStorage hook
│   └── useTodos.ts         # Core CRUD, filter, search, stats
├── types/
│   └── todo.ts             # Todo, FilterType, Priority types
├── lib/
│   └── utils.ts            # cn(), generateId(), formatDate()
├── public/
└── package.json
```

---

## 🧩 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** | App Router, SSR, routing |
| **React 19** | UI library |
| **TypeScript 5** | Type safety |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Animations (`AnimatePresence`, `layout`, springs) |
| **Lucide React** | Icon library |
| **next-themes** | Dark / light mode |
| **Sonner** | Toast notifications |
| **clsx + tailwind-merge** | Class merging (`cn()` utility) |

---

## 🎨 Design Highlights

- **Glassmorphism** — `backdrop-blur`, semi-transparent backgrounds with CSS custom properties
- **CSS Variables** — separate `--glass-bg`, `--glass-border`, `--surface-*` tokens for light and dark modes
- **Framer Motion** — `layout` prop enables smooth list reordering; `AnimatePresence` handles mount/unmount
- **Spring physics** — filter pill, dialog open/close use spring transitions for a tactile feel
- **Gradient backgrounds** — full-page animated gradient adapts to theme

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Enter` | Submit new task / save edit |
| `Escape` | Cancel editing |

---

## 🔧 Customisation

### Change default theme

In `components/providers/ThemeProvider.tsx`:

```tsx
<NextThemesProvider defaultTheme="light" ...>
```

### Adjust animation durations

Each component uses Framer Motion's `transition` prop. For example in `TodoItem.tsx`:

```tsx
transition={{ duration: 0.25, ease: "easeOut" }}
```

### Add new priority levels

Edit `types/todo.ts` to extend the `Priority` type, then update `PRIORITY_CONFIG` in `TodoItem.tsx` and `PRIORITIES` in `TodoInput.tsx`.

---

## 📋 Scripts

```bash
npm run dev      # Start dev server (hot reload)
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

---

## 📄 Licence

MIT — feel free to use, modify, and distribute.
