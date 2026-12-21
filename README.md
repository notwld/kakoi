<div align="center">

<img src="docs/logo.png" alt="Kakoi logo" width="96" height="96" />

# Kakoi · Modern Skills

<sub>囲い, "enclosure": every part of the screen in its own frame.</sub>

**A production-tested, tile-based design system, packaged as a Claude Code skill.**<br/>
Satoshi type, separated rounded tiles, cobalt pill actions, real brand logos, compact charts,<br/>
and a responsive audit loop that visits **every page** of your app until none is left.

<p>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-1F4FE0?style=flat-square" /></a>
  <img alt="Claude Code plugin" src="https://img.shields.io/badge/Claude%20Code-plugin%20%2B%20skill-171717?style=flat-square&logo=anthropic&logoColor=white" />
  <img alt="Version 2.3.0" src="https://img.shields.io/badge/version-2.3.0-171717?style=flat-square" />
  <img alt="Font: Satoshi" src="https://img.shields.io/badge/font-Satoshi-171717?style=flat-square" />
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
  <a href="CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-16A34A?style=flat-square" /></a>
</p>

<p>
  <a href="#-install">Install</a> ·
  <a href="#-gallery">Gallery</a> ·
  <a href="#-run-the-demo">Demo</a> ·
  <a href="#-how-the-loop-works">How it works</a> ·
  <a href="#-the-design-system-at-a-glance">Design system</a> ·
  <a href="#-the-json-prompt">JSON prompt</a> ·
  <a href="#-contributing">Contributing</a> ·
  <a href="#-credits">Credits</a>
</p>

<img src="docs/screenshots/overview.webp" alt="Kakoi dashboard: dark sidebar, page header, KPI tiles, revenue chart and donut on a paper panel" width="100%" />

<sub>A fictional demo workspace rendered with the Kakoi tokens. Every name and number on this page is made up. Run it yourself: see <a href="#-run-the-demo">Run the demo</a>.</sub>

</div>

---

## <img src="https://api.iconify.design/hugeicons/magic-wand-01.svg?color=%231F4FE0" width="22" align="top" /> Why Kakoi

Most "make it modern" prompts give you one pretty dashboard and 100 pages that still look like 2015. **Kakoi is different:**

- **It is a real, shipped system, not a mood board.** Every rule, radius, colour and class string comes from a production redesign of a 140-screen web app, written down as rules and class strings.
- **It misses no page.** The skill reads your router, builds a ledger of every route, and loops page by page at phone, tablet, laptop and desktop widths until the ledger is empty.
- **It checks, not guesses.** An in-browser audit catches non-Satoshi text, sideways scrolling, tiny text, inputs that make iOS zoom, tap targets under 44px, legacy icons and brand names that should be logos.
- **Visual changes only.** Routes, permissions, API calls, data and logic are never touched.

## <img src="https://api.iconify.design/hugeicons/layers-01.svg?color=%231F4FE0" width="22" align="top" /> Features

<table>
<tr>
<td width="50%" valign="top">

<img src="https://api.iconify.design/hugeicons/text-font.svg?color=%231F4FE0" width="20" align="top" /> **Satoshi everywhere**<br/>
One face for text, inputs, tables, charts, dialogs and toasts. Regular for text, Medium for titles. Nothing under 12px.

</td>
<td width="50%" valign="top">

<img src="https://api.iconify.design/hugeicons/grid-view.svg?color=%231F4FE0" width="20" align="top" /> **True tile separation**<br/>
Separate rounded tiles on a warm paper panel, with one 12px value for padding, gaps and margins.

</td>
</tr>
<tr>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/sidebar-left.svg?color=%231F4FE0" width="20" align="top" /> **Dark-frame shell**<br/>
A dark sidebar with logo, search and a two-level menu. Beside it one rounded page panel with its own header.

</td>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/table-02.svg?color=%231F4FE0" width="20" align="top" /> **One universal data table**<br/>
Pinned columns, bulk actions, filters, column picker and CSV export, and rows that become cards on phones.

</td>
</tr>
<tr>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/chart-histogram.svg?color=%231F4FE0" width="20" align="top" /> **Compact Kakoi charts**<br/>
Bars, lines, donuts, rank lists, gauges and a GitHub-style activity heatmap, with no chart library.

