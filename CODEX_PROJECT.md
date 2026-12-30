# Qube Machine Report Homepage Project Summary

TR-300 v4.4.0 installs `tr300` and `report` together. Both names accept all reporting options and install/update/uninstall actions. `tr300 install` configures optional shell startup output and retires the legacy TR-300-owned profile alias; the packaged `report` command does not depend on a profile.

## TL;DR

This is a React 19.3 + Vite marketing homepage for the QubeTX 300-series CLI tools. Product pages are loaded by pathname in `src/components/MarketingRouter.jsx`, with each top-level page composed from inline-styled React components under `src/components/`.

## Current Status

- The canceled operating-system page and marketing copy have been removed; its old URL permanently redirects home through `vercel.json`. Do not restore the retired page or links.
- Shared monospace typography uses Geist Mono from the canonical CDN; documentation prose and headings use Geist Sans (CSS family `Geist`).

- Product badges use the latest GitHub release when available. Documentation and offline downloads record their exact release snapshot separately.
- **TR-300 retains its explicit-save and installation contracts.** The root page now lists
  the complete manual-save contract (default/startup runs create no file), uses
  the real 51-column report shape, documents native cross-platform accuracy
  semantics and graceful unknowns, recommends versionless managed wrappers,
  offers the direct universal signed/notarized/stapled Mac PKG, and explains
  origin-preserving updates and fail-safe managed-Windows blocks without
  promising a policy bypass. The DMG is compatibility-only and not advertised.
- **Site composition:** routing is pathname-based and lazy-loaded in `src/components/MarketingRouter.jsx`; the nav is a module-level `products` array in `ProductNav.jsx` (rendered via each `*Hero.jsx`), and all page-specific `*Footer.jsx` wrappers use `SiteFooter.jsx` for the shared SHAUGHV wordmark/crest lockup and product/resource navigation. Wrappers retain page-specific version badges, repository, status, and attribution. Brand assets load from the canonical CDN; footer typography uses the existing site tokens.
- Product pages prefer versionless CLI installer commands. SD-300 v2 advertises `sd300-cli-installer.{sh,ps1}` directly from GitHub's `releases/latest/download` endpoint; `public/install-sd300.*` remains only a thin compatibility redirect.
- SD-300 records managed CLI, MSI, EXE, or PKG ownership and its exact install path. `sd300 update` stays on that channel; `sd300 install` deliberately makes the managed CLI channel authoritative. Contradictory ownership evidence must stop before mutation.
- `sd300 uninstall` remains visible in the SD-300 Commands table and every platform install panel. It delegates to the proven owner and removes the product payload and owned setup state while preserving shared Cargo/Rust tooling.
- SD-300 v2 also surfaces stable `sd300-windows-x64-{global,corporate}.{msi,exe}` downloads and `sd300-macos-universal.pkg`. Legacy `tr300-tui-installer.*` / `SD300-installer.*` assets remain compatibility routers for old clients, not advertised install commands.
- Crates.io package names: `tr300` for TR-300, `nd300` for ND-300, `tr300-tui` for SD-300 (binary still installs as `sd300`). Crates publishing is preserved upstream; the homepage no longer points users at `cargo install` because the prebuilt binary is faster and avoids the MSVC/rustup bootstrap.
- TR-300 keeps the versionless wrapper commands as the recommended install path on all three operating systems. `Install.jsx` also offers the direct universal Mac PKG and four Global/Corporate Windows MSI/EXE channels. CLI updates preserve the proven channel/edition/scope/path; a deliberately launched fresh official wrapper or native installer is authoritative user intent only when takeover is unambiguous and safe. The universal DMG remains an unadvertised compatibility bridge for older clients.
- ND-300 keeps the versionless wrapper commands as the recommended install path on all three operating systems. `ND300Install.jsx` also offers the direct signed/notarized/stapled universal Mac PKG and four Global/Corporate Windows MSI/EXE channels. Its update copy must preserve the contract that CLI updates reuse the proven channel while a deliberately launched different official installer records fresh intent when the scope transition is safe.
- Deployment is handled by Vercel Git integration. The repository's default remote branch is currently `main`. **This repo is public**, so every push to `main` is both a public commit and a production deploy — treat each commit as a public release and avoid blanket `git add -A` (exported `/export` transcripts and local dumps can leak private config; exported transcripts are gitignored).
- User branch wording preference: when the user says "push to main" or "push to master", treat it as "push to the repository's default branch". In this repository, that means `main`; do not create a `master` branch unless explicitly asked for a separate branch named `master`.
- No test framework is configured. Verification should use `npm run lint`, `npm run build`, and rendered browser inspection.
- `AGENTS.md`, `CLAUDE.md`, and `CODEX_PROJECT.md` provide internal agent guidance and must be kept aligned in the same commit when repository conventions change. The repo also keeps a plain-English `HUMAN_CHANGELOG.md` in lockstep with `CHANGELOG.md` — any changelog entry must be added to both, and `package.json` `version` is bumped in lockstep with the top `CHANGELOG.md` heading.
- Source-tool repos are resolved dynamically as `$HOME/git/<repo-name>` (e.g. `C:\Users\hey\git\qube-machine-report` on Windows) rather than a hardcoded absolute path, and all source repos are public so they're always readable from GitHub when no local clone exists.

