# Changelog

quiet follows [semver](https://semver.org). Releases are git tags `vX.Y.Z`; nothing is published to a registry.

## 2.4.0

### Changed

- Replaced `Newsreader` serif headings and `Geist Mono` labels with `Geist` Sans across
  `src/styles/tokens/_typography.scss`. `Geist Mono` stays on `--q-font-mono` for code, IDs, runs,
  traces, and logs.
- Dropped the `Newsreader` Google Font import from `src/styles/fonts.css`.
- Set three Geist variable weight stops (`450` body, `550` labels/KPIs, `600` headings) and
  stepped dark-mode weights down by `50` (`400` / `500` / `550`) in
  `src/styles/themes/_foundry-dark.scss` to compensate for optical bloom.
- Refined the product type scale (`26` page title, `22` h1/metric, `19` h2, `15` h3, `14` body,
  `11` labels), size-scaled heading tracking (`-0.028em` page title, `-0.022em` h2, `-0.015em` h3,
  `0` h4), and Geist leading (`1.05` display, `1.15` heading/snug, `1.2` tight, `1.35` compact,
  `1.5` body).
- Raised primary heading ink `--q-fg` in `src/styles/themes/_foundry.scss` from `--q-gray-700` to
  `--q-gray-800`.
- Aligned `PageHeader.scss`, `Panel.scss`, and `StatCard.scss` title and KPI tokens with the new
  Geist Sans hierarchy.

## 2.3.1

### Fixed

- Replaced raw `22px` and `18px` tier-3 radii in `ChatComposer.scss` and `ChatMessage.scss` with
  `var(--q-radius-xl)` and `var(--q-radius-lg)`.
- Replaced raw hex values on `--q-fg`, `--q-fg-body`, and `--q-bg-subtle` in
  `src/styles/themes/_foundry-dark.scss` with `var(--q-gray-800)`, `var(--q-gray-600)`, and
  `var(--q-gray-50)`.
- Kept circular elements truly round under `corner-shape: squircle` in `src/styles/base/_base.scss`,
  and updated `StatusDot.scss`, `Badge.scss`, and `Slider.scss` dots/rails/thumbs to use
  `--q-radius-round`.
- Synced `.storybook/theme.ts` with Original Soft colours and rounded chrome radii.
- Updated `DESIGN.md`, `AGENTS.md`, `docs/guidelines/foundations.md`, and
  `docs/guidelines/checklist.md` to reflect concentric squircles and the soft orange accent.

## 2.3.0

### Changed

- Concentric squircle corner scale (4B · True Soft) replaces the square `0` radii in
  `src/styles/tokens/_radius.scss`: `2xs: 6px`, `xs: 6px`, `sm: 11px`, `md: 16px`, `lg: 17px`,
  `xl: 24px`, `pill: 12px`, `round: 999px`.
- Added progressive `corner-shape: squircle` enhancement under `@supports (corner-shape: squircle)`
  scoped to `[data-quiet]` in `src/styles/base/_base.scss`.
- `AppShell` panel radius uses `--q-radius-xl` (`24px`); `ChatComposer` uses `22px`;
  `ChatMessage` user bubble uses `18px`.
- `foundry` light theme restores the Original Soft greys (`--q-fg: #3b3b42`, `--q-fg-body: #5b5b63`,
  `--q-gray-25: #fcfcfc`, `--q-gray-100: #eaeaed`, `--q-shadow-rgb: 27 27 31`) with the soft
  orange accent (`#e0531a`, text `#b84314`) and muted slate-blue success (`#4a6378`).
- `foundry-dark` pairs with Original Soft dark greys (`#121316` ground, `#18191d` subtle panel,
  `#e2e2e6` primary text) and lifted muted orange accent (`#e88456`).

## 2.2.1

### Fixed

- `CodeBlock`: inset the keyboard focus ring on the scrollable `<pre>` so `.q-code-block`'s
  `overflow: hidden` no longer clips it on left, right, or bottom; inherit bottom corner radii.
- `CodeBlock`: use `--q-bg-well` (4% ink wash) instead of opaque `--q-bg-subtle` so the block
  reads on Stone and tinted `Panel` grounds (`lilac`, `peach`, `sky`, `mint`) without a CSS
  override, matching `ChatProse` and `ChatSources`.
- `CodeBlock`: add `role="region"` to the focusable `<pre aria-label={label}>` so its accessible
  name is valid under ARIA (`aria-prohibited-attr`).

## 2.2.0

### Changed

- `foundry` light theme uses the Cool Whisper neutral ramp (`#fcfdfe` ground, `#f2f4f7` canvas,
  `#f0f2f5` Stone panels, `#e4e7ec` hairlines, `#d0d5dd` control edges, `#868b94` `--q-gray-400`,
  and `--q-shadow-rgb: 15 23 42`).
- `foundry-dark` theme uses the paired Whisper Dark neutral ramp (`#0b0d12` ground, `#07090d`
  canvas, `#151922` panels, `#232936` hairlines, `#343d4e` control edges, and `#f3f6fa` primary
  text).
- Storybook light and dark chrome in `.storybook/theme.ts` mirror the updated `foundry` and
  `foundry-dark` palettes.

## 2.1.0

### Added

- `ChatSubagents statusDisplay`: `"dot"` (the default, as before) or `"badge"`. With `"badge"` a
  row has no status dot; it shows the status word in a small `Badge` before the duration, on a
  completed row too. Running is `primary`, completed `success`, failed `error`, interrupted
  `warning` and waiting `secondary`. The title wraps; the badge and the duration stay on one line.
  In `variant="list"` that line sits above the title, so the title has the full width of a pane.

## 2.0.0

quiet takes the Signal brand, so an app looks like the Hinzel landing site: Paper and Ink, square
corners, Newsreader titles, Cobalt for what is allowed and Orange for what asks a person. The
layout rules (the inset shell, panes over drawers, density, grounds instead of rules) do not change.

### Migrating from 1.6

Vendored apps: `node ../quiet/scripts/quiet.mjs sync --ref v2.0.0`, then look at your screens in
a production build. Most apps need no code change; the look changes through the tokens.

| If your app uses | Do this |
|---|---|
| A product theme that sets `--q-molten-500` as its accent | Set `--q-accent`. `--q-molten-500` is now Ember, the lantern in the logo, and nothing else reads it |
| `--q-accent` or `--q-accent-fg` to mean a warning or an error | Use `--q-status-warning-fg`/`-mark` or `--q-status-error-fg`/`-mark`. The accent is Cobalt now and means allowed, a link, focus or selected |
| `--q-accent-bg` for a primary fill in app CSS | Use `--q-bg-inverse` with `--q-fg-on-inverse`. Primary buttons are Ink |
| `--q-radius-pill` or any radius step to draw a circle | Use `--q-radius-round`. Every other radius step is 0 |
| Fonts loaded by hand | `fonts.css` also loads Newsreader now. A theme with its own fonts sets `--q-font-display` too |
| A product theme with its own status colours | Set `--q-status-warning-mark` too if Orange does not suit it; the other marks follow your `-fg` |

### Added

- `Panel tint`: `lilac`, `peach`, `sky` or `mint` in place of the Stone ground. A tint tells
  sections apart and carries no meaning.
- Tokens: `--q-brand` (Ember), `--q-tint-stone|lilac|peach|sky|mint`, `--q-status-<status>-mark`
  (the colour of a status square), `--q-font-display`, `--q-font-heading`, `--q-radius-round`, and
  the palette steps `--q-cobalt-500`, `--q-orange-500`, `--q-orange-700`, `--q-red-600`,
  `--q-lilac-100`, `--q-peach-100`, `--q-sky-100`, `--q-mint-100`.
- A Foundations page, "Brand", that shows the palette, the tints, the verdict colours and the type.

### Changed

- **Colour.** The ground is Paper `#faf8f3`, text is Ink `#0b0b10`, panels are Stone `#ece9e3`.
  The accent is Cobalt `#2f45d6`: links, focus, current, selected and checked states. Primary
  buttons, the selected pill tab and the workspace mark are Ink.
- **Status.** Success is Cobalt on Sky, warning is Orange on Peach, error is red `#b3261e`. Parts
  that used the accent for a warning or an error (notices, cost and budget meters, failed tool
  calls and steps, the destructive button's hover) read the status tokens now.
- **Shape.** Every radius step is 0. Radios and spinners stay round. Status marks are squares and
  bar charts have square ends.
- **Type.** Page, panel, card, dialog and chart titles and metrics are Newsreader at weight 400.
  Labels are Geist Mono in sentence case. Weights are 400, 500 and 600. The page title is 28,
  section headings 22 and 18, panel and card titles 16; body stays 14.
- **Surfaces.** `--q-shadow-1` and `--q-shadow-2` are hairline edges. Floating layers take an Ink
  hairline and one soft shadow. Field edges are `--q-border-strong`. Tables have an Ink rule under
  the head and dotted row dividers.
- **Dark.** `foundry-dark` is Ink ground, Paper text and a lifted Cobalt `#9fb1ff`. The landing site
  has no dark mode, so this theme is quiet's own derivation.
- Storybook's own chrome uses the Signal colours.

### Removed

- The oklch "lava" steps for `--q-accent-fg`, `--q-accent-bg` and `--q-accent-bg-hover`. They are
  the accent itself now (hover is a darker mix), so a product accent must pass AA on its own.
- The foundry-only soft ink (`--q-fg` `#3b3b42`, `--q-fg-body` `#5b5b63`) and its near-white panel ground.

## 1.6.0

Chat parts and motion that apps were building for themselves, taken from how agentworks uses quiet.

### Added

- `ChatSubagents`: the subagents a turn started, as compact rows with a status, a type and a time.
  A row opens that subagent's transcript through `onOpen`; it does not expand. `variant="inline"`
  sits in a message under a foldable header with a count; `variant="list"` is the same rows for a
  pane. `current` marks the one that is open. Statuses: waiting, running, completed, failed,
  interrupted.
- `ChatSources` and `ChatCitation`: a numbered row of sources under a message, and the small
  numbered marker that points at one from the text. A source with `href` is a link.
- `ChatProse`: typography for the HTML a markdown renderer produces inside a message (headings,
  lists, task lists, quotes, tables that scroll inside themselves, inline code, links). quiet
  ships no parser; the app keeps its own.
- `ChatArtifact`: a file a turn produced, as a `row` with an Open action or a `card` with a
  thumbnail. `current` marks the one open in the pane.
- `Presence`, `Swap` and `Collapse` (layout): React components for the `q-anim-*` and
  `q-collapse` motion classes. `Presence` keeps its children mounted while they animate out,
  `Swap` fades content in when its key changes, `Collapse` expands and collapses height.
- `usePresence` and `motionToken` are exported. `usePresence` also takes a duration token name
  (`"--q-dur-expand"`) in place of milliseconds.
- `ToolCall` takes `action`: a control at the row's end, outside the toggle. It also takes `ref`
  and rest props now.
- `ChatComposer` takes `maxLength` (counted in code points, with a counter from 90% and
  `formatCount` for its text; over the limit Send and Enter are off), a `stop` node that
  replaces the built-in Stop button while `busy`, and an `onSubmit` that may return a promise or
  `false`: the text and attachments are kept when the send fails.
- A pattern screen, "Agent turn", that shows these parts in one assistant reply.

### Changed

- `ToolCall kind="thinking"` is a muted row with no ground. Its label reads "Thought for 12
  seconds" from `duration` once done ("Thinking" while running), and `output` shows as prose, not
  as a mono block. Tool rows look as before.
- `ToolCall` wraps its toggle in a new `.q-tool-call__row` element. App CSS that reached into
  `.q-tool-call` by child position may need a look.

## 1.5.2

### Fixed

- Keyboard focus draws one ring where it drew two or three. `Dropdown`, `DatePicker` and
  `MultiSelect` now take the field focus look (accent edge, soft halo) on Tab, as `TextField`
  does. `Slider`, `ElasticSlider`, `ConsensusSlider`, `RunScrubber`, `ProbabilityToggle` and
  `ThresholdHandles` keep only their own ring, and `BarChart` and `DonutChart` marks no longer
  get a box around them. The four agent sliders show the ring for keyboard focus only, not after
  a click.
- The focus ring is no longer cut off on a `Sidebar` item, a row of a bordered `List`, or a
  button in an attached `ButtonGroup`. It is drawn inside the element there.
- A control inside a `FormField` with `error` shows the error edge. `TextField`, `TextArea`,
  `Select`, `Dropdown`, `DatePicker`, `MultiSelect` and `Stepper` now read `aria-invalid`, which
  is what `FormField` sets; before, only the control's own `error` prop coloured the edge.
  `Stepper` gets `--q-stepper-border-invalid`.
- A `BarChart` tooltip opens beside the bar it describes, not on top of it. `ChartTooltip` takes
  `clear`: half the width of the mark at the anchor.
- A `Drawer` as wide as the viewport has square corners, so the scrim no longer shows through
  them on a phone.
- A loading `Table` row is as tall as a text row, so the table doesn't jump when the data lands.

### Removed

- The unused `of-fade` keyframes that `CommandPalette.scss` kept from the reference.

## 1.5.1

### Fixed

- An `AppShell` pane no longer makes the whole page scroll. Its body is now positioned, so
  absolutely positioned content inside it (such as `q-sr-only` text) clips and scrolls with the
  pane. Before, that content was positioned against the shell and stretched the document.
- A long code line in an assistant `ChatMessage` no longer widens the reply. The body's grid
  column is `minmax(0, 1fr)`, so the code block scrolls on its own and paragraphs keep wrapping.

## 1.5.0

### Added

- An `AppShell` pane takes `focusOnOpen`. Set it to `false` for a pane the screen opens on its
  own, such as on page load: focus stays where it is instead of moving into the pane. On a phone
  the pane is a modal sheet and still takes focus.

## 1.4.0

### Changed

- An `AppShell` pane with `width="wide"` takes 2/3 of the room beside the Sidebar instead of a
  fixed 600. While other panes are open it gives width back, so the screen keeps `mainMinWidth`.
  600 (`--q-app-shell-aside-width-wide`) is now its floor; below that, the older pane closes, as
  before.

## 1.3.1

### Fixed

- One Escape closes only the newest open layer. A `DropdownMenu` (or `Popover`, `Tooltip`…) open
  inside an `AppShell` pane or a `Dialog` closed both the menu and the pane. `useEscape` now runs
  only the most recently activated handler, skips a key that something already handled
  (`preventDefault`), and marks the key handled.

## 1.3.0

### Added

- `AppShell` takes `panes`: more than one right pane, side by side, left to right. Each pane has
  its own `id`, `title`, `open` and `onClose`. `width="wide"` is 600 (a document or a preview)
  next to the default 360. `head` replaces the title in the pane's head and keeps the close button.
  `flush` drops the body's padding. `railSidebar` holds the Sidebar at its rail while the pane is open.
- Escape closes the newest open pane first.
- When a newer pane doesn't fit beside the screen's `mainMinWidth` (default 400), `AppShell` calls
  `onClose` on the older panes. On a phone, one pane shows at a time, as a full-screen sheet.
- `SidebarProvider` takes `forceRail`: it holds the desktop Sidebar at its rail and hides its
  toggle. The person's own choice comes back when it ends.
- Token `--q-app-shell-aside-width-wide` (600px).

The single-pane props (`aside`, `asideOpen`, `onAsideClose`, `asideTitle`, `asideId`) keep working.

## 1.2.2

### Fixed

- `ChatThread`'s "Jump to latest" button has a solid fill and a float shadow. It was a secondary
  button with no fill at rest, so the messages showed through it.
- `ToolCall`'s status label ("Failed" or the time) keeps its width. A long summary squeezed it to
  one letter per line.

## 1.2.1

### Fixed

- `ToolCall` shrinks to its column. A long summary that never wraps, such as a URL, set the
  `ChatMessage` grid track to its full width and made the `ChatThread` scroll sideways.

## 1.2.0

### Changed

- `ChatMessage`'s Copy action is an icon button: a copy icon, then a check once copied. Its
  accessible name is unchanged ("Copy message", "Copied"); a failed copy is now named "Copy failed".

## 1.1.3

### Fixed

- `ChatThread`'s scroller is now the containing block for its children. Absolutely positioned
  `.q-sr-only` labels inside messages escaped the scroll clip and stretched the page's scroll
  container (the AppShell panel) by the full height of the history.

## 1.1.2

### Fixed

- Off-scale values quiet-audit flagged inside quiet (reported from saas-template): the Sidebar
  trigger's font size was an icon token (19px), now `--q-text-lg`; the AppShell pane's close button
  had the browser's default font size, now `--q-text-sm`; Panel actions were pulled by a computed
  −8.65px, now `--q-panel-actions-pull` (−8, on the space scale). Nothing moves visibly.

## 1.1.1

### Changed

- Prop values named after the old reference's palette get plain names; the old values still work as
  deprecated aliases: `Spinner tone` `"on-accent"` and `"accent"` (were `"paper"`, `"molten"`), `Tag tone`
  `"strong"` (was `"ink"`), `Sparkline tone` `"neutral"` (was `"ink"`). `Banner variant` is deprecated
  as a whole (one look); `"paper"` is accepted silently.
- Private tier-3 tokens renamed to match: `--q-spinner-on-accent-*`, `--q-spinner-accent-fg`,
  `--q-badge-dot-on-accent`, `--q-badge-dot-accent`, `--q-tag-strong-*`, `--q-sparkline-neutral`.
- Comments call the accent "the accent", not "molten" (the palette token `--q-molten-500` keeps its name).

## 1.1.0

### Added

- `Sidebar attention`: on a phone, the drawer's trigger shows a mark and adds the text to its name
  while something in the Sidebar needs a look (a `SidebarNotice`).
- `Sidebar collapsedKey`: remembers the collapsed rail across visits under a localStorage key.

### Fixed

- `LineChart` x-axis labels: all of them when they fit; otherwise an even step that ends on the last,
  so labels no longer drop unevenly (W3 and W6 of eight weeks went missing at 1280).
- `LineageChip` closes on Escape and returns focus to its trigger.
- The States pattern's stat skeletons are card-shaped (`rectangular`), not stretched pills.
- Guidelines: only table rows get faint dividers; lists set rows apart by space, as the app look
  has since the shell redesign. The Sections page shows a table for "Rows".

## 1.0.1

### Added

- `--q-bg-canvas`, the app's canvas as a tier-2 ground (AppShell reads it; foundry-dark sets it
  darker than the panel), so a page on the same frame without AppShell, such as a sign-in, matches.

### Changed

- The Sign-in layout (docs/guidelines/layouts.md) is the split frame: the canvas half carries the
  product, the form sits on an inset white panel. Patterns/Agentworks "Sign in" shows it.
- The Guidelines stories (Spacing, Typography, Grid, Layouts, Sections) are rebuilt in the one look:
  PageHeader and Panels, sentence case, no rules; Layouts draws all eleven in the current frame.

## 1.0.0

quiet's own: one look everywhere (an inset three-pane shell with a push inspector, soft ink, the
lava accent, grounds instead of rules, Geist in sentence case, dense pill controls, panes over
drawers), and no tie to the Claude Design reference.