</td>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/smart-phone-01.svg?color=%231F4FE0" width="20" align="top" /> **Responsive by default**<br/>
Bottom dock with a raised primary action, drawer navigation, bottom-sheet dialogs, 16px inputs, 44px targets.

</td>
</tr>
<tr>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/moon-02.svg?color=%231F4FE0" width="20" align="top" /> **Light and dark**<br/>
Every token has a dark twin; text keeps a 4.5:1 contrast; light, dark or system is the user's choice.

</td>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/paint-brush-02.svg?color=%231F4FE0" width="20" align="top" /> **Three theme presets**<br/>
Default, Vercel and Tokyo, switched by one attribute. Every token sits in one stylesheet.

</td>
</tr>
<tr>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/repeat.svg?color=%231F4FE0" width="20" align="top" /> **Loop with a ledger**<br/>
Progress lives on disk, so a long run survives breaks and new sessions. Pair it with `/loop` for unattended runs.

</td>
<td valign="top">

<img src="https://api.iconify.design/hugeicons/checkmark-badge-01.svg?color=%231F4FE0" width="20" align="top" /> **Automated audit**<br/>
Checks run in the page itself and return JSON, so "done" means verified, not "looks fine to me".

</td>
</tr>
</table>

## <img src="https://api.iconify.design/hugeicons/dashboard-square-01.svg?color=%231F4FE0" width="22" align="top" /> Gallery

> Every screen below is the app in [`demo/`](demo), with fictional data.

### Dashboard: light and dark

<table>
<tr>
<td><img src="docs/screenshots/overview.webp" alt="Dashboard, light mode" /></td>
<td><img src="docs/screenshots/overview-dark.webp" alt="Dashboard, dark mode" /></td>
</tr>
</table>

The sidebar stays dark in both modes. The page is one rounded panel, and everything on it is a tile with the same 12px inside and around it.

Every page has the same header: its name on the left; light/dark, notifications and account on the right.

<table>
<tr>
<td><img src="docs/screenshots/notifications.webp" alt="Notifications open under the bell, with unread dots and Mark all as read" /></td>
<td><img src="docs/screenshots/account-menu.webp" alt="Account menu in dark mode with name, Appearance and Log out" /></td>
</tr>
</table>

<details>
<summary><b>The whole page, with three charts in a row, the activity heatmap and a table</b></summary>
<br/>
<img src="docs/screenshots/overview-full.webp" alt="The full dashboard page" />
</details>

### <img src="https://api.iconify.design/hugeicons/paint-brush-02.svg?color=%231F4FE0" width="22" align="top" /> Themes

<table>
<tr>
<td><img src="docs/screenshots/theme-vercel.webp" alt="Vercel preset, light" /></td>
<td><img src="docs/screenshots/theme-vercel-dark.webp" alt="Vercel preset, dark" /></td>
</tr>
</table>
<table>
<tr>
<td><img src="docs/screenshots/theme-tokyo.webp" alt="Tokyo preset, light" /></td>
<td><img src="docs/screenshots/theme-tokyo-dark.webp" alt="Tokyo preset, dark" /></td>
</tr>
</table>

Vercel is black and white with Geist and tighter corners. Tokyo uses the Tokyo Night colours. People choose the preset and the colour mode in one dialog:

<img src="docs/screenshots/appearance.webp" alt="Appearance dialog with colour mode and theme preset" />

### <img src="https://api.iconify.design/hugeicons/chart-histogram.svg?color=%231F4FE0" width="22" align="top" /> Charts

<img src="docs/screenshots/charts.webp" alt="Bars, gauge, grouped bars, line, donut, rank list, status, heatmap and small marks" />

<details>
<summary><b>Same charts in dark mode</b></summary>
<br/>
<img src="docs/screenshots/charts-dark.webp" alt="Kakoi charts in dark mode" />
</details>

All of them come from one file, [`kakoi-charts.tsx`](skills/kakoi/assets/kakoi-charts.tsx), which needs only React.

### <img src="https://api.iconify.design/hugeicons/table-02.svg?color=%231F4FE0" width="22" align="top" /> Data table

