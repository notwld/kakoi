# Kakoi standard: tokens, type, shell, mobile, motion, dark mode

This is the shipped Kakoi redesign of the reference app, written down as rules. Layout, type and motion values come from the code; the colours are the Cobalt Paper palette that replaced the reference app's teal and grey in 2.0.0. **The shell in §4.1 to §4.3, the spacing, the presets (§7.1) and the sign-in page (§4.7) are the 2.1.0 design**; their working code is the demo app, https://github.com/notwld/kakoi/tree/main/demo (paths starting with `demo/`). Other paths are relative to `frontend/` of the reference app. The portable token file is `../assets/kakoi-tokens.css`.

When this file and `kakoi-rules.md` disagree, **this file reflects the code**. See "Known gaps" at the end.

---

## 1. Tokens in one paragraph

- **Canvas and tiles.** The canvas is `--background #f3f1ec` (dark `#111216`). Tiles are `--card #ffffff` (dark `#1a1c21`).
- **Text.** Text is `--foreground #16181d` (dark `#f5f4f0`); secondary text is `--muted-foreground #5a5c63` (dark `#b9bac2`).
- **Inverted (ink).** `--inverted #16181d` with white text in light mode, flipping to `#f5f4f0` with `#16181d` in dark mode.
- **Brand.** Cobalt (`--primary #1f4fe0` with white text, dark `#86a5ff` with `#0a1433` text) is the action colour, and also `--ring` and `--chart-1`.
- **Shadows.** `shadow-tile` (tiles), `shadow-dropdown` (menus), `shadow-modal` (dialogs), `shadow-dock`, `shadow-pinned` (sticky columns). Each is a token; tiles and cards lose theirs in dark mode.
- **Spacing: one value.** `--space: 0.75rem` (12px, the same as `p-3`) is the padding inside a tile, the gap between tiles, the page edge and the margin between blocks. `--page-pad`, `--page-gap`, `--card-pad` and `--field-gap` all point to it. Use `p-tile`, `gap-tile`, `mt-tile`. Never mix in `p-4`, `p-5` or `gap-6` for layout; small gaps inside a control (icon to label) stay free. `--touch-min` is 2.75rem.
- **Shape tokens.** `rounded-tile` 28px, `rounded-tile-sm` 24px, `rounded-popup` 20px, `rounded-inner` about 18px, `rounded-frame` 32px. `border-edge` is the tile hairline and `bg-scrim` the layer behind dialogs and the drawer. Presets change these, so never write the raw value (`rounded-[1.75rem]`, `border-black/[0.04]`) in a component.
- **Tokens live in one file.** Every colour, radius, shadow, space and theme font is in the global stylesheet. Components hold token names only, SVG and canvas drawings included.

---

## 2. Typography

**Font.** Satoshi is the default and must load everywhere.
- `src/app/layout.tsx` links `https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap` with preconnects to `api.fontshare.com` and `cdn.fontshare.com`.
- `--font-ui: "Satoshi", …`. Tailwind's `font-sans` and `font-heading` both read `--font-ui`.
- The font picker list is in `src/lib/ui/fonts.ts`. It is specific to the reference app; other projects ship Satoshi alone.

**Weights** (`globals.css` around line 172):

| Class | Weight | Use |
|---|---|---|
| `font-normal` | 400 | all running text |
| `font-medium` | 500 | titles, labels, emphasis |
| `font-semibold` | **500** on purpose: Satoshi has no 600 | buttons, active nav, badges |
| `font-bold` | 700 | tiny chips only (rank dots, `text-[10px] font-bold`) |

Light weights (`font-thin`, `font-extralight`, `font-light`) are forced back to 400 in the product.

**Tracking.**
- Body: `--tracking-body -0.005em`.
- Headings: `--tracking-heading -0.03em`, used as `tracking-title`.
- Big numbers and the greeting go tighter: `-0.035em` to `-0.04em`.
- Small text is never tracked tighter: the legibility floor resets it to 0.

**Body size.** Body text is 16px below 768px and 15px from 768px, with line height 1.5 (`globals.css` base layer, `body:has(.product)`).

**Role scale.** These tokens live in `@theme`:

| Token | Size |
|---|---|
| `text-caption` | 12 |
| `text-label` | 13 |
| `text-ui` | 14 |
| `text-body` | 15 |
| `text-lead` | 16 |
| `text-subtitle` | 18 |
| `text-title` | 20 |
| `text-display` | 22 |

**Recipes in use:**