### Migrating from 0.9

Vendored apps: `node ../quiet/scripts/quiet.mjs sync --ref v1.0.0`, then typecheck and look at
your screens in a production build (`npx quiet check` must pass).

| If your app uses | Do this |
|---|---|
| `QuietRoot density="app"` or `"marketing"` | Drop it (`comfortable` is the default) or pass `"compact"` |
| `--ink`, `--paper`, `--molten` and other reference names | Use the `--q-*` tokens (`--q-fg`, `--q-bg`, `--q-accent`…) |
| `Headline accent`/`moltenAccent`, `Card accent`, `EmptyState accent`, `Dialog accent` | Put the words in the title |
| `Text italic`, `Drawer accent`, `Banner variant="outline"` | Still accepted, do nothing, warn in dev; remove them |
| `Banner variant="ink"` | Use the default Banner |
| `Icon glyph` or a unicode mark in your markup | `Icon name="…"` (`ICONS` lists the set); `glyph` still renders text for now |
| `APP_ICONS`, `AppIconName` | `ICONS`, `IconName` (the old names are aliases) |
| `ApprovalConsequence.glyph` | `icon`, a stroke-icon name |
| `EmptyState` without `icon` | It no longer draws a default `/`; pass `icon="search"` or another name |
| `Tabs` with no `variant` | Now segmented (`enclosed`); pass `variant="line"` to keep the underline |
| `StepIndicator` with no `numerals` | Now arabic; pass `numerals="roman"` to keep roman |
| `StatCard` with no `variant` | Now `filled`; pass `variant="outlined"` to keep the frame |
| `List bordered`, `EmptyState bordered` | Now a ground, not a frame: check the screens |
| A page-wide `Banner` on every page | `ShellNotice` (urgent), `SidebarNotice` (nudge) or `NoticeChip` (this page) |
| A component's private `--q-<component>-*` tokens in app CSS | Render the component, or use tier-2 tokens; several tier-3 tokens were renamed or removed (below) |