<img src="docs/screenshots/data-table.webp" alt="Invoices table with tabs, filters, View menu and status chips" />

Tabs with counts, filter pills, sorting, a column picker, bulk actions and CSV export. The header and the first and last columns stay in place while the table scrolls.

### <img src="https://api.iconify.design/hugeicons/puzzle.svg?color=%231F4FE0" width="22" align="top" /> Components

<img src="docs/screenshots/components.webp" alt="Buttons, chips, tabs, fields, menus and dialogs in light mode" />

<details>
<summary><b>Same components in dark mode</b></summary>
<br/>
<img src="docs/screenshots/components-dark.webp" alt="The same components in dark mode" />
</details>

One dropdown covers single and multiple choice, with search, Select all and a Create new button that stays at the bottom:

<img src="docs/screenshots/dropdown.webp" alt="Dropdown with several values ticked and a fixed Create new button" />

### <img src="https://api.iconify.design/hugeicons/login-03.svg?color=%231F4FE0" width="22" align="top" /> Log in and sign up

<img src="docs/screenshots/sign-up.webp" alt="Sign up form beside the Kakoi logo drawn in small characters" />

The logo is drawn in small characters that shimmer and scatter around the pointer.

### <img src="https://api.iconify.design/hugeicons/smart-phone-01.svg?color=%231F4FE0" width="22" align="top" /> Phones and tablets

<table>
<tr>
<td><img src="docs/screenshots/phone-overview.webp" alt="Phone dashboard" /></td>
<td><img src="docs/screenshots/phone-list.webp" alt="Phone list with rows as cards" /></td>
<td><img src="docs/screenshots/phone-menu.webp" alt="Phone navigation drawer" /></td>
<td><img src="docs/screenshots/phone-dark.webp" alt="Charts on a phone, Tokyo dark" /></td>
</tr>
</table>

<img src="docs/screenshots/tablet.webp" alt="Tablet dashboard" />

Table rows become cards, the sidebar becomes a drawer, and a floating dock keeps the main action one tap away.

## <img src="https://api.iconify.design/hugeicons/play.svg?color=%231F4FE0" width="22" align="top" /> Run the demo