## Project Goals

- Present each QubeTX tool with clear product positioning, commands, feature summaries, platform support, and installation instructions.
- Keep install and command content aligned with the corresponding source repositories when source state is relevant.
- Preserve the existing industrial terminal-inspired visual language: dark background, oversized heavy page titles, serif section headings and introductions, neon magenta accent, inline styles, and visible platform selectors.
- Marketing typography uses Archivo Black from Google Fonts for oversized page titles only (`--font-hero`), CDN-hosted Geist Serif for section headings and introductions, and Geist Mono for practical copy, controls, commands, technical labels, and data. Use the manifest-provided stylesheets for CDN fonts. Geist Serif supplies only weight 400 and normal style: do not synthesize bold or italic. Documentation uses Geist Sans (CSS family `Geist`) for prose and headings, with Geist Mono for code.

## Workspace File Tree

```text
.
├── .claude
│   ├── agents
│   │   └── product-page-accuracy-reviewer.md
│   ├── hooks
│   │   ├── doc-sync-reminder.mjs
│   │   └── lint-changed.mjs
│   ├── skills
│   │   ├── new-product-page
│   │   │   └── SKILL.md
│   │   └── sync-agent-docs
│   │       └── SKILL.md
│   └── settings.json
├── public
│   ├── install-nd300.ps1
│   ├── install-nd300.sh
│   ├── install-sd300.ps1
│   ├── install-sd300.sh
│   ├── install.ps1
│   ├── install.sh
│   ├── shaughv-logo.svg
│   └── vite.svg
├── reference
│   ├── alternate-version.js
│   ├── main_version.js
│   └── tr300_documentation.md
├── src
│   ├── components
│   │   ├── ActionLink.jsx
│   │   ├── BodySection.jsx
│   │   ├── DetailRows.jsx
│   │   ├── GuideLink.jsx
│   │   ├── ReferenceTable.jsx
│   │   ├── CapabilityGrid.jsx
│   │   ├── ChoiceButton.jsx
│   │   ├── CopyCommand.jsx
│   │   ├── MarketingRouter.jsx
│   │   ├── SampleReport.jsx
│   │   ├── CommandExamples.jsx
│   │   ├── DocumentationLinks.jsx
│   │   ├── ProductHero.jsx
│   │   ├── ProductInstall.jsx
│   │   ├── StepHeading.jsx
│   │   ├── SD300Screenshots.jsx
│   │   ├── BackToTopButton.jsx
│   │   ├── Commands.jsx
│   │   ├── ExecutablesContent.jsx
│   │   ├── ExecutablesFooter.jsx
│   │   ├── ExecutablesHero.jsx
│   │   ├── Features.jsx
│   │   ├── SiteFooter.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Install.jsx
│   │   ├── ND300Commands.jsx
│   │   ├── ND300Capabilities.jsx
│   │   ├── ND300Diagnostics.jsx
│   │   ├── ND300Footer.jsx
│   │   ├── ND300Hero.jsx
│   │   ├── ND300Install.jsx
│   │   ├── ND300Modes.jsx
│   │   ├── ND300SampleOutput.jsx
│   │   ├── ProductNav.jsx
│   │   ├── SampleOutput.jsx
│   │   ├── SD300Commands.jsx
│   │   ├── SD300Desktop.jsx
│   │   ├── SD300Footer.jsx
│   │   ├── SD300Hero.jsx
│   │   ├── SD300Install.jsx
│   │   ├── SD300Modes.jsx
│   │   ├── SD300Sections.jsx
│   │   ├── SD300Keybindings.jsx
│   │   ├── SD300Platform.jsx
│   │   ├── TR300Capabilities.jsx
│   ├── hooks
│   │   ├── pageNavigationContext.js
│   │   ├── useMediaQuery.js
│   │   ├── useGitHubVersion.js
│   │   ├── useInstallPlatform.js
│   │   └── useSmoothScroll.js
│   ├── App.jsx
│   ├── ExecutablesApp.jsx
│   ├── ND300App.jsx
│   ├── SD300App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── AGENTS.md
├── CHANGELOG.md
├── CLAUDE.md
├── CODEX_PROJECT.md
├── HUMAN_CHANGELOG.md
├── LICENSE
├── README.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vercel.json
└── vite.config.js
```