| Role | Classes | Source |
|---|---|---|
| Page title (lists, forms, module pages) | `m-0 truncate text-[1.6rem] leading-8 font-medium tracking-title text-foreground` (`pageTitle`) | `src/lib/ui/surface.ts` |
| Dashboard greeting | `text-[1.75rem] sm:text-[2rem] leading-tight font-semibold tracking-[-0.035em]` | `src/components/app/app-header.tsx` (`AppPageHeading`) |
| Card title | `text-[1.3rem] leading-tight font-medium tracking-[-0.03em]` in a `mb-3.5 min-h-9` row, with the action on the right | `src/components/dashboard/shipping-analytics.tsx` (`Panel`) |
| KPI label | `text-[13px] sm:text-[0.95rem] leading-snug font-medium` (2-line clamp on phones, truncate from sm) | `src/components/dashboard/metric-strip.tsx` |
| KPI value | `text-[1.15rem] min-[400px]:text-[1.3rem] sm:text-[1.85rem] leading-none font-medium tracking-[-0.04em] tabular-nums` | same |
| Table header | `text-[11px] font-semibold tracking-[0.05em] uppercase text-muted-foreground` (the floor renders it at 12/13px) | `src/components/data-table/data-table.tsx` |
| Sidebar section title | 15px, weight 500, sentence case, 36px row, 72% foreground (full when open) | `demo/src/components/branched-menu.css` |
| Sidebar row | 15px, 32px row (44px in the phone drawer), 72% foreground; current row `--primary`, weight 500 | same |
| Badge | `min-h-6 rounded-full px-2.5 py-0.5 text-caption font-semibold` | `src/components/ui/badge.tsx` |
| Search pill text (sidebar, phone top bar) | `text-[0.95rem]`, placeholder `text-muted-foreground/80` | `app-header.tsx` |
| Description / secondary | `text-sm text-muted-foreground` | `src/components/forms/form-page.tsx` |

**Numbers.** Every figure uses `tabular-nums` (or `.font-tabular`). Never set `font-family` in a component.

---

## 3. Colour usage

- **Cobalt / primary** (`bg-primary text-primary-foreground`) is the action colour. Use it for:
  - the primary button (`button.tsx` `default`: `bg-primary font-semibold … hover:bg-primary/85`)
  - the active sidebar pill (`bg-sidebar-primary`, which follows `--primary`)
  - the raised New-order dock button
  - selected chips, tabs and days
  - native checkbox, radio and range controls (`accent-color: var(--primary)`)
  - links (`variant="link"`: `text-primary`), focus rings (`--ring`) and `chart-1`
  - Keep it to about 10% of the screen: one primary action per area, and at most one cobalt feature tile per page.
- **Inverted / ink** (`bg-inverted text-inverted-foreground`) is for tooltips, value pills, the neutral delta chip, dark feature tiles and secondary dark buttons. Never use it for the main action or a selected state.
- **Neutral** covers everything else: cards, menus, inputs, secondary and outline buttons, icon chips (`bg-muted text-foreground`, round).
- **Status:**
  - Use the tokens only: `success`, `warning`, `danger`, `info`, each with a `*-foreground` for text on a tint. Example: `bg-success/10 text-success-foreground`.
  - Commit `6563d44d` replaced raw red, green and amber with these tokens.
  - KPI delta chips are solid: `bg-chart-10` when better, `bg-chart-4` when worse, `bg-inverted` when neutral, all with `text-white dark:text-black` (`metric-strip.tsx`).
- **Soft controls are white with a visible edge, everywhere.** `--control` is `var(--card)` and `--control-edge` is `var(--border-strong)`, on the canvas and inside tiles. Recipe: `border border-(--control-edge) bg-control hover:bg-control-hover`. A grey fill read as disabled and was rejected.
  - `--control` is worked out on `body`, so a subtree with its own `.dark` class (the sidebar) must set it again. The token file does this for `.kakoi-rail.dark`.
- **Charts.** Use `chart-1` to `chart-10` only. `chart-3` (`#b91c1c`) is deliberately deeper than `--danger`, so it stays distinct from the green `chart-5` for colour-blind users.

---

## 4. Application shell (dark frame, the default)

A dark frame holds the sidebar; the page is one rounded panel set into it. The sidebar has the logo, search and pages. The panel has its own header with the page name, light/dark, notifications and account. Working code: `demo/src/components/shell.tsx`, `header.tsx` and `branched-menu.tsx`.

### 4.1 Structure

```
<div class="app-frame fixed inset-0 flex h-dvh flex-col bg-card lg:flex-row">   ← dark frame from lg
  <header class="lg:hidden">                          ← phones and tablets only
  <aside class="dark kakoi-rail hidden lg:flex …">    ← logo · search · pages · Appearance
  <div class="kakoi-canvas flex-col …">               ← the page panel
    <header class="max-lg:hidden">                    ← page name · light/dark · bell · account
    <main class="app-main …"/>                        ← only this scrolls
  </div>
  <nav dock class="lg:hidden">
</div>
```