### Added

- **Notices in the shell**, placed by urgency: `ShellNotice` (an urgent workspace-wide condition,
  one line on the canvas above the panel, through the new `AppShell notice` prop), `SidebarNotice`
  (a slow account nudge at the Sidebar's foot, an icon with a mark in the rail) and `NoticeChip` (a
  condition on this page, a pill in the TopBar that opens the third pane). Stories: App/Notices,
  Patterns/App shell "With notices".
- **`DropdownMenu` single choice:** `{ group, radio: true }` (or `radio` on an item) makes items
  `menuitemradio` with `aria-checked` and a trailing accent check on the `checked` one. Enter or a
  click picks and closes, Space picks and keeps the menu open. Story: Extensions/DropdownMenu
  "Single choice".
- Tier-2 grounds `--q-bg-hover` (a soft wash for hovers on any ground), `--q-bg-subtle-hover` (the
  warm ground, hovered) and `--q-bg-well` (a resting track or chip ground that shows on white and on
  a `Panel`). Components use them instead of their own `color-mix` washes.

### Changed

- **Navigation, feedback and overlays in the one look.** Every glyph (×, ✓, ←, →, «, », …, ↵, ≡, ▾)
  is a stroke `Icon`; labels are sans sentence case on the label role (no mono caps). Menus,
  popovers, dialogs, the command palette, toasts and drawers float on `--q-shadow-float` with no
  border; ruled headers and footers (Dialog actions, Drawer, CommandPalette, DropdownMenu header and
  caption, Sidebar footer) became space or a `--q-bg-subtle` ground.
