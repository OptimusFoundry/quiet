# quiet — agent guide

quiet is its own design system: React + TypeScript components on 3-tier `--q-*` tokens, with
keyboard operation, ARIA and soft motion built in. Components and their APIs change here, in this
repo. Read [DESIGN.md](DESIGN.md) first, then `docs/guidelines/` for how screens are built.

## Where it came from

quiet began as a TypeScript port of the Optimus Foundry "Soft" design system in Claude Design: the
groups `core`, `forms`, `display`, `data`, `navigation`, `feedback`, `overlays` and `layout` came
from it. The mirror and its compatibility token names were removed in 1.0 (git tag
`reference-archive` keeps them). Don't sync from Claude Design.

`npm run gen` writes `src/index.ts` (the export barrel: every PascalCase `.tsx` in each group folder) and `src/styles/tokens.generated.{ts,json}`
(`TokenName`, `cssVar`; the name list shipped as `dist/tokens.json`). Everything in `src/` is
TypeScript (strict), formatted and linted by Biome; only SCSS goes through Stylelint.

## Component APIs

- **`ref` and rest props.** A component types `ref?: React.Ref<El>` (React 19, no `forwardRef`) and
  spreads rest HTML attributes (`id`, `aria-*`, `data-testid`, handlers, and `ref` with them) onto its
  root or, for form widgets, onto the focusable control. `className`/`style` merge. Core, forms, feedback and future do; bring other groups in line when you touch them.
- **Form widgets** take `name`, `form`, `required`, `onBlur`/`onFocus` (fired when focus leaves the
  whole widget, popup included) and a ref to a focusable element, so they work with a native
  `<form>` and with react-hook-form's `Controller`. `onChange` passes the value, not the event, except
  on native text controls.
- **Controlled and uncontrolled.** State an app may own has a `value`/`defaultValue`-style pair
  (`open`/`defaultOpen`/`onOpenChange`, `files`/`defaultFiles`…).
- **Responsive by container, not viewport.** `Grid` measures its own width (breakpoints 720/960);
  `Col` (`spanSm`/`spanMd`) and `Stack` (`directionSm`/`directionMd`) follow it, so layouts reflow
  correctly inside panes.
- Compound parts (`CardHeader`, `TableRow`…) are added when a screen needs them, next to the
  data-driven API, not instead of it.

## One look

quiet has a single look: Original Soft. Whisper-light Paper ground, soft charcoal Ink text,
a soft orange accent (`#e0531a`), concentric squircle corners, Newsreader titles on a Geist body
with Geist Mono labels, grounds instead of rules, dense controls, panes over drawers.
docs/plans/2026-10-12-one-look.md records why there is one look; its colours and shapes are history.

- `data-density` is spacing only: `comfortable` (default) or `compact`.
- Ink is the primary action: `Button variant="primary"` is `--q-bg-inverse` + `--q-fg-on-inverse`.
- The accent is soft orange (`--q-accent`: `#e0531a` light, `#e88456` dark): links, focus, current,
  selected, checked. Steps: `--q-accent-fg` (text, `#b84314` on light), `--q-accent-bg`/`-bg-hover`
  + `--q-fg-on-accent` (fills), `--q-accent-subtle`/`-subtle-hover` (tints), `--q-accent-border`.
- Ember is `--q-brand`: the lantern in the logo and the helper, nothing else.
- Concentric squircles: outer panes use `--q-radius-xl` (`24px`), cards `--q-radius-lg` (`17px`),
  controls `--q-radius-pill` (`12px`), inner rows `--q-radius-sm` (`11px`). `--q-radius-round`
  stays circular for radios, spinners, dots, and slider rails/thumbs. `_base.scss` applies
  `corner-shape: squircle` progressively under `@supports (corner-shape: squircle)` while keeping
  circular elements `round`.
- Titles and metrics use `--q-font-heading` (Newsreader, weight 400); labels use `--q-font-label`
  (Geist Mono, sentence case).
- Flat: `--q-shadow-1`/`-2` are hairline edges; floating layers take `--q-shadow-float` (an Ink
  hairline and one soft shadow).