**Page panel:**

```
kakoi-canvas flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background
sm:mx-tile sm:mb-tile sm:rounded-tile sm:ring-1 sm:ring-border/50
lg:my-1 lg:mr-1 lg:ml-0 lg:rounded-frame
```

| Width | Panel |
|---|---|
| Phone | Edge to edge, square corners |
| sm (640) and up | 12px inset, 28px radius |
| lg (1024) and up | 4px inside the dark frame, flush to the sidebar, 32px radius |

**Main:** `app-main flex min-h-0 min-w-0 flex-1 flex-col gap-[var(--page-gap)] overflow-y-auto overscroll-y-contain p-tile max-lg:pb-[calc(6rem+env(safe-area-inset-bottom,0px))]`

**Tile** (every card and KPI): `min-w-0 rounded-tile border border-edge bg-card p-tile shadow-tile max-sm:rounded-tile-sm`. Define it once as a `Tile` component.

### 4.2 Header

**The same three controls at every width, in this order, on the right:** light/dark, notifications, account. The page name is on the left.

**Desktop (from lg),** inside the page panel, above the part that scrolls: `relative z-20 flex h-[calc(2.5rem+var(--space))] flex-none items-center justify-between gap-tile px-tile pt-tile`. It sits on the paper canvas with no tile, border or shadow.

- **Page name:** the page's only `h1`, `text-[1.6rem] leading-8 font-medium tracking-title truncate`. One optional line under it, `text-[13px] text-muted-foreground`. Pages never repeat their name in a tile below; a table on the page gets its own title ("All invoices", `h2`).
- **Light/dark:** one icon button, a moon in light mode and a sun in dark mode, labelled with what it does ("Switch to dark mode"). It sets Light or Dark; System and the presets stay in Appearance (§7.1).
- **Notifications:** a bell with a small red dot while something is unread. **No number on it**; the count goes in the accessible name ("Notifications, 2 unread"). It opens a popover, `w-[23rem]`:
  - top row: "Notifications" and "Mark all as read", which leaves once everything is read;
  - rows: a `--primary` dot when unread, a title (medium when unread), one muted line, the time on the right;
  - pressing a row marks it as read and opens the record it is about.
- **Account:** a round avatar, `size-10 max-lg:size-11`, with a photo or initials on `--primary`. Its menu starts with the name and email, then **Appearance** and **Log out**. List only pages that exist.
- The account is in one place only. Don't show it in the sidebar too.

**Phones and tablets (below lg):**

- `sticky top-0 z-40 h-[calc(4rem+env(safe-area-inset-top))] px-tile`: logo, page name (`text-base sm:text-[1.1rem]`), search, then the three controls.
- Phones have no menu button in the bar, because the dock has **Menu**. That leaves room for the page name at 360px. From sm the menu button comes first.
- From sm the search is a centred pill, `sm:max-w-[40rem] sm:flex-1`. On phones it is an icon that opens the pill over the bar (`absolute inset-x-3 top-2.5 z-30`).
- `/` and Cmd/Ctrl+K focus the search: the sidebar's on desktop, the top bar's below lg.
- Icon buttons are outlined circles: `size-10 max-lg:size-11 rounded-full border border-border/80 bg-card hover:border-border-strong hover:bg-muted/60`, icon 20px stroke 2, each with a tooltip (hidden while its own popover is open).

### 4.3 Sidebar (from lg)

- **Always dark, flat, no glow.** The `aside` carries its own `dark` class, so it uses the dark tokens in both modes. It has no card, border, shadow or gradient of its own and sits straight on `--frame`. Width `w-[16.25rem]`, collapsed `w-[76px]`, `transition-[width] duration-150`.
- **Top:** logo (36px) with product name and one line under it, and the collapse button on the right (`size-10 rounded-full`). Below it the search pill (`h-10`).
- **Bottom:** one row, a palette icon and "Appearance", that opens the dialog (§7.1), above a `border-sidebar-border` line.
- **Pages: a two-level menu with branch lines.**
  - Sections ("Workspace", "Design system") are 36px title rows that fold. Only the section and group around the current page start open; arriving on a page inside a closed one opens it. Rows do not close each other.
  - Rows are 32px with a 16px icon and 15px text, and no counts or badges. A row that holds pages gets a chevron and opens a second level. Two levels are the limit.
  - Thin lines (1.5px, `--border-strong`) run from the section title to each row, with an 8px curve. The line to the current page draws itself in `--primary` over 400ms. There is **no** long vertical line beside the whole menu.
  - Current row: `--primary` text on a 14% tint of it, 8px radius, `aria-current="page"`. Hover is a 5.5% tint.
  - Folding animates `grid-template-rows` 0fr → 1fr over 300ms. A closed group is `inert`. Reduced motion turns off the drawing and folding.