- **One close button and one status icon** for Alert, Banner, Dialog, Toast, Popover and Drawer
  (info, check, warning in `--q-status-*-fg`, no ring).
- **`Sidebar`** takes AppShell's current item as its default: a raised white pill
  (`--q-shadow-1`) in ink with an accent icon, and a soft ink veil on hover. Its default ground is
  `--q-bg-subtle`; the toggle and trigger lose their borders. AppShell no longer overrides the
  Sidebar's item tokens (`--q-app-shell-nav-fg-current`, `-icon-fg-current` and `-shadow-current`
  are gone).
- **`Tabs`** default to `enclosed`, now the segmented surface: pill track on `--q-bg-subtle`, the
  selected tab a raised white chip, 32 high. `line` and `pill` still work (`pill` loses its border).
- **`StepIndicator`** defaults to arabic numerals (`numerals="roman"` still works), no zero padding.
- **`Pagination`** numbers are sans and not zero-padded; ghost hover is ink, not accent.
- **`Dialog`**: a 17px title, a bare status icon, no ruled footer, 24 padding. **`Banner`** sits on
  its status ground (`--q-status-*-bg`). **`Toast`** meta, **`Tooltip`** and **`Progress`** labels are
  sans sentence case.
- **`Icon` draws quiet's stroke set** (the one `AppIcon` used) instead of unicode glyphs, sized in
  em as before. The set moves to `src/components/core/icons.ts` and gains arrow-right, arrow-up,
  arrow-down, arrow-up-right, arrow-down-right, chevron-up, chevron-left, chevrons-left,
  chevrons-right, minus, dot, info, warning, copy, undo, upload, calendar, slash, enter and command.
  The old glyph names expand, first, last, prev and next resolve to their stroke icons. New exports:
  `ICONS`, `IconName`, `ICON_ALIASES`, `Icon.names`.
- `AppIcon` stays (a bare `<svg>` sized in px); `APP_ICONS` and `AppIconName` are deprecated aliases
  of `ICONS` and `IconName`.
- **Core and forms in the one look.** Unicode marks are stroke `Icon`s: the `Button arrow`, the
  `Tag` remove button, `Link external`, `Avatar`'s empty state (user), `Select`, `Dropdown` and
  `MultiSelect` chevrons, `Checkbox` and `MultiSelect` check/minus marks, `Dropdown`'s selected
  check, `DatePicker` month arrows and a calendar icon (replacing the day badge), `Stepper`
  minus/plus, `FileUpload` upload/check/close and `FormHint`'s info/warning/check.
- **No mono caps:** `Tag`, `Spinner` and `StatusDot` labels, `Avatar` initials, `Radio` and `Slider`
  labels, `DatePicker` weekdays and footer, `MultiSelect` pills and footer, `FileUpload` labels and
  meta, `TextArea`'s counter and every inline error read the label or hint role (sans, sentence case).
  `StatusDot` defaults its label to "Live", "Prototype", "Archived". `Text mono` is Geist Mono as
  written (12px, no caps or tracking), for code and IDs.
- **`Button variant="ghost"`** is padded like the other variants and hovers to a soft grey wash
  (no accent text on hover).
- **`Tag`** is a 24px sans pill (20 for `sm`) on a soft grey ground, no edge; selected is the accent
  tint with accent text (was an ink fill). `ButtonGroup attached` uses a soft grey edge, not ink.
- **Fields are dense pills:** `TextField`, `Select`, `Dropdown`, `MultiSelect`, `DatePicker` and
  `Stepper` take `--q-radius-pill` and the field heights (36 md; `Stepper` md was 32), with 14px
  text (was 15). `TextArea` stays a rounded rect (`--q-radius-md`).
- **Accent, not ink:** open and focus edges (`Dropdown`, `MultiSelect`, `DatePicker`, `TextArea`,
  `Stepper`), checked edges (`Checkbox`, `Radio`, `Switch`), `MultiSelect`'s checkboxes, the selected
  `DatePicker` day, `Slider`'s fill and focus ring, `FileUpload`'s progress. Invalid edges and errors
  read `--q-status-error-fg`. `Text color="primary"` is `--q-accent-fg`; warning/error read status.
