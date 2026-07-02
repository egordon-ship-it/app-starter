# Dynamic Media App Starter

The Sales Research Engine's look and feel — the Dynamic Media logo, app
shell (fixed sidebar + top bar), navigation patterns, light/dark design
tokens, and shared UI primitives — extracted into a clean, runnable
Next.js starting point with **zero business logic**: no database, no
auth, no API routes. Just the format.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. The home page explains the layout; the
**Style Guide** page (`/styleguide`) is a live gallery of every
primitive in both light and dark mode.

## Two ways to use this repo

### 1. Starting a new project

Click **"Use this template"** on GitHub (or clone), then:

1. Rename the app in `package.json` and the `metadata` in `app/layout.tsx`.
2. Edit the `SECTIONS` array in `components/Sidebar.tsx` to your navigation.
3. Update `APP_NAME` in `components/Sidebar.tsx` (the sidebar footer).
4. Add your pages under `app/(shell)/` — they automatically get the
   sidebar + top bar. Pages that should NOT have chrome (a sign-in page,
   a print view) live outside the `(shell)` route group.
5. Delete the `/styleguide` page whenever you no longer need the reference
   (or keep it — it's handy).

### 2. Applying the format to an existing Next.js project

Point your coding agent (Cursor, etc.) at this repo and say something
like: *"Apply the design system from this repo to my app."* The rule in
`.cursor/rules/design-system.mdc` documents every convention. The
mechanical steps are:

1. **Tokens:** copy the CSS variables and `@layer` blocks from
   `app/globals.css`, and merge the `theme.extend` block from
   `tailwind.config.ts` (plus `darkMode: "class"` and the typography
   plugin).
2. **Shell:** copy `components/Sidebar.tsx`, `components/TopBar.tsx`,
   and the layout pattern from `app/(shell)/layout.tsx`.
3. **Primitives:** copy `components/ui/` (Card, Badge, SectionHeader,
   GroupLabel, DataTable, EmptySectionCard) and
   `components/ConfirmDialog.tsx` + `components/Providers.tsx`.
4. **Brand assets:** copy `public/DM-logo-*.svg` and the favicons
   (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`).
5. **Font:** load Inter via `next/font` as in `app/layout.tsx`
   (exposed as the `--font-inter` variable).
6. **Lint guard:** merge `.eslintrc.json` so native browser dialogs
   stay banned.
7. Install the peer deps: `lucide-react next-themes react-hot-toast`
   and dev deps `tailwindcss autoprefixer postcss @tailwindcss/typography`.

## What's in the box

```
app/
  layout.tsx            Root layout — Inter font, Providers, favicons
  globals.css           Design tokens (light + dark) and base styles
  (shell)/
    layout.tsx          App shell: fixed sidebar + top bar + main
    page.tsx            Home / orientation page
    styleguide/         Live component gallery
components/
  Providers.tsx         ThemeProvider + ConfirmProvider + Toaster
  Sidebar.tsx           Grouped nav with DM logo (edit SECTIONS here)
  TopBar.tsx            Theme toggle + avatar menu (auth-agnostic)
  ConfirmDialog.tsx     Branded confirm dialog (useConfirm hook)
  ui/
    Card.tsx            The one surface container (tones + accent bar)
    Badge.tsx           Pills/chips with semantic tones
    SectionHeader.tsx   Uppercase tracked header with icon + action
    GroupLabel.tsx      Labeled hairline divider for zones of cards
    DataTable.tsx       Dense table shell + row/cell class constants
    EmptySectionCard.tsx  The one empty-state pattern
public/
  DM-logo-white-blue.svg   Logo for dark mode
  DM_logo-black-blue.svg   Logo for light mode
.cursor/rules/
  design-system.mdc     Conventions, enforced for agents working here
```

## Design system in one minute

- **Brand color:** `#00AEEF` (Dynamic Media cyan), exposed as the
  `accent` token. Never hard-code hex in components — use the semantic
  Tailwind classes (`bg-accent`, `bg-surface-secondary`,
  `text-text-muted`, …), which read CSS variables so light/dark work
  automatically.
- **Dark mode:** class-based (`darkMode: "class"` + `next-themes`),
  dark by default, toggled from the top bar.
- **Font:** Inter, weights 300–700.
- **Icons:** [lucide-react](https://lucide.dev), `strokeWidth={1.8}`,
  sized 13–18px depending on context.
- **Dialogs:** native `window.confirm` / `alert` / `prompt` are banned
  (ESLint-enforced). Use `useConfirm()` from
  `components/ConfirmDialog.tsx` and `react-hot-toast`.
- **No `<Button>` component by design** — canonical button/input class
  recipes live in `app/(shell)/styleguide/InteractiveDemos.tsx`.
