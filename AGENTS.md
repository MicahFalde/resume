# resume — Project Context

> This repo is **PUBLIC** and GitHub Pages serves it from `master` straight to
> micahfalde.com/resume/. Everything committed here is world-readable, including
> this file. Keep client names, internal hostnames, and any private-repo details
> out of it. Sensitive context lives in Micah's private memory
> (`~/.claude/projects/-Users-micahfalde-claude/memory/project_resume_site.md`).

## Identity
Micah Falde's personal site. The apex domain redirects to `/resume/` via
`~/micahfalde.github.io/index.html`. Canonical working copy is `~/projects/resume`
(an older identical checkout exists at `~/claude/resume` — don't edit that one).

## The design
Redesigned 2026-07-15 against the pols.dev anti-slop design law (installed globally
in `~/projects/AGENTS.md`).

- **Concept**: a warm characterful serif (the human) set against precise mono
  (the machine) — "an engineer who defends."
- **Type**: Gambarino (Fontshare, self-hosted in `fonts/`, FFL licence included)
  for display; `system-ui` body; system mono for labels and data.
- **Palette**: warm near-black `#0b0907` with an amber-phosphor accent `#dfa04a`
  used tonally. Deliberately NOT the stock `#0c0e15` blue-charcoal.
- **One committed look.** No light/dark toggle by design; `@media print` handles
  the ink-on-paper case.
- **Geometry**: one bespoke chamfer (top-right corner cut) repeated across the nav,
  the action button and the role boxes. That repetition is the point — don't add a
  second unrelated shape language.

## History — decisions already made, don't re-litigate

- **A live ATT&CK console was built as the hero signature, then cut (Micah's call).**
  The hero is now type-led: name at scale, one statement, one action, three real
  figures. Don't rebuild the console without asking.
- **Employment dates are deliberately omitted (Micah's call).** Duration is carried
  once, by "8 years in tech" in the hero and "Eight years across…" in the section
  intro. Flagged to him that ATS/recruiters expect dates; he chose this anyway.
  Because dates are gone, each company shows its **final** title — both Coterie and
  PCC were promotions, and he chose not to show the earlier titles.
- **8 years, from Jun 2018**, not 2019.
- **Consulting clients are anonymous.** The health-system client appears only as
  "a 15,000-person health system"; the aviation client only as "an aviation startup
  interfacing with FAA systems". **Never name a client on this page.** Micah chose
  the conservative framing explicitly when asked.
- **The detection engineering library is not a project.** It lives as a bullet
  inside the consulting role, because it's client work, not a personal product.
- **The consulting umbrella is intentional (Micah's call).** His LinkedIn lists the
  same work as several separate per-client entries. Known consequence: the site and
  LinkedIn don't reconcile, and the site says the consulting is "current" while
  LinkedIn's consulting entries end earlier. Left as-is at his direction.
- **Not on the page (offered, not taken up):** Parakaleo International volunteer
  staff, Oct 2021–present.

## Load-bearing invariants — read before editing

1. **No client detection logic on this page, ever.** The production rules live in a
   private repo and carry client-internal identifiers and tuning thresholds.
   Published, they would function as an evasion guide. Describing the work in prose
   (counts, tooling, MITRE mapping) is fine. Pasting rules is not.
2. **Content is visible by default.** A prior build gated the hero and every section
   behind `.reveal { opacity: 0 }` + IntersectionObserver, so any script failure
   rendered the page blank. `script.js` is non-load-bearing: footer year,
   `aria-current`, and expanding roles for print. Nothing else.
3. **Roles are native `<details>`/`<summary>`.** They open with JS disabled and get
   keyboard + screen-reader semantics for free. Don't rebuild as div + click.
   `.roles` uses `align-items: start` so an open box doesn't stretch its neighbour.
4. **Print expands every role.** CSS forces `.role-body { display: block }` AND
   `script.js` opens them on `beforeprint`, because Chrome hides closed `<details>`
   content with `content-visibility`, not `display`. Both are needed — on paper
   nobody can click a summary.
5. **Don't invent anything.** Every number and fact is real and sourced. Earlier
   drafts of this redesign fabricated ATT&CK coverage percentages AND a home city
   (inferred from an employer's HQ). Both shipped into a draft before being caught.
   If you don't have a fact, leave it out or ask — do not fill the gap plausibly.
   Detection counts are **18 detections / 36 KQL files** (36 files = 18 rules + 16
   callers + 2 templates); the pre-2026 copy's "36 KQL rules" was wrong.
6. **Contrast is measured, not eyeballed.** `--bone-faint` carries small text and
   must clear 4.5:1 on every surface it lands on. `#7d7365` looked better and
   failed at 4.27.
7. **Nav CTA specificity.** An earlier build shipped an invisible primary button
   because `.nav-links a` (0,1,1) beat `.btn-primary` (0,1,0) on `color`. Don't put
   a button inside `.nav-links` without winning specificity.

## Verify after changes
```
cd ~/projects/resume && python3 -m http.server 8777
```
Check: no horizontal page scroll at 390px and 1440px; roles open with JS off; every
text element clears WCAG AA (the `FALDE` watermark is `color: transparent` and will
always read as a false positive); the watermark's caps aren't shaved by
`.sig { overflow: hidden }` (the `padding-top` on `.sig-word` clears the cut).