- `Dropdown`, `MultiSelect` and `DatePicker` popups float on `--q-shadow-float` with no border;
  `MultiSelect`'s footer and `DatePicker`'s footer drop their rules.
- `Skeleton` is a soft grey wash that shows on white and on a `Panel`.
- **Display, data and layout in the one look.** `Accordion`: a chevron icon, a 14px title, rows set
  apart by space and faint dividers (no ink top rule), a soft hover ground. `Card`: a
  `--q-bg-subtle` ground instead of a border, no footer rule, the ground deepens on hover.
  `StatCard`: `filled` (on a ground) is the default; deltas are neutral, direction by an arrow icon
  and words in the ink, never green/red or accent; sans meta. `Table`: sort, check, minus and
  expand marks are stroke icons; the expand chevron turns; `bordered` is an outer frame only, with
  no vertical rules. `EmptyState`: `icon` takes an icon name (`icon="search"`) or a node, on a round
  ground; no default icon; `bordered` sets it on a ground instead of a dashed frame. `List`: the
  arrow is an icon, trailing text is a sans label, `bordered` is a ground. `DataGrid`: a field-height
  search with a search icon and a focus ring, a 14px title. `AspectRatio`: a sentence-case label
  ("Video · 1.78") on a ground, no dashed border.
- **future, charts, chat, app: one-look sweep.** Labels, captions, timestamps, durations and chart
  axes drop mono caps for the label role (`--q-font-label`, `--q-text-label`, `--q-case-label`); mono
  stays for code, IDs and lineage table names. Unicode marks become `Icon` (Approval, HoldButton,
  DraftDiff, StreamingTable, LineageChip, UndoRiver, IntentBar, Attachment, ChatComposer, ChatThread,
  ToolCall, EntityLink, PageHeader back, DescriptionList copy, Transcript). Accent text reads
  `--q-accent-fg` (ElasticSlider over value, ConsensusSlider agent mark, NarratedChart index).
  Grounds instead of rules: Approval, ToolCall, CodeBlock and Transcript session heads sit on
  `--q-bg-subtle` with no border; ScopeGrant loses its footer rule. Chart tooltips and the
  DoubtMarker bubble float on `--q-shadow-float` with no border. Text that leaned on CSS uppercase is
  now sentence case ("Hold", "Just now", "Low"/"High", "Failed").
- `--q-status-warning-fg` and `--q-status-error-fg` are `--q-accent-fg` (AA as text) instead of the
  raw accent (3.87:1).
- The segmented `Tabs` track is `--q-bg-well`, so it shows on a `Panel` as well as on white.
- Dismissing an `Alert` moves focus to the next control instead of dropping it on the page
  (`focusNeighbour` in `src/a11y/hooks.ts`).

### Deprecated

- `Text italic` does nothing (quiet has no italics) and warns once in development.
- `Banner variant="outline"`: renders as the default and warns once in development; drop the prop.
- `Drawer accent`: renders as plain text after the title (no italic); put it in `title`.
- `Icon glyph`: a text fallback for one release. `Icon.glyphs` is removed.

### Removed

- **The Claude Design reference mirror** (`docs/reference/`), `scripts/serve-reference.py` and
  `tokens/_reference-compat.scss` (the `--ink`, `--paper`, `--molten`… names for pasted Claude Design
  code). The git tag `reference-archive` keeps them.
- `QuietRoot density="app"` and `"marketing"`: use `"comfortable"` (the default) or `"compact"`.
- `fonts.css` no longer loads Inter Tight and JetBrains Mono; it loads Geist and Geist Mono only.

- `Headline accent` and `moltenAccent` (nothing used them). `lead` and `after` remain.
- `Card accent` and `EmptyState accent` (the italic phrase after the title): no app used them.
- `EmptyState`'s default `/` glyph: pass `icon` for one.
- Private tier-3 tokens renamed or removed with this: `--q-consensus-slider-mono-*` and
  `--q-receipt-mono-*` become `-meta-*`; `--q-tool-call-border(-hover)` becomes `--q-tool-call-bg(-hover)`;
  `--q-code-block-border`, `--q-approval-border`, `--q-scope-grant-border`, `--q-chart-tooltip-border`,
  `--q-doubt-marker-bubble-border`, `--q-transcript-session-border`, `--q-transcript-session-bg`,
  `--q-transcript-head-divider` and `--q-transcript-head-bg-open` are gone.
- `ApprovalConsequence.glyph` (no app used it): pass `icon`, a stroke-icon name, instead.
- `Dialog accent` (the italic phrase after the title); nothing used it.
- `Banner variant="ink"`; nothing used it. Banner's `--q-banner-ink-*`, `--q-banner-outline-border`
  and ring/glyph tokens, Alert's `-ring`/`-glyph` tokens and Toast's glyph and border tokens are gone.

## 0.9.1

Guidance only: no component or token changes. Re-sync to get the new `quiet` plugin and guidelines.

### Changed

- **Guidelines** (`docs/guidelines/`) rewritten for the one look and the app shell (an inset
  three-pane shell with a push inspector): the ten rules, `layouts.md`'s App shell, `typography.md`,
  `foundations.md` and a checklist with a Frame section and a production-build check. New
  `coverage-gaps.md` lists what has no standard yet.
- **`quiet` plugin:** `quiet-app` names a mode (Build, Change, Review, Copy), routes to the
  guidelines by task, carries the AppShell wiring and warns against styling app markup with a
  component's `--q-<component>-*` tokens. `quiet-screen-reviewer` reviews a production build.
- **quiet's own skills and agents** follow the one look; `sync-from-claude-design` is removed.
- `npm run new` accepts every group.

### Added

- `scripts/check-docs.mjs` (in `npm run lint`): every token and component the guidelines, README,
  DESIGN.md, skills and agents name must exist.

## 0.9.0

### Added

- **Refs and rest props** on every core and forms component: a React 19 `ref` prop, and `id`,
  `aria-*`, `data-testid` and handlers on the root (form widgets: on the focusable control).
- **Form libraries.** Checkbox, Switch, Radio, Slider, Stepper, Dropdown, DatePicker and MultiSelect
  take `onBlur`/`onFocus` (fired when focus leaves the whole widget) and a focusable ref, so they
  work with react-hook-form's `Controller`. Stepper gains `name`, `form` and `required`.
- `FormField` names every quiet control (`aria-labelledby` for ARIA widgets), and TextField, TextArea
  and Select merge a passed `aria-describedby`.
- `FileUpload`: controlled `files`, plus `name`, `form` and `required` for native form submit.
  Row ids are now strings for rows it creates.