You need Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/notwld/kakoi.git
cd kakoi/demo
pnpm install
pnpm dev
```

The demo copies its tokens and charts from `skills/kakoi/assets/`, so saving a change there updates the running app.

## <img src="https://api.iconify.design/hugeicons/package-02.svg?color=%231F4FE0" width="22" align="top" /> Install

Kakoi follows the open [Agent Skills](https://agentskills.io) format: one folder with a `SKILL.md`, plus `references/`, `scripts/` and `assets/`. Any agent that reads skills can use it, and any other AI can use the JSON prompt.

| Agent | Fastest way |
|---|---|
| <img src="https://api.iconify.design/hugeicons/command-line.svg?color=%231F4FE0" width="16" align="top" /> **Any skills-aware agent** | `npx skills add notwld/kakoi` |
| <img src="https://api.iconify.design/hugeicons/ai-brain-01.svg?color=%231F4FE0" width="16" align="top" /> **Claude Code** | Plugin marketplace, or copy to `~/.claude/skills/` |
| <img src="https://api.iconify.design/hugeicons/ai-chat-02.svg?color=%231F4FE0" width="16" align="top" /> **Claude.ai / Claude Desktop** | Upload `kakoi.zip` under Settings → Capabilities → Skills |
| <img src="https://api.iconify.design/hugeicons/code.svg?color=%231F4FE0" width="16" align="top" /> **OpenAI Codex CLI** | Copy to `~/.codex/skills/` |
| <img src="https://api.iconify.design/hugeicons/cursor-magic-selection-02.svg?color=%231F4FE0" width="16" align="top" /> **Cursor** | Copy to `.cursor/skills/` (project) or `~/.cursor/skills/` |
| <img src="https://api.iconify.design/hugeicons/github-01.svg?color=%231F4FE0" width="16" align="top" /> **GitHub Copilot (VS Code agent mode)** | Copy to `.github/skills/` |
| <img src="https://api.iconify.design/hugeicons/star.svg?color=%231F4FE0" width="16" align="top" /> **Gemini CLI** | Copy to `~/.gemini/skills/` |
| <img src="https://api.iconify.design/hugeicons/source-code.svg?color=%231F4FE0" width="16" align="top" /> **OpenCode, Goose, Amp, Windsurf, Cline and others** | `npx skills add …` or copy to `.agents/skills/` |
| <img src="https://api.iconify.design/hugeicons/chat-bot.svg?color=%231F4FE0" width="16" align="top" /> **ChatGPT, Gemini web, v0, Bolt, Lovable** | Paste the JSON prompt |

> Skill folders differ a little between tool versions. If a path below is not picked up, check your agent's docs for "skills" and drop the same `kakoi` folder there.

### 1. One command for every agent (recommended)

The open [`skills`](https://skills.sh) CLI detects the agents on your machine and installs the skill into each of them:

```bash
npx skills add notwld/kakoi
```

Pick specific agents, or install for your user instead of the project:

```bash
npx skills add notwld/kakoi -a claude-code -a codex -a cursor -a gemini-cli -a github-copilot -a opencode
```

```bash
npx skills add notwld/kakoi -g
```

### 2. Claude Code

As a plugin:

```bash
claude plugin marketplace add notwld/kakoi
```

```bash
claude plugin install kakoi@kakoi-modern-skills
```

Or inside a session: `/plugin marketplace add notwld/kakoi`, then `/plugin install kakoi@kakoi-modern-skills`.

Or copy the folder (see step 4 for the clone):

```bash
mkdir -p ~/.claude/skills && cp -R kakoi/skills/kakoi ~/.claude/skills/
```

Start a new session and run `/kakoi`, or just ask for the Kakoi theme.

### 3. Claude.ai and Claude Desktop

1. Build the zip from a clone (step 4):
   ```bash
   cd kakoi/skills && zip -r ../kakoi.zip kakoi
   ```
2. In Claude, open **Settings → Capabilities**, turn on **Code execution**, then under **Skills** choose **Upload skill** and pick `kakoi.zip`.
3. Ask Claude to "use the Kakoi skill" on your screens or code. The page loop needs a browser it can drive, so the full loop works best in Claude Code.

### 4. Copy by hand (Codex, Cursor, Copilot, Gemini CLI and others)

Clone once:

```bash
git clone https://github.com/notwld/kakoi.git
```

Then copy `skills/kakoi` to the folder your agent reads:

| Agent | Your user (all projects) | One project |
|---|---|---|
| Claude Code | `~/.claude/skills/kakoi` | `.claude/skills/kakoi` |
| OpenAI Codex CLI | `~/.codex/skills/kakoi` | `.agents/skills/kakoi` |
| Cursor | `~/.cursor/skills/kakoi` | `.cursor/skills/kakoi` |
| GitHub Copilot | `~/.copilot/skills/kakoi` | `.github/skills/kakoi` |
| Gemini CLI | `~/.gemini/skills/kakoi` | `.gemini/skills/kakoi` |
| OpenCode | `~/.config/opencode/skills/kakoi` | `.opencode/skills/kakoi` |
| Anything else | | `.agents/skills/kakoi` |

For example, for Codex:

```bash
mkdir -p ~/.codex/skills && cp -R kakoi/skills/kakoi ~/.codex/skills/
```

**Agents without skill support** (older Cursor rules, Windsurf rules, Cline, Aider): copy the folder into your project, then add one line to `AGENTS.md`, `.cursorrules`, `.windsurfrules` or `CONVENTIONS.md`:

```text
For any UI work, follow skills/kakoi/SKILL.md and the files it links to.
```

### 5. Any AI chat (no install)

Paste [`prompts/kakoi-prompt.json`](prompts/kakoi-prompt.json) into ChatGPT, Gemini, Claude, v0, Bolt, Lovable or any coding agent. It is the complete spec as one structured prompt; add one line such as "Apply this to my dashboard page" and your code.

### Requirements for the page loop

- **Python 3** for `scripts/pages.py` (the route ledger).
- **Your app running locally** (`pnpm dev` or similar).
- **A browser the agent can drive** for `scripts/audit.js`: Claude Code's built-in browser or Claude in Chrome, a Playwright or Chrome DevTools MCP server in other agents. Without one, the agent can still apply the standards from the docs; only the automatic audit is skipped.

## <img src="https://api.iconify.design/hugeicons/mouse-left-click-01.svg?color=%231F4FE0" width="22" align="top" /> Usage

```text
/kakoi
```

Or just ask in plain words, and the skill starts by itself:

- "Make every page of this app Kakoi and responsive. Work in a loop, miss no page."
- "Audit the settings pages at phone and tablet widths in the Kakoi theme."
- "Bring the Kakoi theme to this new Next.js project."
- For long unattended runs: `/loop /kakoi continue`

The ledger can also be driven by hand (paths shown for Claude Code; use your agent's skill folder):

```bash
python3 ~/.claude/skills/kakoi/scripts/pages.py init   --root ./frontend   # find every route
python3 ~/.claude/skills/kakoi/scripts/pages.py next   --root ./frontend   # the next page to do
python3 ~/.claude/skills/kakoi/scripts/pages.py mark "/dashboard" done --root ./frontend
python3 ~/.claude/skills/kakoi/scripts/pages.py status --root ./frontend   # progress
```

## <img src="https://api.iconify.design/hugeicons/repeat.svg?color=%231F4FE0" width="22" align="top" /> How the loop works

```mermaid
flowchart LR
    A[Read the router] --> B[Ledger of every page]
    B --> C{Next page?}
    C -- yes --> D[Open at 390 / 768 / 1024 / 1440]
    D --> E[Run the audit + screenshot]
    E --> F[Fix shared component first,<br/>then the page]
    F --> G{Clean at every width<br/>and in dark mode?}
    G -- no --> E
    G -- yes --> H[Mark done]
    H --> C
    C -- none left --> I[Final sweep:<br/>leftovers, typecheck, lint]
