# Foundations

This page covers the tokens and the rules for using them. Component styles use tier-2 (semantic) and
tier-3 (component) tokens only (see [AGENTS.md](../../AGENTS.md)). App code follows the same rule,
with one more: an app uses **tier-2 tokens only**. A component's tier-3 tokens (`--q-panel-*`,
`--q-top-bar-*` …) are declared in that component's stylesheet, which a production build includes
only where the component is imported; styled with them, your markup works in dev and breaks in
production. If you're writing a raw colour, size or duration, there is a token for it.

## Colour

### The ladder

The colours and their names come from the Hinzel press kit (the Signal brand).

| Job | Token | foundry | Use |
|---|---|---|---|
| Canvas | `--q-bg-canvas` | a breath darker than Paper (darker than the panel in dark themes) | behind the Sidebar and around the panel (AppShell reads it), and behind a sign-in page on the same frame |
| Ground | `--q-bg` | Paper #faf8f3 | the panel, fields, tables, overlays |
| Panel ground | `--q-bg-subtle` | Stone #ece9e3 | `Panel` surfaces, wells, user chat bubbles, ghost hovers |
| Inverse | `--q-bg-inverse` | Ink | primary buttons, tooltips, the selected pill tab |
| Heading ink | `--q-fg` | Ink #0b0b10 | titles, values, emphasis |
| Body ink | `--q-fg-body` | #26262e | paragraphs and default text |
| Secondary text | `--q-fg-muted` | Mute #55545c | metadata, help, labels, table secondary lines |
| Quiet text | `--q-fg-subtle` | | decoration only (fails AA, by design) |
| Divider | `--q-border` | | pane edges, the frame's hairline |
| Control edge | `--q-border-strong` | | field edges, dotted table row dividers |
| Accent | `--q-accent` | Cobalt #2f45d6 | links, focus, current, selected (below) |
| Brand | `--q-brand` | Ember #e0531a | the lantern in the logo and the helper, nothing else |

Grounds group; lines don't. A Stone panel needs no edge on Paper.

### Panel tints

`--q-tint-stone`, `--q-tint-lilac`, `--q-tint-peach`, `--q-tint-sky` and `--q-tint-mint` tell
sections apart. Set one with `Panel tint="lilac"`. A tint carries no meaning: status has its own
tokens. Don't use Peach or Sky to say "warning" or "allowed" by hand.

### Ink and Cobalt

Ink does the work: text, and the one primary button per view (`Button variant="primary"` is
`--q-bg-inverse` with `--q-fg-on-inverse`). The accent is Cobalt. It says "this is a link",
"this is where you are" and "this is selected". Components apply it; screens never pick an accent
token by hand except through the roles below.

| Role | What takes the accent | Token | Built into |
|---|---|---|---|
| Links | link text and its resting underline (solid on hover) | `--q-accent-fg`, `--q-accent-border` | `Link`, `EntityLink`, bare `<a>` in prose |
| Current place | the current nav item's icon, the current page and step | `--q-accent-fg`, `--q-accent` | `Sidebar`, `Pagination`, `StepIndicator` |
| Selected / checked | selected rows, checked controls, slider fill | `--q-accent-subtle`, `--q-accent-bg` | `Table`, `List`, `Checkbox`, `Radio`, `Switch`, `Slider` |
| Focus | the keyboard focus ring, focused field edges, text selection | `--q-focus-ring-color`, `--q-accent`, `--q-selection-bg` | every control |
| Progress | the filled part of a bar | `--q-accent` | `Progress` |
| Tinted surface | one highlighted thing: a "primary" badge | `--q-accent-subtle` | `Badge variant="primary"` |

- **Never** a primary button, a section, panel, page or banner background, or body text; never a
  second accent hue. Ink carries the text and the primary action; Paper, Stone and the tints carry
  the surfaces.
- **One primary per view.** If three buttons are Ink, two of them are secondary or ghost.
- **Contrast:** Cobalt is about 7:1 on Paper, so `--q-accent`, `--q-accent-fg` and `--q-accent-bg`
  are the same colour in foundry and all pass AA. foundry-dark lifts it to stay readable on Ink.
- **Ember is not an accent.** `--q-brand` colours the lantern only. Never use it for a link, a
  button or a status.

| Tier-2 accent token | Job |
|---|---|
| `--q-accent` | marks, rings, chart series 1 |
| `--q-accent-fg` | accent text and links |
| `--q-accent-bg` / `--q-accent-bg-hover` | accent fills (checked controls, slider fill) |
| `--q-fg-on-accent` | text on an accent fill |
| `--q-accent-subtle` / `--q-accent-subtle-hover` | tinted surface: selected, highlighted |
| `--q-accent-border` | tinted edge; the resting underline of a link |

They derive from `--q-accent`, so `QuietRoot accent` and a product theme that sets `--q-accent`
carry through.

**Charts are the exception.** In `Sparkline`, `LineChart`, `BarChart`, `DonutChart` and
`NarratedChart`, the accent is series 1, the data the user cares about. Comparison series step
through ink then greys (`--q-chart-series-1…5`). Labels, values and axes never take a series colour.

### Status: tokens, not hues