- `DropdownMenu`: `open`, `defaultOpen` and `onOpenChange`.
- `Stack`: `directionSm`/`directionMd`, following the Grid's breakpoint or measuring its parent.

### Fixed

- A selectable, removable `Tag` no longer nests a button in a button.

### Removed (breaking)

The old shell and editorial parts are gone, with no deprecation period. Replace them before you
re-sync:

| Removed | Use instead |
|---|---|
| `NavBar` | `TopBar` inside `AppShell` |
| `PageShell`, `Container` | `AppShell` (its panel pads the page), with `Grid`/`Col`/`Stack` for columns |
| `PageHero` | `PageHeader` |
| `SectionHeader` | a titled `Panel` (`variant="plain"` for a bare section) |
| `Eyebrow` | `PageHeader eyebrow` |
| `Rule` | spacing, or a plain `<hr>` |
| `Stat` | `StatCard` |
| `ProcessStep` | `StepIndicator` |
| `ArrowLink` | `Link` |
| `Input` | `TextField` (in a `FormField`) |
| `FilterTabs` | `Tabs variant="enclosed"` (takes a `count` per tab) |
| `Wordmark` | the `WorkspaceSwitcher` mark |
| `GridOverlay` | none |

- The Catalog story (the Claude Design reference copied as-is) is gone. `npm run gen` now exports
  every component by scanning `src/components/`, instead of reading the reference's file list.
- `BudgetLeash` and `ScopeGrant` pick their preset with segmented `Tabs`.
- The guidelines no longer describe a marketing look or a public-site frame.

## 0.8.1

### Added

- **Collapsible app sidebar.** In an `AppShell`, the `TopBar` leads with a sidebar toggle on desktop
  that collapses the Sidebar to its icon rail (and back); on a phone the same spot still opens the
  drawer. `SidebarTrigger rail` opts any trigger into the desktop toggle.
- `Sidebar` `header`/`footer` accept a function `(collapsed) => node`, which stays in the collapsed
  rail; a plain node is still hidden there. `WorkspaceSwitcher` and `AccountMenu` take `collapsed`:
  the mark or avatar alone, their menu opening beside the rail.

### Changed

- A collapsed Sidebar's items are squares around the icon.

## 0.8.0

quiet starts becoming its own design system: one look everywhere (the former app look), no
editorial "marketing" look. Plan: docs/plans/2026-10-12-one-look.md (this release is phases 1–2).

### Added

- **App shell** (`src/components/app/`): `AppShell` (Sidebar on a canvas, the screen an inset
  raised panel, an optional third pane beside it on desktop and full screen on a phone), `TopBar`,
  `WorkspaceSwitcher`, `AccountMenu`, and `AppIcon` with quiet's own stroke icon set (`icons.ts`).
- `--q-shadow-float` for floating layers; `scripts/check-one-look.mjs` in `npm run lint`.

### Changed

- **One look.** Every component renders what was the app look: Geist and Geist Mono, sentence-case
  sans labels and hints, the app type scale and spacing, accent as the brand colour (links, primary
  action, current and selected states, focus).
- **Colour.** Softer ink (headings `#3b3b42`, body `#5b5b63`); the "lava" accent steps keep molten
  saturated instead of mixing it with black (fill `#db3a00`, text `#d23300`); panels `#fcfbfb`
  without an edge; warning and error surfaces a 3% accent tint; `--q-bg-inverse` is the soft ink.
- **Dense sizes.** `--q-control-md` 32px, `--q-control-lg` 36px, fields 32/36/40px, `--q-h-topbar`
  44px.
- Lists drop their row and label rules; Panel header actions centre on the title line.
- Patterns run on `AppShell`; Assistant's changes and Notifications open as panes; Billing is
  rebuilt on PageHeader and Panels.

### Deprecated

- `QuietRoot density="app"` and `"marketing"`: both mean `"comfortable"` and warn once. Density is
  spacing only: `"comfortable"` (default) or `"compact"`. Drop the prop, or pass `"compact"`.

### Removed

- The two-look plumbing: `styles/_app.scss` (`app.look` / `app.reset` / `app.rules`),
  `scripts/check-app-look.mjs`, and `themes/_foundry-status.scss`.
- Pixel parity with the Optimus reference no longer holds: the catalog renders the one look.

### Fixed

- A scoped product theme's `--q-font-sans` and `--q-text-*` reach labels, hints and headings, and
  its panels use its own 50 step (they inherited foundry's near-white).

## 0.7.1

### Docs

- The `quiet-app` skill and the README say how box sizing works on quiet: an app's own classed
  elements are `border-box`, quiet's components keep `content-box` even with an app `className`, so
  an app class that sizes a quiet component and gives it padding or a border (or sits on a padded
  one, like Card) sets `box-sizing: border-box` itself.

## 0.7.0

### Added

- **A modern reset** (`src/styles/base/_reset.scss`, in `q.base`, scoped to `[data-quiet]`, all
  `:where()`). It replaces the reset every app copied into its own `index.css`:
  - no default margins;
  - unstyled lists;
  - block, fluid media (`img`, `picture`, `video`, `canvas`, `svg`);
  - `overflow-wrap: break-word`, `text-wrap: balance` on headings and `pretty` on text;
  - `border-collapse` on tables, a bare `dialog`, and pointer cursors on buttons, `summary`,
    `label[for]` and `select`;
  - `scroll-margin` on `:target`;
  - on an `<html data-quiet>` document: `text-size-adjust: none`, `interpolate-size: allow-keywords`
    (motion allowed only) and a full-height body.

  `border-box` sizing and font/colour inheritance on form controls reach only the app's own classed
  elements. quiet's components (any `q-*` class) keep the reference's content-box and control type,
  so the catalog stays pixel-identical. The apps' old global `border-box` had been shrinking quiet
  components: icons in Alert, Banner, StatCard, EmptyState and FileUpload by 2px, Skeleton by 46px,
  Accordion content by 36px, the DataGrid search by 26px, plus Table cells and FormHint glyphs.
- **`quiet sync --ref <tag|branch|commit>`** (default `HEAD`). sync reads quiet as committed at that
  ref with `git archive`, never the working tree, so uncommitted edits in a quiet checkout can't
  reach an app. The manifest records `ref` and the exact `commit` (`dirty` is gone). sync warns
  when the commit isn't on `origin/main`, and refuses refs from before the 0.6.0 plugin layout.

## 0.6.0

### Changed

- **quiet's Claude assets ship as a plugin.** `claude/` is now a Claude Code plugin (skill
  `quiet:quiet-app`, agent `quiet:quiet-screen-reviewer`, the `quiet-guard` hooks in
  `hooks/hooks.json`). `quiet sync` places it at `.claude/skills/quiet/` in the project root, where
  Claude Code loads it as a skills-directory plugin, instead of copying files into `.claude/skills/`
  and `.claude/agents/qa/` and editing `settings.json`. It no longer goes into `vendor/quiet` either.
  An app's agents still preload `skills: [quiet-app]`. The guard finds the vendored copy by its
  `quiet.manifest.json`, and also blocks edits to the plugin. Upgrading: sync removes the old
  skill and agent; remove the `quiet-guard` entries from `.claude/settings.json` (sync warns, `quiet
  check` fails until you do).