- `scripts/check-one-look.mjs` (in `npm run lint`) fails on any return of the old two-look plumbing.
- Shared grounds: `--q-bg-subtle` (Stone, Panels), `--q-bg-hover` (a hover wash on any ground),
  `--q-bg-subtle-hover`, `--q-bg-well` (a resting track or chip), and the panel tints
  `--q-tint-stone`, `--q-tint-lilac`, `--q-tint-peach`, `--q-tint-sky`, `--q-tint-mint` (`Panel tint`;
  they carry no meaning). Don't hand-mix new ones.

## The a11y + motion layer

- Shared behaviour lives in `src/a11y/hooks.ts` (focus trap/restore, Escape, outside click,
  roving arrow keys, presence for exit animations) — use it, don't re-implement per component.
- Motion classes live in `src/styles/utilities/_motion.scss` (`q-anim-*` with `data-state`, `q-collapse`);
  keyboard focus ring and `q-sr-only` in `src/styles/utilities/_a11y.scss`.
- Motion is slow and soft: `--q-ease-soft`/`--q-ease-forge`, never a bounce, no press shrink, one
  moving thing per surface, reduced motion respected.
- Code style: `React.useState` and friends, classes from the component's own `.scss`.

## Styling conventions (BEM + tokens)

Canonical example: `src/components/core/Button.tsx` + `Button.scss`.

- **One stylesheet per component**, next to it: `src/components/<group>/<Name>.scss`, imported by
  `<Name>.tsx` (`import "./<Name>.scss"`). No inline styles except truly dynamic values, passed as
  custom properties (`style={{ '--_progress': pct + '%' }}`); consumers' `className`/`style` still merge.
- **BEM under the `q-` namespace**: block `.q-dropdown-menu`, element `.q-dropdown-menu__item`,
  modifier `.q-dropdown-menu__item--danger`. Variants and sizes are modifiers. States use native
  pseudo-classes and ARIA/data attributes (`:hover`, `:focus-visible`, `[aria-expanded="true"]`,
  `[aria-selected="true"]`, `[data-state="open"]`) — no `is-*` classes, no JS hover state.
  Hover affordances apply to keyboard focus too: `:is(:hover, :focus-visible)`.
- **Tokens, three tiers** (all `--q-*`):
  1. palette — `--q-gray-*`, `--q-cobalt-*`, `--q-orange-*` … only in `src/styles/themes/_<theme>.scss`;
  2. semantic — `--q-bg*`, `--q-fg*`, `--q-border*`, `--q-accent`, `--q-status-*`, `--q-text-*`, `--q-leading-*`,
     `--q-tracking-*`, `--q-space-*`, `--q-control-*`, `--q-radius-*`, `--q-shadow-*`,
     `--q-ease-*`, `--q-dur-*`, `--q-z-*` in `src/styles/tokens/`;
  3. component — `--q-{block}-{element?}-{modifier?}-{property}-{state?}`, declared at the top of
     the component's own .scss in `@layer q.tokens { :root, [data-theme] { … } }`, defaulting to
     tier 2. A value unique to one component may be set here directly.
  Component rules use only tier-2/3 tokens; `--_name` locals carry size/variant plumbing.
- **Cascade layers**: `q.tokens, q.themes, q.base, q.components, q.utilities`. Component rules go in
  `@layer q.components`, so they never need to out-specify base styles.
- **Themes**: `src/styles/themes/_<name>.scss` sets the palette (and may override any token) under
  `[data-theme="<name>"]`; register built-ins in `themes.ts`. Products register their own with
  `defineThemes()` and style them in `@layer q.themes` (DESIGN.md, "Product themes").
  `QuietRoot theme` scopes a subtree, `ThemeProvider` themes the app.
- **Status colour**: components never hard-code a status grey or the accent; they read
  `--q-status-<status>-{fg,mark,bg,border}` through their own tier-3 tokens (DESIGN.md, "Status colour").
- **Token names are checked, never guessed.** In TS a token is its real name, spelled whole:
  `motionToken(el, "--q-dur-expand")`, `cssVar("--q-space-stack")`, `{ "--q-accent": c }`. A
  parameter that takes a name is `TokenName` (generated from the compiled SCSS), so tsc rejects a
  typo. `scripts/check-tokens.mjs` (in `npm run lint`) also checks the strings tsc can't type
  (style objects, prose, comments): every `--q-*` must be declared, and none may be built from a
  prefix (`--q-space-${n}`) — list the real names instead. It also checks that every `--_local` a
  component or story sets from TSX is read by a stylesheet that file imports. In SCSS,
  `quiet/known-tokens` (the Stylelint rule quiet ships to apps) checks every `var(--q-…)`. Run
  `npm run gen` after adding, renaming or removing a token.
