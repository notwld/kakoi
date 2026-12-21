# Kakoi theme rules (short form)

The full spec is `kakoi-prompt-v2.json` in this folder. Read the sections a fix touches. This file is the checklist you keep open while looping.

## Non-negotiable
- **Visual only.** Never change routes, permissions, API calls, data, validation or business logic. Don't add widgets, features or fake data.
- **Satoshi everywhere.** Loaded from Fontshare in the root layout:
  `https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap`. `--font-ui` starts with `"Satoshi"`.
  - No component sets its own `font-family`. That covers inputs, tables, chart SVG text, dialogs, popovers, toasts, the editor and date pickers.
  - Weights: **500 (medium) is the body weight** for UI text: nav, lists, table cells, labels, captions, small text. ClickUp-style; Satoshi at 400 reads too light at 12–14px. 700 for names and tiny chips. 400 only for long paragraphs. Never 300 or lighter.
- **Tokens only.** Use semantic CSS variables or Tailwind token classes (`bg-card`, `text-muted-foreground`, `border-border`, `bg-inverted`). No raw hex in components.

## Look
- **One spacing value: 12px.** Padding in tiles, gaps between tiles, page edges and margins all use `--space` (`p-tile`, `gap-tile`, `mt-tile`). No 16, 20 or 24px layout padding.
- **Tokens in one file only.** Colours, radii, hairlines, shadows, spacing and theme fonts sit in the global stylesheet. Components, SVG and canvas code name tokens, never values.
- **Themes.** Colour mode (Light, Dark, System) and preset (Default, Vercel, Tokyo) are two separate choices in one Appearance dialog (standards-shell §7.1).
- **Canvas.** The light canvas is warm paper `#F3F1EC` with white tiles (dark: `#111216` with `#1A1C21` tiles). On desktop a **dark frame** holds the sidebar, and the page is one rounded panel (`.kakoi-canvas`, 32px radius) set into it. The sidebar is dark in both modes, flat, and carries logo, search and pages. The panel has a header: **page name on the left; light/dark, bell and account on the right** (standards-shell §4.2).
- **Action colour.** Cobalt `#1F4FE0` (dark `#86A5FF` with `#0A1433` text) is the one action colour: primary buttons, the active nav item, selected states, links, focus rings and chart-1. Ink `#16181D` (`bg-inverted`) is for tooltips, value pills, dark feature tiles and secondary dark buttons.
  - **Brand-coloured variant.** When the user names a brand colour (e.g. "use orange, must"), it replaces cobalt everywhere: set `--primary`, `--primary-foreground`, `--ring`, `--sidebar-ring` and `--chart-1`, and nothing else. Pick the shade that gives white text 4.5:1 or more (orange: `#cc4a06` primary, `#ea580c` ring, `#f97316` brand/chart-1, `#fff1e6` accent with `#a83c05` text). Keep ink `#16181D` for secondary "dark" buttons. Status colours (success, warning, danger) stay as they are.
- **Radii (as shipped in the reference app):**

  | Element | Radius |
  |---|---|
  | Main canvas panel | 28px (sm) / 32px (lg) |
  | Cards, tiles, dialogs | 28px (`rounded-tile`); 24px on phones (`rounded-tile-sm`) |
  | Dropdowns, popovers, flyouts | 20px (`rounded-popup`) |
  | Inputs, menu items | `rounded-xl` (16.8px with `--radius: .75rem`) |
  | Buttons, nav items, chips, search, toolbar buttons | pill |

- **Separation.** Tiles are set apart by the canvas colour and the gap between them (`--page-gap`), not by heavy shadows. Tiles use `border-edge` and `shadow-tile`.
- **Warm wash (optional).** A very light amber glow rises from the bottom (bottom to top only). Leave it off when the brand colour is already warm (orange, amber, red) or the user asks for no gradient:
  - Where: the dashboard canvas (`.dash-warm`) and dashboard chart cards. **Never the sidebar.** Dark mode uses about half to two thirds of the light alpha.
  - Never behind tables or forms.
- **Icons.** Hugeicons only (`@hugeicons/react` and `@hugeicons/core-free-icons`), stroke style, one weight in both the collapsed and expanded sidebar.
  - Replace lucide icons when you touch a screen.
  - Put list and empty-state icons in soft `IconChip` tones.