- `quiet check` hashes dotfiles too (the plugin's `.claude-plugin/plugin.json`).

### Fixed

- The `quiet-app` skill points at `src/components/…` for props in a vendored copy, which has no `dist/`.
- The Stylelint custom-property message printed the name with four dashes (`----name`).

## 0.5.0

### Added

- **Product type scale under `density="app"` and `"compact"`.** Headings, metrics, labels and the
  molten period now read tier-2 role tokens (`--q-text-heading-1…4`, `--q-text-metric`,
  `--q-text-intro`, `--q-weight-heading`, `--q-font-label`, `--q-text-label`, `--q-weight-label`,
  `--q-tracking-label`, `--q-case-label`, `--q-period-display`, `--q-space-hero-top/bottom`). Their
  defaults are the reference's values, so the marketing density and the parity catalog are
  unchanged. App density retunes them: PageHero md title 19/600 with no period, SectionHeader sm
  and Card titles 15/600, StatCard values 24/600, and labels (Label, field labels, table heads,
  tabs, breadcrumbs, sidebar groups, Eyebrow, Card/Stat/StatCard/List/EmptyState/Dialog/Drawer
  labels) in 12/500 sans sentence case instead of 11 mono caps; form hints (`--q-font-hint`,
  `--q-text-hint`, `--q-tracking-hint`, `--q-hint-leading`) in 12 sans instead of 11 mono. Tag, StatusDot and `Text mono`
  stay mono. `Text heading` sizes through the same roles when no `size` is passed. Pattern stories
  now set density on the themed root (`parameters.density`), as an app does.

## 0.4.3

### Fixed

- **Cascade-layer order in code-split production builds.** Apps compile quiet's source, so each
  component's `.tsx` imports its own `.scss`. A code-split `vite build` puts the components that
  routes share into their own CSS chunks (`Button-*.css`, `Stack-*.css` …) and links them before
  the entry CSS. Those chunks named `q.tokens` and then `q.components` first. Layers rank by
  first appearance, so the order became `q.tokens, q.components, q.themes, q.base, q.utilities`,
  and base and theme rules beat component rules. A primary link Button, for one, took the base
  `a` colour (`--q-fg`) and rendered its text in the background colour. Dev mode never showed
  it. Every component stylesheet now opens with the full order statement from a new
  `src/styles/_layers.scss` (`@use "../../styles/layers";`), and so does `index.scss`, so the order
  holds whichever quiet stylesheet loads first. A repeated statement never reorders, and
  lightningcss keeps its order when it minifies. Apps can drop the inline
  `<style>@layer q.tokens, q.themes, q.base, q.components, q.utilities;</style>` workaround from
  `index.html`.

### Added

- `scripts/check-layers.mjs` (in `npm run lint`) compiles `index.scss` and every component
  stylesheet and fails if one doesn't open with the order statement. `npm run new` scaffolds
  the `@use`.
- `tests/layer-order-build.spec.ts` builds a minified, code-split fixture app with Vite. It checks
  that every CSS chunk names the layers in order, and that a primary link Button inside
  `[data-quiet]` keeps `--q-button-primary-fg` as its text colour.

### Changed

- The README no longer documents running quiet next to another design system. Its `@import`
  recipe was wrong: Sass hoists `@import` above the `@layer` statement. A short note on where
  quiet's styles apply (`[data-quiet]`, the cascade layers) replaces the section.

## 0.4.2

### Fixed

- **Table / DataGrid / StreamingTable:** a sr-only header no longer escapes the horizontal scroll
  container. A column whose header is a visually hidden label (`<span className="q-sr-only">`,
  e.g. an "Actions" column) is `position: absolute`. `.q-table` scrolls with `overflow-x: auto`
  but is `position: static`, so it isn't that label's containing block. The label sat at its
  column's x outside the scroll box and widened the page: at a 390px viewport the whole page
  scrolled sideways by 650–900px. A `.q-sr-only` inside `.q-table` is now pinned to the inline
  start (`inset-inline-start: 0`), so it can't land past the viewport. `.q-table` stays static:
  making it `position: relative` changes how the table is rasterized and breaks pixel parity
  with the reference. Apps can drop the `position: relative` className workaround if their
  hidden labels use `.q-sr-only`.
- **Focus trap (Sidebar drawer, Drawer, Dialog):** focus now returns to the trigger after a
  fast first click on the scrim. Under load, that click could land after the modal was committed
  but before its effects ran, so the trap saved `<body>` as the element to restore.
  `useFocusTrap` and `useModalBackground` (and Dialog's copy) now run as layout effects, so the
  trap and `inert` are in place before the browser can paint or dispatch input.
- **`quiet sync`** edits only the `hooks` in an app's `.claude/settings.json` and leaves the rest
  byte-for-byte. It used to re-serialize the whole file, reflowing unrelated lines on every
  sync. If the spliced result doesn't parse back to the intended settings, sync leaves the
  file alone and says to add the hooks by hand.

### Changed

- Biome no longer scans Claude Code isolation worktrees (`.claude/worktrees/`) inside the repo.
  Their nested `biome.json` failed the whole lint.

## 0.4.1

### Fixed

- **HonestButton** typed its reset timer as `number`. That fails to compile in an app with
  `@types/node`, where `setTimeout` returns `NodeJS.Timeout`, which is most vendored apps. It's
  now `ReturnType<typeof setTimeout>`.

### Added

- `npm run typecheck` also checks `src/` with Node types (`tsconfig.app-compat.json`), so the
  source keeps compiling in apps both with and without `@types/node`.

### Upgrading from 0.3.0 (missing from 0.4.0's notes)

- **Table and DataGrid columns declared on their own** need the row type now:
  `const columns: TableProps<APIKey>["columns"] = …`, not `TableProps["columns"]`. Without the
  argument the rows default to `Record<string, unknown>`, which an `interface` row type doesn't
  satisfy, so `data` and `render` no longer type-check. With it, `render` is checked against
  the real row. Columns written inline in `<Table columns={…}>` infer the row type and need
  nothing.

## 0.4.0

The headline: apps **vendor** quiet instead of installing it, and token names are checked
everywhere. Every component is now TypeScript.

### Upgrading from 0.3.0

- **Install:** in the app, run `node <quiet>/scripts/quiet.mjs sync` (with quiet checked out at
  `v0.4.0`), then replace the `git+…#v0.3.0` dependency with `"@optimusfoundry/quiet":
  "file:./vendor/quiet"`. Imports don't change. Installing from the git tag still works.
- **Stricter prop types:** rest props are the real HTML attributes, so a misspelled or unknown prop
  on Button, Link, Spinner, TextField, TextArea or HoldButton is now a type error.
- **The agent skill moved** from `skills/quiet-app` to `claude/skills/quiet-app`. `sync` places it in
  `.claude/skills/` for you.
- **Lint:** `@optimusfoundry/quiet/stylelint` (`quiet/known-tokens`) and the
  `@optimusfoundry/quiet/stylelint/config` preset are new. Turning them on may flag existing
  misspelled or invented `--q-*` names and raw values.

### Added

- **Vendoring:** `node <quiet>/scripts/quiet.mjs sync` copies quiet's source into an app's
  `vendor/quiet`, replacing it on every update. Its `package.json` exports the source, so the app
  depends on `file:./vendor/quiet` and keeps importing `@optimusfoundry/quiet`. `quiet check` (bin)
  fails in CI if the copy was edited. Apps compile quiet themselves and ship CSS only for the
  components they use.
- **Claude Code assets for apps (`claude/`)**, placed by `quiet sync`: the `quiet-app` skill, the
  `qa/quiet-screen-reviewer` agent, and the `quiet-guard` hook, which blocks edits to
  `vendor/quiet` and lints changed app CSS. Sync leaves the app's own Claude config alone. In a
  monorepo they go to the project root's `.claude/`.
- **Token names are checked.** A renamed, removed or misspelled `--q-*` token used to fail silently
  (an unset style). Now it fails a check, in quiet and in apps:
  - `TokenName` (every token quiet declares) and `cssVar("--q-space-stack")`, exported for TS.
  - `@optimusfoundry/quiet/stylelint`: the `quiet/known-tokens` rule for an app's CSS/SCSS. It reports
    any `var(--q-…)` quiet doesn't declare, and any `--q-*` the app invents. The list ships as
    `@optimusfoundry/quiet/tokens.json`.
  - quiet's own `npm run lint` runs `scripts/check-tokens.mjs` (every `--q-*` in TS declared, none
    built from a prefix, every `--_local` read by its stylesheet) and the Stylelint rule on its SCSS.
- **`@optimusfoundry/quiet/stylelint/config`:** quiet's CSS rules for an app's own stylesheets
  (tokens only, `quiet/known-tokens`, `--app-*` custom properties).

### Changed

- **Every component is TypeScript.** `src/components/**` is typed `.tsx` (strict,
  `noUncheckedIndexedAccess`). Each props interface lives next to its component, and tsc emits the
  shipped `.d.ts` files.
- **Stricter, more useful prop types.** No `any` is left in a public type:
  - Rest props are the HTML attributes of the element they land on (`ButtonProps`, `LinkProps`,
    `SpinnerProps`, `TextFieldProps`, `TextAreaProps`, `HoldButtonProps`).
  - `Table`, `DataGrid` and `StreamingTable` are generic over the row (`Row`) and key (`Key`) types,
    and `DropdownMenu` and `CommandPalette` over the item type, all inferred from the data. So
    `render: (row) => row.name` is typed.
  - Where the old `.d.ts` was narrower than the code, the type widens (`Spinner label` takes `null`).
- **Effects use `useEffectEvent`** where a callback prop must not restart a timer or animation
  (Alert, Banner, Toast, ChatThread, StreamingTable, Tabs, Popover). Toast's auto-dismiss now calls
  the latest `onClose`.
- **The layer order holds in any bundler.** `src/index.ts` imports the styles before any component,
  so the order survives minification. `postbuild` no longer patches the CSS, and `check:package`
  asserts the order.
- Dev-only warnings use `isDev()` (`src/lib/env.ts`) instead of a global `process` declaration, so
  quiet's source typechecks in an app without Node types and doesn't clash with `@types/node`.
- Stories style with BEM stylesheets (`q-sb-*`) instead of inline styles, so the pattern screens
  read as the CSS a product would write.
- TypeScript 7 (native compiler), Biome 2.5 (now formats and lints all of `src/`), React 19.3.

### Fixed

- Charts import the shared `chart.scss` directly (ChartParts included) instead of each chart
  stylesheet `@use`-ing it.
- RunScrubber no longer sets an unused `--_n`.

### Removed

- `npm run drift` and `src/jsx-global.d.ts`. The reference groups are now a typed port of the
  Claude Design mirror, and the parity tests keep them honest.
- `skills/`, moved to `claude/skills/`.

## 0.3.0

### Added

- **`quiet-audit` CLI** (`npx quiet-audit <url> --width 1280,390 --theme foundry,foundry-dark`).
  It measures a running screen for off-token spacing, type, radius and colour, broken heading
  order, nested cards and overflow (#15).
- **`docs/guidelines/`** ships in the package: the layout system (app shell and layouts, sections,
  grid, spacing, typography), components, accessibility and a checklist (#15).
- **`skills/quiet-app`** ships in the package: a consumer agent skill for building apps on quiet.
  Copy it into a product repo's `.claude/skills/` (#15).
- Pattern screens in Storybook: app shell, dashboard, records, settings, billing, assistant and
  states (#15).

### Changed

- `Receipt` `undoable` now defaults to `false`.
- `ScopeGrant` and `BudgetLeash` render agent strings as an `Avatar`.
- `ChatMessage` takes `headingLevel`.
- `ChartTable` wraps its table in an sr-only container.

## 0.2.0

### Breaking

- `@optimusfoundry/quiet/style.css` no longer loads fonts. The Google Fonts `@import` for Inter Tight
  and JetBrains Mono moved to `@optimusfoundry/quiet/fonts.css`. Import it next to `style.css` to keep
  the brand fonts; a product whose theme sets other fonts loads its own instead.

### Fixed

- `dist/quiet.css` starts with the cascade-layer order statement
  (`@layer q.tokens, q.themes, q.base, q.components, q.utilities`), so `q.components` beats `q.base`
  again.

### Added

- Installable from a git tag: a `prepare` script builds `dist/` when npm installs quiet from git.
- CI (`.github/workflows/ci.yml`): lint, typecheck, build and the Playwright suite.
- `npm run check:package` checks the built package against what `npm pack` ships: every export
  target, the layer order, the font split and the `.d.ts` files. CI runs it after the build.

## 0.1.0

- First version: the Claude Design "Soft" system as a React package, with the accessibility and
  motion layer, BEM + 3-tier `--q-*` tokens, and the `foundry` / `foundry-dark` themes.