## Installation-tab defaults

All desktop-product installation selectors use `src/hooks/useInstallPlatform.js`
to suggest the current desktop OS synchronously on first render. Keep detection
shared, leave mobile/unknown clients on the existing default, and never override
a visitor's manual selection during the mounted page session. Do not require
storage, permission prompts or remote lookups for this default.

The three product pages share `ProductInstall.jsx`. On desktop, fit each OS panel
in one viewport at default text size. Use the available width and height to
arrange the command, first run, native installers and maintenance. Keep every
installer choice visible, preserve 44px control targets and link to the per-tool
guides for details. Allow natural page scrolling when enlarged text needs room.

On phones give the three main steps room to breathe. Keep the command and
copy button full width. Put alternative installers and maintenance in separate
sections below the steps. Let the page scroll instead of compressing the gaps.
`useMobileLayout` also covers short touch screens in landscape. Keep mobile
command summaries, sample highlights and screenshot tips aligned with the
complete desktop references.

Product heroes share `ProductHero.jsx`. Below the artwork and title, each header
ends with a short serif introduction and two primary navigation choices.
The shared hero fills the viewport width and uses a viewport-height grid with
height-aware title/art sizing and gaps, retaining bottom padding on desktop.
Allow natural growth when small screens or enlarged text need more room.
`useSmoothScroll.js` preserves Lenis scrolling while respecting reduced motion
and cancelling its animation frame on cleanup. Marketing pages have a skip link,
a main landmark, and native anchors for section navigation. Shared foundations
include visible keyboard focus and at least 44px control targets. Below 768px,
`ProductNav.jsx` uses a custom animated hamburger disclosure with a morphing
icon, staggered links, outside-click dismissal, Escape/focus handling, and a
reduced-motion alternative. Desktop links remain directly visible.

The hosted SHAUGHV cursor uses the existing pink accent: `--accent-signal` in marketing `index.html` and `--blume-accent` in the documentation's `components/SiteCursor.astro` PageFooter slot. Keep one custom element per page and its CDN companion script; retain built-in motion, accessibility, and lifecycle cleanup. Resolve script updates through the live CDN catalog.

Documentation uses `docs-site/components/SiteFooter.astro` for the same canonical wordmark/crest pair as marketing. Keep both logos, their relative proportions, configured footer links, and copyright; their masks follow the documentation's light/dark foreground color.

## Documentation and offline downloads

The active products are TR-300, ND-300 (including SpeedQX), and SD-300. Retired product URLs redirect home and must not be marketed or bundled. Retired installer wrapper URLs are non-mutating error tombstones, so old commands cannot accidentally execute SPA HTML.