- **Collapsed rail:** icons only, `size-12 rounded-full`, icon 22px stroke 2, current page a solid `bg-sidebar-primary` circle, names in tooltips on the right. Second-level pages are listed flat.

---

### 4.4 Breadcrumbs: one trail, current page obvious

- **One trail per page.** The shell's breadcrumb row is the only one on tablet and desktop. A page must not print its own "project › list" crumb under it. If the page needs the location on phones (where the shell row is hidden), render it with `md:hidden` (or `md:invisible` when it also holds actions).
- **Complete:** Home icon › every ancestor › current page. Put intermediate levels (project, list, parent) into the trail itself instead of inventing a second one.
- **Look: one white pill track** (`rounded-full border-edge bg-card p-0.5 shadow-xs`, `text-sm font-medium`):
  - Home is a round icon button (`size-7 rounded-full`, icon 15px stroke 2, `hover:bg-accent hover:text-primary`), with a tooltip and `aria-label`;
  - ancestors are quiet pill links (`h-7 rounded-full px-2.5 text-foreground/65 hover:bg-muted`);
  - separators are 12px chevrons (stroke 2) at 30% foreground; chevrons read as direction better than slashes or arrows;
  - the **current page is a brand-tinted pill** (`bg-accent text-accent-foreground font-bold`, `aria-current="page"`, not a link).
  Plain grey text crumbs with a bold last word were rejected as dull and hard to scan.
- Truncate long items (`max-w-48 truncate`, current `max-w-72`); never wrap the trail onto two lines.

### 4.5 Detail pages: hierarchy, not a grey sheet

A record page (task, deal, employee, invoice) is the page users stare at longest. It must say *what it is*, *what state it is in* and *what to do next* at a glance.

- **Everything sits on white tiles, never directly on the paper canvas.** Typical stack, `gap-[var(--page-gap)]` between tiles:
  1. **Hero tile** (the tile recipe, `p-tile`): title (`text-[1.6rem] font-bold`), a row of **coloured** state pills (status, priority, due), the primary action(s) (timer, approve, send). This is the first thing the eye lands on.
  2. **Details tile** with a visible `Details` heading (`text-[1.05rem] font-bold`), label/value grid, rows `rounded-xl hover:bg-muted/60`.
  3. **Content tile(s)**: description, line items, notes, each with its own heading.
  4. **Tabs tile** for subtasks / files / history: pill tabs, active `bg-accent font-bold text-accent-foreground`.
  5. **Side panel** (activity, comments) as its **own rounded tile** on `lg`, beside the main column with the same gap. Do not glue it flush to the canvas edge with `rounded-none` and negative margins.
- **Colour carries meaning, not decoration** (60-30-10): neutrals ~60-80%, the brand on the primary action and the selected/active things, semantic hues on states. A status chip that is grey (`TO DO` in slate) is fine *only* when the other states are coloured; a page where every chip, label and button is grey is rejected.
- **Three text tiers only:** foreground bold for titles and values, `text-foreground/70` medium for labels, `text-muted-foreground` for timestamps and hints. Do not drop below that.
- **State pills** are `rounded-full h-7 px-3 text-xs font-bold`, tinted by tone; secondary meta chips are white `border border-border bg-card` pills, not `rounded-md bg-muted`.
- **Inner panels** inside a tile (timer, summary strip) are `rounded-2xl bg-muted/60` with a round accent icon chip (`size-10 rounded-full bg-accent text-accent-foreground`), never a second bordered card (no cards three deep).

### 4.6 Workspace pages fill the viewport

Calendars, boards (kanban), schedules, chat, maps and editors are *workspaces*: the content **is** the page. On desktop they stretch to the bottom of the canvas instead of ending halfway with grey below.

- The shell `<main>` is a flex column (`flex flex-1 flex-col lg:min-h-0 lg:overflow-y-auto`). The workspace tile takes `flex-1` with a sane minimum (`min-h-[34rem]`) so short screens scroll rather than squash.
- Inside, the repeating rows share the height: month grids use `grid flex-1 auto-rows-fr grid-cols-7` (six equal week rows); boards use `flex-1 min-h-0` columns that scroll inside themselves.
- Headers, toolbars and legends are `flex-none`.
- Below `lg` (where the page scrolls as a whole) and on phones the workspace keeps its natural height; phones get a list/agenda version instead of a squeezed grid.
- Reading pages (forms, settings, articles) do **not** stretch: they keep their natural height and a readable max width.
- **Apply it globally, not page by page.** Give the shell main a class (`app-main`) and let the page's last tile grow on desktop:

```css
@media (min-width: 1024px) {
  .app-main > :last-child:not([data-natural]):is([class*="shadow-tile"], [class*="rounded-tile"]) { flex-grow: 1; }
  .app-main > :last-child:not([data-natural]):is(div, section, form):not([class*="grid"]):not([class*="flex-row"])
    :has(> :last-child[class*="shadow-tile"]) { flex-grow: 1; display: flex; flex-direction: column; }
  /* …and that wrapper's last tile grows too */
}
```

  Detail pages with a side panel: the main column gets `lg:min-h-full` and its last tile `lg:flex-1`, so both columns end at the same line. `audit.js` reports `page-not-filling-viewport` when content stops more than 120px above the canvas bottom.

### 4.7 Auth pages (log in, sign up, reset, invite)

Working code: `demo/src/components/screens/sign-in.tsx` and `ascii-logo.tsx`.

- **Split layout.** `grid min-h-dvh gap-tile bg-card p-tile lg:grid-cols-[0.94fr_1.06fr]`. No paper canvas and no card floating on one.
- **Form side:** one bordered tile (`rounded-tile border border-border p-tile`, no shadow). Top row: logo and product name on the left, a **Back** pill on the right. The form sits in a `max-w-[24rem]` column, centred vertically.
- **Log in and Sign up are two tabs on one page**, a full-width pill track with a solid `bg-primary` chosen tab (`role="tablist"`, arrow keys switch). The email stays filled in when the tab changes; errors are cleared.
- Heading `text-[2.2rem] font-bold`; fields and the submit button are 48px. Sign up adds the name and a password hint ("At least 8 characters."). On submit, focus goes to the first wrong field. Use real `autocomplete` values (`email`, `current-password`, `new-password`, `name`).
- **Password field:** an eye button inside the field, 44px, `aria-label` "Show password" or "Hide password". Hide the browser's own (`input::-ms-reveal`).
- **Forgot password?** sits under the password on the right (log in only). **Terms and Conditions** and **Privacy Policy** are named in one line under the button. If a page does not exist yet, say so when it is clicked; never leave a dead link.
- **Autofill** keeps the field's own colours; the token file overrides the browser's blue or yellow fill.
- **Brand panel** (`lg` only): a black tile (`rounded-tile bg-art`) with the product logo drawn in small characters on a canvas, and nothing else: no headline, no feature list. Characters are about 4 x 7px so curves stay smooth, denser where the logo is solid. They shimmer slowly and scatter around the pointer. Colours come from `--art-mark` and `--art-foreground`. Draw at 30fps by copying pixels, not with thousands of `fillText` calls; stand still under reduced motion.
- **Social sign-in that isn't built yet** stays visible but disabled: `aria-disabled="true"`, `cursor-not-allowed bg-muted text-muted-foreground`, and a tooltip "Coming soon: Google sign-in will be integrated". Never a button that silently does nothing.
- Phones show the form tile only.
- Onboarding / setup wizards use the same canvas with the product mark row and a white step tile; step markers are round, done steps show a check **icon** (not a "✓" glyph).

## 5. Mobile and breakpoints

**Breakpoints used:**

| Width | What changes | Source |
|---|---|---|
| < 640 (`max-sm`, `usePhone`) | phone header (search behind an icon), stacked page headers, dialogs become bottom sheets, square canvas | `src/hooks/use-media-query.ts`, `app-header.tsx`, `form-page.tsx`, `src/components/ui/dialog.tsx` |
| < 768 or `pointer: coarse` | legibility floor bumps text to 13/14px, inputs to 16px | `globals.css` around line 1117 |
| ≥ 768 | body 15px | `globals.css` |
| < 1024 (`max-lg`) | sidebar becomes a drawer, mobile dock shown, content gets dock padding | `app-sidebar.tsx` (`DESKTOP_NAV_QUERY`), `mobile-dock.tsx`, `app-shell.tsx` |
| 1024–1279 / 1280–1499 | dashboard `zoom: .84` / `.9` | `globals.css` `.dash-fit` |
| ≥ 2200 | dashboard `zoom: 1.12` | same |
| container ≥ 900 / ≥ 1100 (`@container/dash`) | dashboard 2+1 rows (`@min-[900px]/dash:grid-cols-3` + `col-span-2`); products-by-class `5fr/8fr` split | `analytics-skeleton.tsx`, `shipping-analytics.tsx` |

**Mobile dock** (`src/components/app/mobile-dock.tsx`, shown below lg via `lg:hidden`):