- **Stories style with classes,** like components: `<File>.scss` next to the story, BEM under
  `q-sb-*`, plain CSS (tokens, nesting; no SCSS features, no `@layer`). Pattern screens are what
  products copy, so keep them clean. Inline `style` only for dynamic `--_` values.
- **Scope anything global to `[data-quiet]`** (set by `QuietRoot`, and on `<html>` by
  `applyTheme`): element selectors and `::selection`. Nothing outside a
  quiet root changes when quiet.css loads (README "Where quiet's
  styles apply").
- Links: a component that renders `<a>` from `href` picks its element with `useLinkElement` from
  `src/lib/link.tsx`, so `QuietRoot linkComponent` routes it.
- Enforced by `stylelint.config.mjs` (BEM class pattern, `--q-*`/`--_*` custom properties, no raw
  values in component rules). `npm run lint` runs Biome + Stylelint.
- Biome's `src/components/**` override turns off the a11y lint rules that fight quiet's deliberate
  ARIA-on-div DOM (inherited from the original port), plus
  `noArrayIndexKey` and `noNonNullAssertion`. `useExhaustiveDependencies` and `noExplicitAny` are
  errors: a callback an effect must not restart on goes through `useEffectEvent`; a deliberate extra
  dependency gets a `biome-ignore` saying what it triggers. Rest props are typed as the HTML
  attributes of the element they land on, and row/item data is generic (`Table<Row, Key>`).

## Future components (quiet's own)

`src/components/future/` holds agent and trust components: concepts from the
Claude Design project "Protoapp Design System" (Future Components I–IV), picked for fit and rebuilt
on quiet tokens + BEM with full keyboard/ARIA. Status colour comes from `--q-status-*` (foundry: success = Cobalt on Sky, warning = Orange on Peach, error = red; square marks read `--q-status-<status>-mark`).

Also quiet's own: `src/components/charts/` (hand-rolled SVG; **in charts the accent is the primary data
colour** — series 1 accent, then ink and greys via `--q-chart-series-*`) and `src/components/chat/`
(AI chat UI: thread, messages, rich composer with attachments, tool calls, code blocks — no API
inside; the product wires it to Claude).

And `src/components/app/`: SaaS screen parts — the frame (`AppShell`: Sidebar on a canvas, inset main
panel, optional third pane; `TopBar`, `WorkspaceSwitcher`, `AccountMenu`), `AppIcon` (a bare
`<svg>` from quiet's stroke icon set, `core/icons.ts`, which `Icon` draws too), `PageHeader`, `Panel`, `DescriptionList`, `EntityLink`, `FileCard`,
`Transcript`. `npm run new -- app <Name>` scaffolds.

## Storybook

The sidebar: **Overview** (the UI kit, `src/stories/overview/`), **Foundations** (the measured
specimens behind `docs/guidelines/`, and theming), **Components/<Group>/<Name>**, **Patterns** (whole
screens) and **Integration**. Order is `storySort` in `.storybook/preview.tsx`; group labels in
`src/stories/overview/groups.ts` (`future/` shows as "Agent & trust").
- Every component file `src/components/<group>/<Name>.tsx` has a page,
  `src/stories/components/<group>/<Name>.stories.tsx` (`component`, `tags: ["autodocs"]`, a `Playground`, then
  named stories; shape of `core/Button.stories.tsx`), and an Overview tile in
  `src/stories/overview/tiles/<group>.tsx`. `scripts/check-stories.mjs` (in `npm run lint`) enforces both.
- The Docs description is the JSDoc right above `export function <Name>`; tags (`@startingPoint`) are
  stripped from it.
- Storybook's own chrome is themed in `.storybook/theme.ts` (foundry by hand; it can't read tokens).

## Harness (Claude Code)

- **Skills** (`.claude/skills/`):
  - `new-component`: add a component end to end.
  - `port-future-concept`: judge fit and read a Claude Design concept through Chrome.
  - `sync-design-artifact`: push quiet to its Claude Design system artifact (only changed files; `scripts/design-artifact.mjs`), or pull refinements made there back.
  - `review-component`: the pre-PR checklist, the one look included.
  - App-facing (the `quiet` plugin in `claude/`, placed by `quiet sync`, see "Vendoring"):
    `skills/quiet-app`, `agents/quiet-screen-reviewer.md`, `hooks/` (`quiet-guard.mjs`).
  - The app-facing guidance is `docs/guidelines/` (shipped to apps); the skills route to it by
    task ("Load when") rather than restating it. What quiet has no rule for yet goes in
    `docs/guidelines/coverage-gaps.md`. When a component's API or the look changes, update the
    guideline that names it in the same PR.
