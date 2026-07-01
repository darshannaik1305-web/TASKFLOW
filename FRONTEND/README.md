# TaskFlow Frontend Application

This folder contains the React 19 + Vite client application for TaskFlow, built using a custom vanilla CSS design system and conforming to full keyboard and reduced-motion accessibility standards.

---

## Directory Mapping

```
src/
├── assets/          # SVG Icons, logo, default brand images
├── components/
│   ├── common/      # Global layout views (Toast notification containers)
│   ├── ui/          # Core reusable atomic buttons, text inputs, loaders, confirm modals, and shimmers
│   └── ...          # Feature widgets (DashboardStats, TaskCard, TaskForm, SearchBar, FilterBar, Navbar)
├── context/         # AuthContext encapsulating user data and JWT token persistence (via localStorage)
├── hooks/           # useDebounce and utility hooks
├── layouts/         # Frame structures (MainLayout for dashboards, AuthLayout for logins)
├── pages/           # View layouts (Login, Register, Dashboard, Admin Console, NotFound)
├── services/        # HTTP Client wrappers (axiosClient, authService, taskService, adminService)
├── styles/          # Styling system (variables.css global variables, global.css resets and utility classes, App.css app layouts)
└── utils/           # Static routes mapping, DATE formattings, and string parameters
```

---

## Technical Features

### 1. Zero Hardcoded Colors Design System
All color visual tokens, shadow properties, border radii, and transition durations are defined inside [variables.css](file:///e:/TASKFLOW/FRONTEND/src/styles/variables.css) using CSS Custom Properties. Component styling is strictly class-based or variable-based, enabling seamless future Light/Dark theme switching without code edits.

### 2. Accessibility Compliance
* **Keyboard Navigation**: Traps focus inside open modals. Tab targets select elements and buttons. Form input handles **Enter** submissions, and pressing **Escape** triggers modal close.
* **Prefers Reduced Motion**: Listens to system settings (`prefers-reduced-motion: reduce`) to disable CSS keyframe shimmers, page animations, toast translations, and JS-driven statistical increment timers.
* **Prevent Layout Shifts**: Skeleton cards match task card and user table row bounds exactly to completely eliminate Cumulative Layout Shift (CLS).

### 3. State Pattern Integrity
Every asynchronous page strictly follows a rendering sequence to avoid blank displays:
`Loading (Skeleton shimmers) ➜ Success content OR EmptyState (friendly vector boards) ➜ Error state (Retry recovery trigger)`.

---

## Scripts & Development

Inside the `/FRONTEND` directory, you can run:

### Run Development Server
```bash
npm run dev
```
Starts the client server at `http://localhost:5173/` with Hot Module Replacement (HMR).

### Build for Production
```bash
npm run build
```
Compiles and bundles the application into minified files inside `/dist`.

### Preview Production Build
```bash
npm run preview
```
Runs a local web server to inspect the built assets inside `/dist`.