```
fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex h-16 max-w-md
rounded-full border border-edge bg-card/95 px-2 backdrop-blur-md shadow-dock
```

- Items, in order: Home, the main list, the raised **New** (primary create) button, a second key list, Menu.
- Each item has a 22px icon (stroke 2 when active, 1.7 idle) over an 11px label.
- The New order button is `-mt-7 size-14 rounded-full bg-primary text-primary-foreground ring-4 ring-background active:scale-95`.
- **The dock is not rendered while the drawer is open**: `{mobileOpen ? null : <MobileDock/>}` in `app-shell.tsx`.

**Drawer:**
- It **always opens expanded on phones**: `collapsed={collapsed && !topNav && !mobileOpen}`.
- Scrim: `bg-scrim`. The panel is lightly frosted: `bg-card/80 backdrop-blur-xl rounded-r-tile`.
- It follows the page's mode (light in light mode), with the same menu as the sidebar at 44px rows.
- Esc closes it, and body scroll is locked while it is open (iOS).
- Navigation is `inert` and `aria-hidden` when off-screen.

**Content padding.** Use `max-lg:pb-[calc(6rem+env(safe-area-inset-bottom,0px))]`, so the last card clears the dock.

**Compact header on phones:**
- Logo and page name come first; the menu opens from the dock (§4.2).
- Search collapses to an icon button. Tapping it overlays the full pill (`absolute inset-x-3 top-2.5 z-30`) and hides the actions with `invisible`.
- Light/dark, the bell and the account stay in the bar. Appearance is in the account menu.

**Stacked page headers** (`form-page.tsx`):

```
sticky … flex items-center justify-between gap-tile max-sm:flex-col max-sm:items-stretch
bg-background/90 backdrop-blur-md
```

- The actions get `max-sm:[&>*]:flex-1`, so each button fills its share.
- Buttons are `h-10 rounded-full px-5`, or `max-sm:px-3` on phones.
- The dashboard greeting row follows the same pattern: `flex-col sm:flex-row`, with date controls `h-10` on phones and `sm:h-9`.

**KPI grid.** `grid grid-cols-2 gap-[var(--page-gap)] lg:grid-cols-4`: 2×2 on phones and tablets, four in a row from lg (`metric-strip.tsx`). 

**Dashboard on phones.** The class tabs become a `grid-cols-4` tile grid (`sm:hidden`), and table columns are trimmed with `max-sm:hidden`.

**Inputs.**
- Inputs are 16px on phones and touch screens, so iOS does not zoom on focus (legibility floor).
- Field height is `h-10` (`src/components/ui/input.tsx`).

**Touch targets:**
- `button.size-9` and `a.size-9` grow to `--touch-min` (44px) on `pointer: coarse`.
- Inside table scroll panes, buttons and checkboxes get an invisible `::after` with `inset: max(-0.75rem, calc((100% - 44px)/2))`, and links get `inset: -0.75rem 0`. The layout stays dense.
- Sort headers use `min-h-11 sm:min-h-0`.

**Viewport units and safe areas:**
- The shell is `h-dvh max-h-dvh`. Sheets use `max-h-[92dvh]`. The flyout uses `calc(100dvh - 24px)`.
- The header adds `env(safe-area-inset-top)`.
- The dock, main and bottom sheets add `env(safe-area-inset-bottom)`.

**Dialogs on phones.** They become a bottom sheet: `max-sm:bottom-0 max-sm:rounded-b-none max-sm:max-h-[92dvh] max-sm:slide-in-from-bottom-10` (`dialog.tsx`).

---

## 6. Motion

- **Tokens:**
  - `--motion-fast 150ms`
  - `--motion-base 200ms`
  - `--motion-slow 280ms`
  - `--motion-ease cubic-bezier(.4,0,.2,1)`
  - `--motion-ease-out cubic-bezier(0,0,.2,1)`

  Source: `globals.css` around line 146.
- **Typical durations:**
  - menus, popovers, overlay: 150ms
  - dialogs: 200ms
  - sidebar width: 150ms
  - group open: 200ms with `ease-[var(--motion-ease)]`
  - view transitions: 280ms
- **Default transition.** Links, buttons, fields, tabs, options and menu items fade colour, background, border, shadow and opacity over 150ms, and table rows fade their background. It is in the token file, so a new control needs no class. A `transition-*` utility replaces it.
- **Smooth scroll.** `<html>` and `.app-main` (the page scrolls inside it) use `scroll-behavior: smooth`, for in-page links and scripted scrolling. The mouse wheel keeps the browser's own feel: no scroll library.
  - In Next.js, set `data-scroll-behavior="smooth"` on `<html>`.
  - On a route change, reset the panel with `scrollTo({ top: 0, behavior: "instant" })`, so a new page never glides up from the old position. Put the call inside braces in the effect: newer browsers return a promise from `scrollTo`, and React rejects an effect that returns one.