- **Agents** (`.claude/agents/`):
  - `component-builder`: builds one component, write-scoped to its files.
  - `visual-reviewer`: screenshots stories in both themes against `docs/guidelines/checklist.md`.
- **Scaffold:** `npm run new -- <group> <Name>` writes `<Name>.{tsx,scss}` from convention templates, in any group `gen` exports.
- **Hook:** `.claude/settings.json` runs `.claude/hooks/lint-changed.sh` after every Edit or Write.
  - It runs Stylelint on a changed `src/**/*.scss`, and Biome on changed `src/**/*.{ts,tsx}` and `scripts/*.mjs`.
  - It only reports back; it never blocks.

## Vendoring (how apps use quiet)

Apps don't install quiet. `node ../quiet/scripts/quiet.mjs sync --ref vX.Y.Z` copies it (as committed at
that ref, never the working tree) into the app's
`vendor/quiet` (see README, "Install"), and the app compiles the source. So everything under `src/`
must build in an app's bundler, not only in this repo's:
- **No global ambient types.** Dev checks use `isDev()` from `src/lib/env.ts`.
- **Typecheck runs twice:** `npm run typecheck` also checks `src/` with `@types/node`
  (`tsconfig.app-compat.json`). Type timers as `ReturnType<typeof setTimeout>`, never `number`.
- **Styles first:** `src/index.ts` imports `./styles/index.scss` before any component, so the
  `@layer` order holds after a minifier drops the order statement. `check:package` asserts the order.
- **Every stylesheet names the layer order first.** A code-split app build links component CSS
  chunks ahead of the entry CSS, so any quiet stylesheet can be the first to load. Each component
  `.scss` starts with `@use "../../styles/layers";` (`_layers.scss` holds the order statement;
  `npm run new` adds it). `scripts/check-layers.mjs` (in `npm run lint`) compiles each one and fails
  if it doesn't name all five layers in order before anything else.
- **The copy list** is `COPY` in `scripts/quiet.mjs`. Add a path there when apps need it.
- **`npx quiet check`** in the app fails on local edits. A bug an app hits is fixed here, then re-synced.
- **App-facing Claude assets are a plugin in `claude/`**, not `.claude/` (which is for developing
  quiet). `quiet sync` copies it to the app's `.claude/skills/quiet/`, where Claude Code loads it as a
  skills-directory plugin, namespaced `quiet:` (no settings.json edits; hooks in `hooks/hooks.json`).
  It must work in any app: no quiet Storybook or quiet paths. Name new parts `quiet-*`;
  agents sit flat in `agents/` (Claude Code doesn't load a plugin's agent sub-folders) with `model`,
  `color` and `skills: [quiet-app]` frontmatter. Validate with `claude plugin validate claude`.
  Ship what an app lacks (measuring rendered screens), not duplicates of what an app's harness
  already has (its own a11y or code reviewers).

## Working alongside other agents

- **PRs:** open them straight against `main`, never stacked. #5 was stacked on #3; #3 was squash-merged first, so #5 merged into the stale `feat/future-components` branch instead of main, and #6 had to redo it.
- **Branches:** other sessions keep worktrees and branches of this repo. Re-check `git branch --show-current` and `git status` before committing. Never stash, reset or check out someone else's work.
- **Shared working tree:** when several agents share one, each touches only its own files and nobody commits until all are done.
- **Storybook:** restart it (`npm run dev -- --ci --no-open`) when a new story file is "not found". The running server doesn't always pick up new `*.stories.tsx` files.

## quiet's own code

`src/QuietRoot.tsx`, `src/a11y/`, `src/lib/` (`env.ts`: dev checks without Node types), `src/styles/` (tokens, themes, base, utilities), `stylelint/` (the plugin and the app config apps extend), `scripts/` (`quiet.mjs`: vendoring sync/check),
and the Storybook config.

**Before finishing:** `npm run lint && npm run typecheck && npm run build`, then look at what you changed in Storybook (both themes).