Status colour comes from the theme through
`--q-status-{info,success,warning,error}-{fg,mark,bg,border}` (`fg` = status text and icons ·
`mark` = the square mark · `bg` = a status surface · `border` = its edge). Components read them
through their own tier-3 tokens; see [DESIGN.md](../../DESIGN.md#status-colour).

In `foundry` the statuses are the brand's verdicts. Every status has a surface, so it reads without
its mark.

| Status | Look | Components |
|---|---|---|
| Info | Stone ground, muted icon and mark | `Alert variant="info"`, `Banner status="info"` |
| Success / allowed | Cobalt text and mark on Sky | `Alert variant="success"`, `Badge variant="success"`, `toast({ status: "success" })` |
| Warning / asks a person | Orange mark (`--q-status-warning-mark`), dark orange text on Peach | `Alert variant="warning"`, `Badge variant="warning"` |
| Error / blocked | red text and mark on a red tint with a red edge | `Alert variant="error"`, `Badge variant="error"`, `toast({ status: "error" })` (announced assertively), field `error` props |

Orange itself fails AA as text, so text uses `--q-status-warning-fg` and only marks use
`--q-status-warning-mark`.

A **product theme may give them other hues** (a green success) in its own
`@layer q.themes` block; that is the only place a status hue is ever set. Use the components'
`variant`/`status` props, style any custom status surface with `--q-status-*`, and never write a raw
`#16a34a`-style colour in a component or screen, even "just for this badge".

### Dark mode and product themes

- Themes are `[data-theme]` blocks: `foundry` (default) and `foundry-dark`, plus one per product.
  Set the theme app-wide with `<ThemeProvider>` (it writes `data-theme` on `<html>`), or for a
  subtree with `<QuietRoot theme>`. A QuietRoot without `theme` follows the enclosing ThemeProvider.
- A product theme lives in the **product's repo**: register it before the first render with
  `defineThemes({ acme: { label: "Acme", colorScheme: "light" } })` and style it in
  `@layer q.themes`. The full contract (must-set and may-set tokens, fonts, density, reduced motion)
  is [DESIGN.md → Product themes](../../DESIGN.md#product-themes).
- A product gets its identity from a **theme** (palette, accent, type, shape, density, per-component
  tokens), never from forking components. The rules on this page stay the same in every theme.
- `QuietRoot accent="…"` swaps the accent for a product; check `--q-accent-fg` still reaches 4.5:1.
- Check every screen in both `foundry` and `foundry-dark`. Never hard-code a light-only value.

### Contrast exceptions (kept on purpose)

`--q-fg-subtle` is below AA and is kept as designed, for text nobody needs to read (decorative
serials, dimmed future items). `--q-status-warning-mark` (Orange) is below AA as text and is for
marks only. Anything a user must read uses `--q-fg-muted` or darker.

## Type and spacing

Moved to their own pages: [typography.md](typography.md) (the eight roles, ink, hierarchy, measure)
and [spacing.md](spacing.md) (the scale, job tokens per density, what goes between what). Grid and
page layouts: [grid.md](grid.md), [layouts.md](layouts.md), [sections.md](sections.md).

## Shape and size

- **Concentric squircle corners.** Every `--q-radius-*` step scales inward from outer panes
  (`--q-radius-xl`, `24px`) through cards (`--q-radius-lg`, `17px`), fields/blocks
  (`--q-radius-md`, `16px`), controls (`--q-radius-pill`, `12px`), inner rows (`--q-radius-sm`,
  `11px`), down to marks (`--q-radius-xs`/`2xs`, `6px`). Browsers with `corner-shape: squircle`
  render continuous curves. Never write a raw radius.
- **Round only to be read:** radios, spinners, status dots, badge dots, and slider rails/thumbs
  take `--q-radius-round` and keep `corner-shape: round`.
- **Controls are dense.** Buttons, tags, badges, switches and segmented tabs are 32 high
  (`--q-control-sm`, `size="sm"`). Fields (`TextField`, `Select` …) are 36 (`--q-field-md`) with a
  `--q-border-strong` edge.
- **Grounds, not rules:** sections group with `Panel` surfaces (`--q-bg-subtle` or a tint, no
  edge) and spacing. Lines only in tables (an Ink rule under the head, dotted dividers between
  rows) and as the edge between two panes. No hairline between sections.

## Depth

- **Flat.** `--q-shadow-1` and `--q-shadow-2` are hairline edges, not blurs. The panel and the
  third pane sit on the canvas with `--q-shadow-1` and an inset of 8; the Sidebar's current item
  and a selected segment take the same edge.
- **Floating layers** (menus, popovers, dialogs, the palette, toasts) take `--q-shadow-float`: an
  Ink hairline and one soft shadow. Never on text. No glassmorphism. The only transparency is the
  dialog scrim (`--q-scrim`).

## Motion

- Hover and state changes take `--q-dur-hover` with `--q-ease-soft`. Enter takes `--q-dur-enter`,
  exit `--q-dur-exit`, expand `--q-dur-expand` (the third pane opening, the Sidebar collapsing).
- Slow, ease-out, **never a bounce or spring overshoot, no press shrink.** One moving thing per
  surface. Nothing scroll-triggered. No constant ambient motion in product UI.
- Reduced motion is handled by the tokens (durations drop to 0). Don't add your own
  `transition: 0.3s` that bypasses them.
- Use the shared motion utilities (`q-anim-*` with `data-state`, `q-collapse`) for open/close.
- In React, use the components that drive those utilities: `Presence` (enter and exit; the content
  stays mounted while it animates out), `Swap` (fades content in when its `swapKey` changes) and
  `Collapse` (expands by height, unmounts when closed). Don't write your own wrappers.
- For motion they don't cover, quiet exports the hooks: `usePresence(open, "--q-dur-exit")` keeps an
  element mounted for a token's duration, and `motionToken(el, name)` reads a duration or easing
  token for the Web Animations API.

## Density

`data-density` is spacing only; the look is the same in both.

| Mode | Where |
|---|---|
| `comfortable` (default) | dashboards, lists, detail pages, settings, chat |
| `compact` | dense tables, inspectors, admin consoles |

Pick one per surface. A compact table inside a comfortable page gets its own
`data-density="compact"` container; never mix inside one panel. `density="app"` and `"marketing"`
are deprecated aliases of `comfortable`.