- **Page entrance.** The tiles of a page rise 8px and fade in together over 280ms each time the page opens (`.app-main > *`, pure CSS). No stagger, and nothing waits for it. Use `.enter-rise`, `.enter-fade` and `.enter-left` (the phone drawer) elsewhere.
- **Native dialogs** fade and rise 12px, and their scrim fades in, through `@starting-style`.
- **Theme changes** crossfade the whole page with `document.startViewTransition`. Turn other transitions off for that moment (`data-switching`), so every colour changes at once.
- **Never `transition-all`.** Name the properties:
  - buttons and badges: `transition-[color,background-color,border-color,box-shadow,opacity,transform]`
  - KPI links: `motion-safe:transition-[border-color,box-shadow,transform]`
  - the focus ring transitions only `box-shadow, outline-color, color, background-color, border-color`
- **Closing animations hold their last frame.** `[class*="animate-out"] { --tw-animation-fill-mode: forwards; }` stops dialogs, sheets and menus flashing back for a frame before unmounting (`globals.css` around line 1259, commit `2263ffc7`).
- **Entrances:** `fade-in-0 zoom-in-95`, with `slide-in-from-*-2` on the open side for dropdowns. Phones use `slide-in-from-bottom-10` with no zoom.
- **Reduced motion:**
  - A global `prefers-reduced-motion: reduce` block sets animation and transition durations to `0.01ms` and turns off smooth scroll and view transitions.
  - Skeleton shimmer only runs under `no-preference`.
  - Decorative transitions add `motion-reduce:transition-none` or `motion-safe:`.

---

## 7. Dark mode

- **Palette.** Cool ink: canvas `#111216`, cards `#1a1c21`, borders `#33363f`. Cobalt lifts to `#86a5ff` and stays on actions, links and focus, never on the canvas. Cards lose their shadow (`--shadow-card: none`). Tiles keep their `border-edge` hairline.
- **Action text flips.** `--primary` is light in dark mode, so primary buttons and the active nav pill carry dark navy text: always pair `bg-primary` with `text-primary-foreground`, never `text-white`.
- **Inverted flips.** It is near-white in dark mode, so tooltips and value pills become light with dark text.
- **Readable badge and pill text:**
  - Text on solid chart or status fills is `text-white dark:text-neutral-950` (or `dark:text-black`), because dark-mode chart colours are lighter.
  - `--warning-foreground` in dark is `#fde68a` (it was `#3d2c05`, unreadable). Commit `15a2d9fe`.
  - The delivery-ratio pill sits on an inverted card, so its colour flips with it: pastel `#7ee2a8` / `#ffc46b` on the dark card in light mode, `dark:text-emerald-700` / `dark:text-amber-800` on the light card in dark mode. Commit `147886d6`.
- **Warm wash halved** (optional, dashboard canvas and chart cards only, never the sidebar):
  - Canvas: 0.2/0.07 in light, 0.1/0.04 in dark.
  - Card: 0.09/0.028 in light, 0.06/0.02 in dark (about two thirds).
  - Source: `globals.css` around line 1266.
- **Font smoothing.** Grayscale antialiasing is used in dark mode only. Light mode uses `auto`, because grayscale made dark-on-light text thin.
- **Form controls.** Dark-mode inputs, textareas, select triggers and input groups take `var(--card)` with `var(--border)`.

---

### 7.1 Appearance: colour mode and theme presets

Working code: `demo/src/components/appearance.tsx` and `demo/src/lib/theme.ts`.