- **Logos.** Integrations, providers, channels and marketplaces show their real logo image (webp in `public/`), never just the name. Products show their real image.
- **Charts.** Compact, in varied tile shapes.
  - Use the chart-1 to chart-10 palette from tokens.
  - Axis and legend text in Satoshi at 12px or more (13px or more on phones). Gridlines dashed and faint.
- **Toasts.** Top right, below the header (`position="top-right"`, `offset={{ top: 72 }}`), so page actions stay clickable.
- **Charts as built.** The dashboard uses plain-element charts from `kakoi-charts.tsx` (hatched columns, segment meters, activity heatmap, tick gauge, dot-matrix map), not ECharts. Reach for a chart library only when a page needs a real time series.
- **Lists.** One universal `DataTable`. Its toolbar has search, filters and one View menu (export, columns, sort). On phones the rows become stacked cards; columns set `mobile: title | badge | subtitle | hide`.
- **Motion.** Controls fade in 150ms, a page's tiles rise and fade in once in 280ms, scripted scrolling is smooth, and all of it stops under reduced motion (standards-shell §6). Route changes start at the top at once.
- **Dropdowns.** One `SearchableSelect` for one or several values: search on top, Select all, the list, and a fixed "Create new…" button at the bottom that never scrolls away.
- **Forms.** Group fields in titled cards: two columns on desktop, one on phones, with a sticky action bar on long forms.
  - Edit dialogs use the same field styles.
  - Date pickers, selects and comboboxes share one popover style.
  - The rich-text editor has a full pill toolbar with icons of 18px or more.

## Responsive (part of "done")
- **Check widths:**

  | Width | Device |
  |---|---|
  | 360 and 390 | Phones |
  | 768 | Tablet |
  | 1024 | Laptop, sidebar appears |
  | 1280 | Desktop |
  | 1440 | Large desktop |

  Then check dark mode at 390 and 1440.
- **Below 1024px.** A bottom dock (Home, main list, raised New (primary create), second key list, Menu; hidden while the drawer is open) plus a drawer replaces the sidebar. Content gets `calc(6rem + safe-area-inset-bottom)` bottom padding.
- **Phones:**
  - Body text 16px or more.
  - Inputs 16px, so iOS does not zoom.
  - Tap targets 44px or more (an invisible hit-area extension is fine).
  - Filters sit in a sheet behind one Filters pill.
  - Dialogs become bottom sheets or full screen.
  - The page header stacks: title first, actions wrap below, and the primary action stays visible.
- **No horizontal page scroll at any width.** Wide tables, charts and kanban boards scroll inside their own card.
- **Layout units.** Use `dvh` and safe-area insets. Long names, emails, SKUs and IDs wrap or truncate with a tooltip; nothing overlaps.