`docs-site/` is an independent Blume 2.2.3 package (Astro/React 19), isolated from the React 19.3 marketing app. Install both lockfiles with `npm ci` and `npm ci --prefix docs-site`; Node 22.19+ is required. `npm run build` builds Vite, builds Blume, then copies static documentation into `dist/docs`. Vite uses `productHeroes.js` for route-specific titles, canonical links and sharing metadata in the initial HTML. Keep the corresponding `MarketingRouter.jsx` loader and `vercel.json` trailing-slash rewrite in sync. Vercel serves each entry at its clean URL and rewrites only known marketing routes; never restore a catch-all that swallows documentation, search data, or assets. `/install-guide` permanently redirects to `/docs#choose-a-tool`.

Documentation content is Markdown/MDX under `docs-site/content/`, with typed Blume config and folder metadata. `docs-site/theme.css` is the deliberate exception to marketing inline-style conventions; body and headings use Geist Sans (CSS family `Geist`) and code uses Geist Mono, all from the canonical CDN. Load the manifest-provided stylesheets through `components/SiteFonts.astro` in the PageHeader slot; because Blume appends theme.css after generated CSS, do not put font imports there or recreate hosted font-face declarations. Use `npm run validate --prefix docs-site` and rendered desktop/mobile navigation and search checks when editing docs. Follow the framework's base-path handling: internal content links start at the documentation root, and `deployment.base` adds `/docs`.

Each tool follows Overview, Installation, Commands, Basic use cases, Advanced use cases, then focused guides. Keep introductions about purpose and reader tasks. Define necessary technical terms, explain the expected result of examples, and place relevant data-use, privacy, file-overwrite, and system-change details before the action. Keep exact commands and release limits accurate when simplifying prose.

Check commands and claims against published source tags and CLI help, and record the exact versions in `/docs/sources`. The December 30, 2026 offline snapshot (4.3.1) contains TR-300 5.5.0 (including Windows ARM64), ND-300 4.3.1 (including SpeedQX), and SD-300 4.3.1 (terminal and desktop). Each product has platform and architecture folders with terminal commands beside each format. Online installers remain versionless. Offline downloads point at `QubeTX/qube-reports-executables/releases/latest/download/qubetx-offline-bundle.zip`; the ZIP is a curated, checksummed snapshot containing matching docs and a local start page. Keep the displayed bundle versions pinned to its manifest rather than live product API results. Native installation and hardware acceptance remain distinct from checksum/help/build verification.

Installation documentation belongs inside each tool at `/docs/tr300/installation`, `/docs/nd300/installation`, and `/docs/sd300/installation`. Keep platform setup, offline instructions, updates, and removal with that tool; do not add a standalone Installation navigation group. Legacy shared installation URLs redirect to the documentation tool chooser.

## Statement typography and motion

The marketing surface uses a deep-black canvas, oversized Archivo Black product
names, serif introductions, and open sections separated by fine rules. Keep the
practical copy and installation choices visible. `ChoiceButton.jsx` shares the
active platform/screenshot indicator; `CopyCommand.jsx` provides copy feedback
and a selectable-text fallback without executing commands. `SampleReport.jsx`
keeps illustrative terminal output readable and horizontally scrollable.


Product bodies follow the pre-redesign progression: introduce the tool, show its
output or interface, explain practical capabilities and common controls, then
install. Keep the accepted hero independent of body layout changes. `BodySection.jsx`
sets a 1120px content width, 32–48px headings, and 64px desktop / 48px mobile
vertical padding through body-only tokens. Command and keyboard references use
960px containers. `DetailRows.jsx`, `ReferenceTable.jsx`, and `GuideLink.jsx`
provide compact factual sections and direct documentation links; do not return
to oversized side headings or hide practical choices in disclosures. Keep full
reference material in docs and check restored summaries against published source
revisions, not historical marketing copy.

React 19.3 `ViewTransition` handles route crossfades, product-title continuity,
platform content, screenshot changes, and copy feedback. Trigger these through
React transitions; do not call `document.startViewTransition` manually. Product
routes are lateral, so do not add directional slides. Initial hero entrances
use Framer Motion; `pageNavigationContext.js` avoids replaying them over route
snapshots. Respect reduced motion throughout. Blume retains its own Astro
navigation and independent package/lockfile.