- **Two independent choices on `<html>`.** The mode is the `.dark` class; the preset is `data-theme`. Each preset is a light block `[data-theme="x"]` and a dark block `[data-theme="x"].dark, [data-theme="x"] .dark` that override the same variables. The second selector covers the always-dark sidebar in light mode.
- **`@theme inline`** maps utilities to the variables, so a preset needs no new classes and components never change.
- **The dialog:** title "Appearance", "Color mode" (Light, Dark, System, with icons) and "Theme preset" (one button per preset, three columns), then Done. The buttons are native radios in a `fieldset`, so arrow keys work; the chosen one gets a `border-primary` outline. Changes apply at once.
- **No flash.** A small inline script in `<head>` reads the saved choice and sets `data-mode`, `data-theme` and `.dark` before the first paint. The same script follows the system setting and other tabs live. Put `suppressHydrationWarning` on `<html>`.
- **Switch all colours together:** turn transitions off for one frame (`data-switching`), or every element fades at its own speed.
- **Shipped presets:** Default (Cobalt Paper), **Vercel** (tweakcn's preset, Geist, 12px tiles) and **Tokyo** (the Tokyo Night editor palette; tweakcn has none). Body text is 4.5:1 or better in all six combinations: check this again for every preset you add, small grey labels and counts on a filled tab first.

---

## 8. Known gaps (code vs. the older checklist)

1. **Radii.** `kakoi-rules.md` lists cards 20px, modals 24px, popovers 16px and inputs 12px. The code ships:
   - cards and dialogs at `rounded-[1.75rem]` (28px), KPI cards at 24px on phones
   - dropdowns and flyouts at `rounded-[1.25rem]` (20px)
   - inputs and menu items at `rounded-xl`, which with `--radius: .75rem` is **16.8px**, not 12px

2. **Card recipe duplication.** The tile class string is repeated in `surface.ts`, `analytics-skeleton.tsx`, `metric-strip.tsx` and `app-sidebar.tsx`. Its shadow does not use `--shadow-card`. Prefer the token, or one shared constant.
3. **The reference app still has the older shell** (a header over a light sidebar card). §4.1 to §4.3 replace it.
4. **Raw colours:**
   - the notification unread dot `bg-[#f26a3d]`
   - the delivery-ratio pastels
   - the light-only `.status-*` utilities in `globals.css`, with no dark variants
5. **One `transition-all`** remains, in `src/components/returns/return-receive.tsx`.
6. **Lucide leftovers in the shell:** `Check` (app-header), `ArrowLeft` (form-page), `ChevronDown` and `LogOut` (account-menu), `Megaphone` (notification-menu), arrow icons (metric-strip).
7. **Dock label.** The dock's first item is labelled "Home", not "Dashboard".
8. **Breakpoint and toggle mismatches.**
   - Breakpoint detection is split: `usePhone` uses 640, the sidebar has its own 1024 `matchMedia`, and the legibility floor uses 767.
   - The non-framed sidebar's edge toggle sits at `left-[14.5rem]`, while the aside is `15.5rem` wide, even though its comment says it is centred on the border.


## 4.8 Landing pages and public pages

The public site is a **white page with black brand bands**, in the same colours as the sign-in brand panel. It is not the app's paper canvas: scope white tokens to the public pages (`.site { --background: #fff; --muted/--secondary: a faint brand tint; }`, light theme only) so product previews and chips inside them are white too.

- **Header** (shared by every public page): full-width `sticky top-0 bg-card/95 backdrop-blur`, `h-18`, a bottom border that appears once scrolled. Logo left, section links centred, theme toggle, one primary **Log in** button. Links are absolute (`/#pricing`) so the same header works on legal pages. On phones the links move into a dropdown tile.
- **Hero:** no box around it. Big headline on the left (`text-[4.8rem] font-bold tracking-[-0.045em]`, the last phrase in the brand colour, the logo inline), lead and two actions on the right, a "New" pill above. Then a **black band** with the grain and a small notch label, holding the product window: a white tile with a tab row of the product's modules (active tab: brand underline, bold) and the real product view for each.
- **Sections** alternate white and black. White sections: eyebrow in the brand colour, a heading of `text-[3.3rem]` on the left, the lead and a "more" link on the right, then cards (`rounded-tile-sm border`, visual on top, title and text below). Black sections: grain in its **dark tone** (no white in the gradient) so white text stays readable; centred heading; icon rings or figures in columns split by `border-white/15`.
- **Role or audience cards** each get an **animated SVG illustration**: an isometric tile in brand tints with one small loop that says what that role does (bars rising, a card sliding to Done, a ring ticking). Draw them in code with theme variables; stop them under reduced motion.
- **Figures** are only facts about the product (modules, roles, trial days). Never invented customers, logos, testimonials or usage numbers.
- **Pricing:** centred heading, a monthly/yearly switch with the real saving, one card per plan (icon chip, price, members pill, "Everything in X, plus:" with only the added items). The featured plan is a black card with the grain.
- **AI prompt box** (when the product has an assistant): suggestion chips, a textarea whose placeholder types example requests, a thin moving brand line around the box (no blur or glow), and an animated replay of the real assistant chat built from the app's own bubbles, steps, approval card and composer.
- **End:** a black grain band with one white card holding the logo, the closing line and two actions; then a **black footer** with link columns and a thin copyright row. No giant wordmark: it gets cut off and reads as a different word.
- **Legal pages** (privacy, terms, refunds) use the same header and footer around a white `max-w-3xl` reading column: brand eyebrow, big bold title, a "Last updated" pill, a rule, then prose with brand list markers. No card around the text.
- Grid containers need `[&>*]:min-w-0` so scrolling tab tracks don't widen the page on phones.