## What the reviewer rejected before (don't repeat)
- **Sidebar decoration** (2.1.0): a warm or blue glow behind it, a long vertical line beside the whole menu, and count badges on rows. Keep it flat, with only the short branch lines that join a section to its rows.
- **A page with no header** (2.3.0): the name, notifications and account have to be on every page, in the same place.
- **Loose spacing** (2.1.0): 16 to 24px padding in cards with different gaps between them. One value, 12px, everywhere.
- **A dropdown without multi-select or with "Create new" buried in the list** (2.1.0).
- **A headline on the sign-in brand panel** (2.1.0): the panel shows only the animated logo.
- **A segment bar where the question is "when"** (2.1.0): a year of activity is a heatmap.
- **Low-visibility states** (EMS restyle, orange brand):
  - a selected segment shown as a white pill on a light grey track, or a pale outline on white: the user can't tell which option is on. The chosen option is a **solid brand pill** (`bg-primary text-primary-foreground`) on a white track with a hairline border;
  - grey-filled inputs, search pills and selects: they read as disabled. Fields are **white** (`bg-card`) with a visible border (`--border-strong`, about #d4d4d8), everywhere;
  - toggles in a second colour (green "on" next to an orange brand). Switches, checkboxes and radios use `--primary`;
  - sidebar text at 400 weight and 60% opacity: too light. Nav labels 500, 85% foreground; section headings bold uppercase;
  - the signed-in name squeezed to 10rem. Give it the room there is, truncate with a `title`, and keep the role on its own line.
- **Shell duplication** (EMS restyle):
  - the company / workspace block repeated at the top of the sidebar when the header already shows it, plus a "MENU" row: dead space. Show the workspace switcher only when there is more than one workspace;
  - the header brand swapping to the tenant's name. The shell always shows the **product** mark and name (e.g. logo + "EMS / Employee management system");
  - the collapse toggle outside the sidebar. It belongs **at the top of the sidebar**, beside the logo, with the accessible name "Collapse sidebar". At the bottom it was missed, and floating dev badges covered it;
  - two back controls on one page (a shell back arrow plus the page's own back link). Keep one: the breadcrumb on desktop, the header back button on phones;
  - an orange gradient or glow behind the shell when the brand is orange.
- **Too grey to read** (EMS task detail page): title, properties, description and activity all floating on the paper canvas, every chip grey, two breadcrumb trails, the current crumb as faint as its ancestors. Detail pages use white tiles in a clear order (hero, details, content, tabs, side panel) and colour for state and the primary action (standards-shell §4.4-4.5).
- **Workspace pages that stop halfway** (leave calendar): a month grid ending mid-screen with paper canvas below while the sidebar runs to the bottom. Calendars, boards, chat and editors fill the viewport on desktop (standards-shell §4.6).
- **Date navigation you can't see:** month name as plain text between two ghost arrows, no way to jump to a month. Use the month filter pill with a picker (standards-components §18).
- **Filters drawn as faint text:** filter pills in muted 400-weight text on the canvas. Filters are white bordered pills with `font-medium text-foreground`.
- **A second brand for AI features:** violet buttons, rainbow conic rings and shimmers on the AI assistant inside an orange app. The AI uses the brand colour.
- **A header pressed to the window edges:** logo and account touching the sides (`px-3`). Top bar and sidebar use the same 12px edge as the tiles.
- **Chat and messaging panes on grey** (Messages welcome and conversation, Ooku): conversation panes are `bg-card`; only the canvas around tiles is grey.
- **Weak section headings** (`text-base font-semibold`): section and tile headings are `text-[1.05rem] font-bold tracking-tight`.
- **Overrides that cancel a recipe height** (`md:min-h-0` on a button): a field and the button beside it ended up at different heights.
- **A static AI mark, or motion on only one copy of it** (the rail icon moved but the chat greeting, avatars and buttons did not): the assistant's mark is animated *everywhere* it appears, from one place: the `Icon` component adds a class for that glyph and global CSS animates its parts (ring breathes, orb orbits and twinkles, inner arc sweeps like thinking, soft brand glow on the mark itself; white glow on brand-filled chips; off under reduced motion). The assistant's empty-state greeting types itself with a blinking brand caret, with the full text in `aria-label`.
- **Marketing page as full-width grey and white bands** (section stripes, `bg-muted/40` blocks, headings floating on the canvas): a landing page is a Kakoi grid too. Keep every section, but build each from tiles: a floating pill header, a hero tile, a heading tile per section (eyebrow, title, lead, then tabs or actions inside it), feature tiles in a mixed-span grid with one brand-coloured accent tile, pricing tiles beside an intro tile, a dark call-to-action tile and a footer tile. Do not cut sections when asked to "revamp"; restyle them.
- **Busy sign-in screens** (a showcase grid of feature tiles beside the form, long footers, a card floating on a paper canvas): sign-in is a split layout, a bordered form tile with the logo and a Back pill, tabs for Log in and Sign up, and a black brand panel with the logo in animated small characters, nothing else. Unbuilt social sign-in is disabled with a "Coming soon" tooltip. Login fields and the submit button are 48px.
- **Boxes and glows on public pages**: a tile wrapped around the hero, a card around the sign-in form, legal text inside a card, orange radial glows or gradients behind text. The public site is a white page with black grain bands (standards-shell §4.8); nothing else glows.
- **Invented proof on a landing page**: customer logos, testimonials, "trusted by" rows or usage numbers the product cannot back. Use facts about the product instead, or leave the section out.
- **Washed-out disabled states:** a disabled primary button, switch or checkbox shown as the brand at 50% opacity reads as a broken salmon colour, and whole settings groups at `opacity-60` were hard to read. Disabled = **solid neutral**: buttons `bg-muted text-muted-foreground`, switches grey (darker grey when on), checkboxes and radios a grey accent; a disabled group greys its *text* only and keeps controls crisp. Never `disabled:opacity-50`.
- **Page tabs as loose text** on the canvas with a pale selected pill: tabs are one white pill track (`rounded-full border bg-card p-1 shadow-xs`), the open tab a solid brand pill, bold.
- **Mixed filter controls in one row** (a filter pill next to native selects reading "All kinds"): every toolbar filter is the same filter pill (`Label: Value ⌄`, popover list). Two or three exclusive states are a segmented control instead.
- **Grey fields and panels inside white tiles** (comment composer `bg-background`, timer panel `bg-muted`): fields are white with the control edge; inner panels are white with a hairline border. Focus is one brand border plus a soft 12% ring.
- **Faint rail icons:** thin grey icons in the collapsed rail that looked disabled and sat off-centre. Rail icons are 22px, stroke 2, full-strength `text-sidebar-foreground`, centred in 48px circles; the current page is a solid `bg-sidebar-primary` circle.
- **An old sidebar toggle glyph** («, a bare panel outline). Use a current panel mark: rounded frame, a solid pill for the sidebar, a small chevron pointing where it will go.
- **The AI entry point blending in:** the assistant's nav icon grey like the rest. It is always the brand colour with a quiet "thinking" animation (tilt plus a breathing brand halo, off under reduced motion).
- **Grey kanban columns** on the paper canvas: columns are white tiles (`rounded-[1.5rem] shadow-tile`), headers soft `bg-muted/60` with a stage colour pill on top, cards white with a hairline border, empty columns a dashed drop zone filling the column.
- **Chat and assistant areas on grey:** the conversation pane is white like the history list beside it.
- **Mixed control heights in one toolbar** (a 32px search next to a 42px segmented control): every toolbar control is 36px (`h-9`), 44-48px on touch.
- **Action icons on their own row above a title:** dead space. Title and its icon actions share one row (`flex items-start gap-3`, actions `flex-none`).
- **Hand-rolled leftovers:** `rounded-md` popovers with `shadow-lg`, a dozen spinner variants, `rounded` skeletons, sky/rose/amber callout boxes, emerald/rose money text. Run the consistency sweep (standards-components §19) every loop.
- **Looks "too AI":**
  - gradients everywhere, glowing borders, emoji;
  - oversized cards and hero blocks;
  - cards nested three deep.
- **Messy:**
  - mixed radii, uneven gaps, competing colours;
  - a page that looks like a different template.
- **Layout:**
  - sidebar and page blended into one surface;
  - dead space above the sidebar logo.
- **Charts and controls:**
  - **charts left in the old style** while everything around them was restyled: square bars on a plain grid, thin donuts, grey progress bars, white tooltips. Charts are restyled in the same run (standards-components §13 checklist, `assets/kakoi-charts.tsx`);
  - charts too big, or all the same shape;
  - tiny arrows where clear centred controls are needed.
- **Icons, logos, editor:**
  - bold icons in the collapsed sidebar next to thin icons elsewhere;
  - text in place of a logo;
  - a cramped edit dialog;
  - a toolbar-less editor.

## Where things live (the demo app, `demo/` in the Kakoi repository)
- **Tokens, presets and theme fonts:** `src/app/globals.css`. The part between the `kakoi` markers is copied from the skill's `kakoi-tokens.css`.
- **Fonts and the script that sets the theme before the first paint:** `src/app/layout.tsx` and `src/lib/theme.ts`.
- **Shell:** `src/components/shell.tsx`, the page header in `header.tsx`, the menu in `branched-menu.tsx`, the Appearance dialog in `appearance.tsx`.
- **Lists:** `src/components/data-table.tsx`. **Dropdown:** `select.tsx`. **Buttons, tiles, fields, dialog:** `ui.tsx`.
- **Charts:** `src/kakoi/kakoi-charts.tsx`, copied from the skill.
- **Screens:** `src/components/screens/`. Log in and sign up use `ascii-logo.tsx`.

The file paths in the two standards files belong to the private app the rules came from. They show how parts were split up, and don't exist in this repository or in yours.