```

**What the audit checks** (`skills/kakoi/scripts/audit.js`, runs in the page, read-only):

| Check | Why |
|---|---|
| `font-not-satoshi`, `satoshi-not-loaded` | The theme has one typeface (`--font-ui`); one stray face breaks it |
| `page-horizontal-scroll`, `element-past-viewport` | No sideways page scroll at any width |
| `text-under-12px` / `text-under-13px` | Legibility floor on desktop and on phones and touch screens |
| `input-under-16px-on-phone` | Smaller inputs make iOS Safari zoom on focus |
| `tap-target-under-44px` | WCAG 2.5.5 and Apple HIG touch targets |
| `nowrap-text-overflowing` | Text spilling out of pills and cells |
| `legacy-lucide-icon` | One icon family (Hugeicons) per screen |
| `brand-name-without-logo` | Real logos, never plain-text brand names |
| `dialog-radius-below-kakoi` | Dialogs follow the Kakoi radius scale |
| `img-missing-alt` | Accessible images |

## <img src="https://api.iconify.design/hugeicons/palette.svg?color=%231F4FE0" width="22" align="top" /> The design system at a glance

**Colour** (Cobalt Paper)

| Role | Light | Dark |
|---|---|---|
| Canvas | ![](https://img.shields.io/badge/-%23F3F1EC-F3F1EC?style=flat-square) | ![](https://img.shields.io/badge/-%23111216-111216?style=flat-square) |
| Card / tile | ![](https://img.shields.io/badge/-%23FFFFFF-FFFFFF?style=flat-square) | ![](https://img.shields.io/badge/-%231A1C21-1A1C21?style=flat-square) |
| Text | ![](https://img.shields.io/badge/-%2316181D-16181D?style=flat-square) | ![](https://img.shields.io/badge/-%23F5F4F0-F5F4F0?style=flat-square) |
| Primary (actions, active nav, links, focus, chart-1) | ![](https://img.shields.io/badge/-%231F4FE0-1F4FE0?style=flat-square) | ![](https://img.shields.io/badge/-%2386A5FF-86A5FF?style=flat-square) |
| Ink (tooltips, value pills, dark tiles) | ![](https://img.shields.io/badge/-%2316181D-16181D?style=flat-square) | ![](https://img.shields.io/badge/-%23F5F4F0-F5F4F0?style=flat-square) |
| Success / Warning / Danger / Info | ![](https://img.shields.io/badge/-%2316A34A-16A34A?style=flat-square) ![](https://img.shields.io/badge/-%23D97706-D97706?style=flat-square) ![](https://img.shields.io/badge/-%23DC2626-DC2626?style=flat-square) ![](https://img.shields.io/badge/-%230369A1-0369A1?style=flat-square) | same hues, lifted |

**Radius**

| Element | Radius |
|---|---|
| Page panel | 28px (sm) · 32px (lg, `rounded-frame`) |
| Cards, tiles, dialogs | 28px (`rounded-tile`) · 24px on phones |
| Dropdowns, popovers, flyouts | 20px (`rounded-popup`) |
| Rows and cards inside a tile | about 18px (`rounded-inner`) |
| Inputs, menu items | `rounded-xl` (about 17px) |
| Buttons, tabs, chips, search | pill |

**Spacing**: one value, `--space` (12px), for padding in tiles, gaps between tiles, page edges and margins (`p-tile`, `gap-tile`, `mt-tile`).

**Presets**: `data-theme="vercel"` or `data-theme="tokyo"` on `<html>`, with `.dark` for the colour mode. No attribute is Default.

**Type** (Satoshi, `tabular-nums` for every figure)

| Role | Size / weight |
|---|---|
| Dashboard greeting | 28 → 32px · Medium · -0.035em |
| Page title | 25.6px · Medium · -0.03em |
| Card title | 20.8px · Medium · -0.03em |
| KPI value | 18 → 30px · Medium · -0.04em |
| Body | 16px phones · 15px from 768px |
| Labels / captions | 13px / 12px, never tighter tracking |

**Motion**: 150ms fades on every control, one 280ms entrance per page, smooth scrolling, and a crossfade when the theme changes. All of it stops under reduced motion.

**Breakpoints**

| Width | Behaviour |
|---|---|
| < 640 | Phone top bar, stacked page headers, bottom-sheet dialogs |
| < 768 or touch | 16px inputs, 13–14px small text, 44px targets |
| < 1024 | Top bar, floating dock, and the sidebar as a drawer |
| 1024–1499 | Dashboard scales down to fit small laptops |
| ≥ 2200 | Dashboard scales up for very wide monitors |

Everything above ships as one drop-in file: [`skills/kakoi/assets/kakoi-tokens.css`](skills/kakoi/assets/kakoi-tokens.css) (Tailwind v4).

## <img src="https://api.iconify.design/hugeicons/file-01.svg?color=%231F4FE0" width="22" align="top" /> The JSON prompt

[`prompts/kakoi-prompt.json`](prompts/kakoi-prompt.json) (v2.5) is the full spec in one structured prompt. It started as a universal "enterprise UI transformation" prompt and grew with everything that redesign shipped:

- `typography_system`, `color_system`, `border_radius_system`, `elevation_system`, `layout_system`
- `application_shell`, `data_tables`, `forms_and_workflows`, `overlays_and_feedback`, `data_visualization`
- `responsive_design` with check widths, phone, tablet and laptop rules
- `implementation_standard`: what was actually built, area by area
- `page_coverage_loop`: how to make sure no page is missed
- `review_feedback_lessons`: what reviewers rejected ("too AI", messy, text instead of logos, oversized charts)
- `known_leftovers_backlog`: the kinds of drift to hunt for

## <img src="https://api.iconify.design/hugeicons/folder-01.svg?color=%231F4FE0" width="22" align="top" /> Repository structure

```text
kakoi/
├── .claude-plugin/
│   ├── plugin.json              # Claude Code plugin manifest
│   ├── marketplace.json         # lets /plugin install this repo
│   └── icon.png
├── skills/kakoi/
│   ├── SKILL.md                 # the skill: standards + the page loop
│   ├── references/
│   │   ├── kakoi-rules.md       # one-page checklist
│   │   ├── standards-shell.md   # type, colour, spacing, shell, presets, breakpoints
│   │   ├── standards-components.md  # every component recipe with class strings
│   │   └── kakoi-prompt-v2.json # the full spec
│   ├── scripts/
│   │   ├── pages.py             # route discovery + progress ledger
│   │   └── audit.js             # in-browser audit, returns JSON
│   └── assets/
│       ├── kakoi-tokens.css     # drop-in Tailwind v4 tokens and presets
│       └── kakoi-charts.tsx     # charts for React, no library
├── demo/                        # Next.js app built with the skill
├── prompts/kakoi-prompt.json    # the JSON prompt for any AI tool
└── docs/screenshots/            # gallery
```

## <img src="https://api.iconify.design/hugeicons/rocket-01.svg?color=%231F4FE0" width="22" align="top" /> Roadmap

- [ ] More stacks: Vite + React Router, Remix, Nuxt, SvelteKit
- [ ] A shadcn registry so components install with one command
- [x] Theme presets (Vercel, Tokyo)
- [ ] More presets
- [ ] Visual regression snapshots per page in the ledger
- [ ] Eval suite for the skill (`claude plugin eval`)

Have an idea? [Open an issue](https://github.com/notwld/kakoi/issues/new/choose) or start a [discussion](https://github.com/notwld/kakoi/discussions).

## <img src="https://api.iconify.design/hugeicons/user-group.svg?color=%231F4FE0" width="22" align="top" /> Contributing

Contributions are very welcome: new component recipes, stack support, audit checks, screenshots, typo fixes. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started, and please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## <img src="https://api.iconify.design/hugeicons/award-01.svg?color=%231F4FE0" width="22" align="top" /> Credits

Kakoi stands on the work of these people and projects. Thank you.

| What | By | Licence | Used for |
|---|---|---|---|
| [Satoshi](https://www.fontshare.com/fonts/satoshi) | Indian Type Foundry, via Fontshare | [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl) | The default typeface. Loaded from Fontshare, not bundled here. |
| [Hugeicons](https://hugeicons.com) (free set) | Hugeicons | MIT ([`@hugeicons/core-free-icons`](https://www.npmjs.com/package/@hugeicons/core-free-icons)) | Icons in the theme, the screenshots and this README. |
| [Iconify](https://iconify.design) | Vjacheslav Trushkin and contributors | MIT | Serves the Hugeicons shown in this README. |
| [Tailwind CSS](https://tailwindcss.com) | Tailwind Labs | MIT | `kakoi-tokens.css` is written for Tailwind v4. |
| [shadcn/ui](https://ui.shadcn.com) | shadcn | MIT | Component structure the recipes build on. |
| [Base UI](https://base-ui.com) | MUI | MIT | Headless primitives under the shadcn components. |
| [Next.js](https://nextjs.org) | Vercel | MIT | The demo app; the page loop's route discovery targets the App Router. |
| [tweakcn](https://tweakcn.com) | tweakcn contributors | Apache-2.0 | Colours of the Vercel preset. |
| [Tokyo Night](https://github.com/tokyo-night/tokyo-night-vscode-theme) | enkia and contributors | MIT | Colours of the Tokyo preset. |
| [Geist](https://vercel.com/font) | Vercel | SIL OFL 1.1 | Typeface of the Vercel preset, loaded by the demo. |
| [EvilCharts](https://github.com/legions-developer/evilcharts) | EvilCharts contributors | MIT | A visual reference for the charts. No code is used. |
| [Puppeteer](https://pptr.dev) | Google | Apache-2.0 | Taking the screenshots. |
| [Shields.io](https://shields.io) | Shields.io contributors | CC0 | Badges at the top. |
| [Claude Code](https://claude.com/claude-code) | Anthropic | Anthropic terms | The plugin and skill format Kakoi ships in. |

All names, companies, people and numbers in the screenshots are fictional; any resemblance to real ones is a coincidence. Product, brand and company names mentioned in the docs (for example in the logo rules) are trademarks of their owners and are used only to describe compatibility.

## <img src="https://api.iconify.design/hugeicons/agreement-02.svg?color=%231F4FE0" width="22" align="top" /> License

[MIT](LICENSE) © 2026 notwld.

Third-party fonts, icons and tools keep their own licences; see [Credits](#-credits).

## <img src="https://api.iconify.design/hugeicons/github-01.svg?color=%231F4FE0" width="22" align="top" /> Author

**notwld** · [@notwld](https://github.com/notwld)

If Kakoi helps you ship a calmer, cleaner product, please ⭐ the repo. It helps others find it.
