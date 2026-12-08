# SevenLayers: UI, design and ease-of-use audit

December 2026. This is a report. No fixes are proposed for application until you choose which to take.

## How it was done

- The app was run headless against the themed test garden. Every page (Plan, Plant schedule, Interest calendar, Plant database, Presentation, Preferences), Garden settings and the three plan menus were captured at 1400, 1024 and 390 px.
- Three reviewers then worked independently: a WCAG 2.1 AA scan (Drafting theme, scripted), a wording and pattern review across every button and dialog, and a responsive check at five widths (1920, 1280, 1024, 768, 390).
- The stylesheet and menu code were read for causes. Other themes (Eiderdown, Woodwork, 98, root), the SVG plan's label contrast and real screen-reader use were not covered.

## Overall

The app is sound and already coherent: one structure, a deliberate Drafting table identity, no unnamed controls, no unlabelled inputs, no aria misuse, no page-level horizontal overflow at any width, and Esc returns focus to its opener. The "complicated feel" comes from a few specific things, listed below, not from the design language. Recommendation: keep the identity and fix these.

## Findings

Severity: High = blocks or misleads, Medium = friction, Low = polish.

### A. Hard to reach

| # | Finding | Sev. |
|---|---------|------|
| A1 | The View menu and the database "Add plants" menu do not close with Esc; the Background and Layers menus do. | High |
| A2 | No dropdown can be driven with arrow keys. | Medium |
| A3 | The Background menu is one flat list of 14 rows mixing site plan, map shapes and aerial photo, with two identical "Transparency" sliders. | High |
| A4 | On phones the six page tabs wrap to two rows and push the tools down. | High |
| A5 | Plant database at 768 px and below: Supplier, Price, Gardens and Edit sit off the right edge with no cue; wrapped cells make rows three lines tall. | High |
| A6 | Interest calendar at 390 px shows only January to February; nothing says it scrolls. | High |
| A7 | Presentation: the booklet page strip runs off the right edge below 1100 px, so Plant schedule, Interest calendar and Pricing toggles need a blind swipe. | High |
| A8 | The plan hint line is cut with an ellipsis at every width below 1280 px. The full text is 1222 px. | Medium |
| A9 | Library species names are cut ("Kousa dogwood 'China…") with no tooltip. | Medium |
| A10 | Site plan, crop, transparency and aerial photo controls are in both the Background menu and Garden settings. Garden settings versus Preferences is the same split for "this garden" and "every garden", which is stated but easy to miss. | Medium |
| A11 | Library header: two-line title, link and two buttons on one row; the database link was a cramped grey word. | High |
| A12 | The plan itself (svg#map) has a text label but cannot be reached by keyboard. | Medium (needs a design decision) |

### B. Inconsistencies

| # | Finding | Sev. |
|---|---------|------|
| B1 | 24 distinct font sizes, including 10.5, 11.5, 12.5, 13.5 and 14.5 px. | Medium |
| B2 | 12 distinct corner radii. The default Drafting theme forces one, so this only shows in other themes. | Low |
| B3 | The quiet-button style exists only in the Drafting skin. | Low |
| B4 | Same action, different words. "Remove" is used for deleting a species, a plan, an aerial photo, a list row and a colour; "Delete" for a list and a garden. "Close" and "Done" and "Cancel" are interchangeable across panels. | High |
| B5 | Dialog-opening buttons sometimes have an ellipsis and sometimes not: "Clear plan…" and "Delete garden…" open confirmations but carry one; "Set scale" opens a calibration strip but does not. | Medium |
| B6 | Three confirmation patterns for destructive actions: a modal (Clear plan, Delete garden), an inline "Keep it" confirm (Remove plan, Delete species) and "Click again to…" (database delete). | Medium |
| B7 | Empty states use four patterns: "No species match…", "Nothing on the list yet.", "None yet", "No plants yet. Use Add species…" (there is no Add species button). | Medium |
| B8 | One action, two names: "One new species…" and "New species…"; "Crop plot…" and "Crop on the plan…"; "Aerial photo from map…" and "Find the garden on the map…"; "Save species" and "Save". | Medium |

### C. Accessibility (WCAG 2.1 AA)

| # | Finding | Criterion | Sev. |
|---|---------|-----------|------|
| C1 | No focus trap in any of the 11 modals. Tabbing 80 times left the open Garden settings and reached the page tabs behind it; the page is not inert. | 2.4.3, 2.1.2 | High |
| C2 | Splitter focus is invisible (outline removed, 14 px wide, no aria-valuenow until first drag). | 2.4.7, 1.4.11 | High |
| C3 | Database "Edit" buttons at rest are 3.97:1. | 1.4.3 | Medium |
| C4 | Muted text on tinted backgrounds is 4.38:1 (Drafting `--muted` on `--line-soft`). In the Eiderdown theme muted was 4.46:1 on its panel. | 1.4.3 | Medium |
| C5 | Small targets: database checkboxes 13 px; sort headers 19 px; "Open plant database" 19 px; Preferences link 15 px; every range slider 16 px; two Presentation selects 23 px. | 2.5.5 (2.5.8 in WCAG 2.2) | Medium |
| C6 | No `<main>` landmark and no skip link. | 1.3.1, 2.4.1 | Medium |
| C7 | No heading for the plan; page tabs use aria-pressed instead of aria-current. | 1.3.1, 4.1.2 | Low |
| C8 | Most controls are about 28 px tall on touch screens. | 2.5.5 | Medium |

### D. Not defects, noted for context

- The Presentation preview is blank in the test sandbox because the booklet renderer loads libraries from a CDN. Worth a look on the live site.
- Garden settings scrolls correctly inside its card at every width.
- The Japanese tab captions are decorative and already hidden from screen readers.

## Suggested fixes, by reviewer

Each is small and local. File and line references are from the reviewers.

- **A1, A2:** Esc handling for `#viewMenu` and `#dbAddMenu` (`js/events.js` near line 518, `js/database.js` near 420); one shared arrow-key handler for `.menu`.
- **A3:** headed groups inside `#ulMenu`: Site plan, Map shapes, Aerial photo.
- **A4:** `.tabs` on one scrolling line below 760 px, with `min-width: 0` on the grid column.
- **A5:** `.dbt` cells `nowrap` below 1200 px; pin the Edit column on the right; add an edge fade.
- **A6:** `.cal-grid` `min-width` 560 px with an edge fade below 760 px.
- **A7:** `.presstrip` `min-width: 0` and wrap below 1100 px.
- **A8:** `.hint` wraps below 1200 px.
- **A9:** `.lib .nm b .cn` wraps.
- **A11:** title and Add plants on one line; "Open plant database" and "Edit several…" beneath.
- **B1:** one scale of 11, 12, 13, 14, 15, 18, 22, 30 px.
- **B3:** quiet button defined for all skins.
- **B4 to B8:** the wording table below.
- **C1:** set `.app` inert while a modal is open, or add one Tab-cycling handler.
- **C2:** `.splitter:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }` plus startup aria values.
- **C3:** Edit opacity .6 to .8.
- **C4:** Drafting `--muted` to #566059; Eiderdown `--muted` to #70675B.
- **C5:** 24 px minimum on checkboxes, range sliders, sort headers, links and selects.
- **C6, C7:** `<main id="main">`, a skip link and a hidden "Garden plan" heading.
- **C8:** 40 px minimum targets and 16 px inputs on coarse pointers.

### Wording rules proposed (B4 to B8)

| Rule | Applies to |
|------|-----------|
| Delete = permanent. Remove = take off a list or plan while it exists elsewhere. | Inspector "Remove" to "Delete"; "Remove selected" to "Delete selected"; settings buttons "Remove" to "Remove plan" and "Remove aerial photo" |
| Done closes a panel where edits apply live; Close is for read-only panels; Cancel abandons a flow. | Add plants dialog and photo picker Close to Done; paste-list Close to Cancel; selection "Done" to "Deselect" |
| An ellipsis means the button opens something that needs input. A confirmation gets none. | Add to "Set scale…" and "Add plants…"; remove from "Clear plan…" and "Delete garden…" |
| One action, one name everywhere. | "New species…", "Crop plot…", "Aerial photo from map…", "Save species" |
| Inline confirms use "Keep it"; modals use Cancel; arm-click uses "Click again to <verb>". | The three confirmation patterns |
| Filtered empties read "No X match…"; true empties read "No X yet. <how to add>." | "Nothing on the list yet.", "None yet", and the missing "Add species" reference |

Do not change these; tests assert on them: the "Garden settings" heading, "library is empty", "Selected", "Plant key", "Plant schedule", "Not labelled".

## State of the working tree

I made an early round of changes before you asked for a report only. They are uncommitted and unpushed:

- Grouped Background menu, library header restructure, Esc and arrow keys for menus, a type-scale and touch-target stylesheet section, and `docs/` (this file).
- Test status of that round: 66 of 148 tests had run at last check, with two failures.
  - **Caused by my edit:** "presentation: every page in the strip fits at 1400 px" (901 px against 893 px available). It passes on the last commit. The rounded font sizes (B1) widen the booklet strip.
  - **Not caused by my edit:** "aerial photo: find the garden on the map… the credit is". It fails the same way on the unmodified last commit.
  - The run had not finished, so the rest are unverified.

## Decision for you

Keep the early changes and fix the one regression, or revert them and start from the clean commit? Either way, say which findings above to apply. I would take A1 to A11, C1 to C8 and B4 to B8, and hold A12 for a design decision.
