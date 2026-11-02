# Pass 85 — VÉRIFICATEUR — TIERS LUS PARTOUT, BALISE DE MESURE GARDÉE

STARTUP: terminal relay, prompt `prompts\pass85-coder.md` (root). unit=85, audit_launch_cap=2, stop_mode=decisions-only. Pass base 6296a42 (`state.json` pass_base checked right after the first `set`). Models: work = claude-opus-5-5 (session metadata; effort not exposed: unknown), auditor = Agent `pass-auditor`, model opus, effort high (declared by the prompt, not verified by the script). No `seal_paths` (product repository = one project).
PRE-FLIGHT 2026-11-02: root `main` clean, 5 unpushed (accepted, publish local), closure receipt UNIT 81, no orphan dir. Product `rebuild` 6296a42, status empty, worktree alone, `w/crlf` 0, `ls-remote` main ba0038b / rebuild 6296a42, port 4173 not served (no server needed), `node tools/check.mjs --all` exit 0 (`24 page(s) ; 8 redirection(s)`, `--tiers: 4 hote(s) … fonts.googleapis.com, fonts.gstatic.com, typebot.io, www.youtube-nocookie.com`, `OK — aucun probleme sur 31 page(s).`).

## SLICE
Size: one turn as planned (one function widened, one rule, one test file, docs). No split.
Files: `tools/check.mjs` (checkTiers widened + audience tag rule + runTests list), `tools/check.test.mjs` (new). Root docs (other repository): AGENTS, ARCHITECTURE, PROGRESS, CHANGELOG, PLAN § 85 token/pointer.
Measured before code (`node .WIP/pass-loop-p85/probe.mjs`, 6296a42): the new sources pick up NO host in today's tree — inline non-JSON-LD `<script>` bodies 0 URL, `<style>` blocks 0, `style=""` 0, `srcset` 0, `video|audio|track|embed|object` 0 tags, `<form>` 1 tag (contact, no `action`), `xmlns="http…"` 0 in pages, `assets/css/*.css` (catalogue.css, style.css) 1 `url(` = local `/pictures/1ai_hero.jpg`, no `@import`. So the note keeps the same four hosts. `recorder` appears only as CSS class `.typebot-recorder` in VENDOR web.js (`recorder.js` ×0).
Decisions (minor, mine, relay):
- D1 Tag attributes read on `live()` HTML (comments dropped), every attribute of the tag (the old regex kept only the last `src|href` of a tag), double or single quotes, absolute or protocol-relative (`//host`). Tags: script, iframe, img, link, source, video, audio, track, embed, object (src, href, data, poster, srcset), form (action). `<a href>` stays out (a visitor's choice).
- D2 CSS forms: `url(…)` and `@import "…"`/`@import url(…)`, comments stripped, absolute or protocol-relative, over `assets/css/*.css` (top level, as the census), page `<style>` blocks, `style=""` attributes.
- D3 Inline scripts: non JSON-LD bodies, JS comments stripped by the same tokenizer as the reverse census (strings kept, so `"https://…"` survives), `https?://` like the `.js` files. The `.js` file scan stays as it is (raw, `https://`).
- D4 First-party exemption tightened from `endsWith("sourcinno.com")` to `sourcinno.com` or `*.sourcinno.com` (a look-alike `evilsourcinno.com` was exempt); `schema.org` unchanged.
- D5 Host list sorted (deterministic; today's order is already alphabetical).
- D6 `runTests()` notes the LAST line of a test's output (the battery prints one line per mutant above its summary); `test-ia-embeds.mjs` prints one line: unchanged.
- D7 Battery restores every text file of the copy that a mutant or a prep tool (`version.mjs`, `shell.mjs`) rewrote, from the original bytes, and re-runs the control at the end (proves the restore).
Gates: none (no money/auth/migration). Mutation ledger = the battery itself (each mutant's own token, asserted).

## EXPECTED TESTS
- AUTO-1 `node tools/check.mjs --all` (product, `GTM_BLOG_DIR` unset) — expect: exit 0; `--tiers: 4 hote(s) externe(s) …` naming the sources read and the same four hosts; a new `--tiers:` note « balise de mesure … conforme »; `tools/check.test.mjs: CHECK.TEST OK : <n> mutant(s) detecte(s), temoin vert`; `OK — aucun probleme sur 31 page(s).`
- AUTO-2 `node tools/check.test.mjs` — expect: exit 0, one line per mutant (name + first 120 chars of its failure), last line `CHECK.TEST OK : <n> mutant(s) detecte(s), temoin vert`, n ≥ 16; run time measured against the 30 s `RUN_TIMEOUT_MS`.
- AUTO-3 Hand proof on `git -c core.autocrlf=false archive HEAD | tar -x -C <temp>`: (a) footer partial without ` data-do-not-track="true"` + `node tools/shell.mjs` → `node tools/check.mjs --tiers` exit 1, a line naming `data-do-not-track`; (b) `index.html` + `<style>body{background:url(https://evil.example/a.png)}</style>` before `</head>` → exit 1, a line naming `evil.example`.
- AUTO-4 Red before green: the same battery run against the 6296a42 `check.mjs` (copy) reports the 9 tiers gaps + 3 tag mutants + privacy mutant undetected (proves the battery can fail), the 4 regression guards detected.
- AUTO-5 Repository state: `git log --oneline 6296a42..rebuild` = this Pass's commits only; `git ls-files --eol | grep -c w/crlf` → 0; `git status --short` empty; `git ls-files .WIP | grep -c p85` → 0 after the reset; `git ls-remote origin rebuild` = 6296a42.
Changed files and who reaches them: `tools/check.mjs` (AUTO-1, -2, -3, -4); `tools/check.test.mjs` (AUTO-1, -2, -4); root docs (not executed: read by the auditor; no AUTO command covers prose).
No MANUAL box: nothing visible changes on the site (checker + its test only); the tag and the privacy page are read, not edited.
Audit budget: 1 fresh review, at most 1 confirmation (cap 2); est. 130–195k tokens per contact (prompt).

## CHANGED
Product (`rebuild`, uncommitted until closure):
- `tools/check.mjs`: header (`--tiers`, `--all` lines); `checkTiers()` reads every loading attribute of script/iframe/img/link/source/video/audio/track/embed/object + `form action` on `live()` HTML (both quotes, absolute or `//host`), `style=""` of any tag, `<style>` blocks, `assets/css/*.css` (`url()`/`@import`, comments dropped), inline non-JSON-LD scripts (JS comments dropped by the census tokenizer); exemption `sourcinno.com`/`*.sourcinno.com` exact; sorted host list; note names the sources; new audience tag rule (`TAG`: footer partial, one `stats.sourcinno.com/script.js` script, `defer`, 3 `data-` values, no other `data-`; `recorder.js` in no `.html`/`.js` + partials; privacy `<main>` names stats.sourcinno.com, Umami, Do Not Track) with its own `--tiers:` note; `runTests()` runs `tools/check.test.mjs` too and notes each test's last line.
- `tools/check.test.mjs` (new): 20 mutants (9 tiers gaps of PLAN Probes, look-alike host, `url(//host)`, 4 tag mutants, privacy without « Do Not Track », 4 STRUCTURE guards) + 3 non-load writings expected green + control before/after; one temp copy, restore by original bytes.
Root docs (`main`, other repository, outside the seal): AGENTS § Commands (`--all` line), ARCHITECTURE (`tools/check.mjs` paragraph, Layering 1 clause rewritten to the tag rule), PROGRESS (Done, Known minor issues P84 clause removed + P85 line), CHANGELOG (owner words), PLAN § 85 token On-going.
Untouched: footer partial, pages, privacy text, `shell.mjs`, `version.mjs`; no asset changed, so no `version.mjs` run in the real tree (`--check` green).

## TEST-RESULTS r1
TREE: 1a3b230ad691ea6c
CMD: `node tools/check.mjs --all` (product, `GTM_BLOG_DIR` unset) ; `node tools/check.test.mjs` ; hand proof on `git -c core.autocrlf=false archive HEAD | tar -x -C <temp>` + the new `tools/check.mjs`, `tools/check.test.mjs` copied in ; same battery run inside a 6296a42 archive (old `check.mjs`)
RESULT: PASS — `--all` exit 0 in 15.1 s: `--tiers: 4 hote(s) externe(s) charge(s), lus dans 31 page(s) (balises, scripts en ligne, styles), 2 feuille(s) assets/css, 7 script(s) .js livres (hors _v2 et VENDOR) : fonts.googleapis.com, fonts.gstatic.com, typebot.io, www.youtube-nocookie.com`; `--tiers: balise de mesure d audience conforme (…)`; `tools/check.test.mjs: CHECK.TEST OK : 20 mutant(s) detecte(s), temoin vert`; SHELL `24 page(s) ; 8 redirection(s)`; `OK — aucun probleme sur 31 page(s).` Battery alone exit 0, 9.6 s (limit 30 s: `RUN_TIMEOUT_MS` unchanged), 20 DETECTE lines + 3 VERT lines, last `CHECK.TEST OK : 20 mutant(s) detecte(s), temoin vert`. Hand proof (a) footer without ` data-do-not-track="true"` + `shell.mjs` (24 pages rewritten) → `--tiers` exit 1, one line `tools/shell/footer.html: balise de mesure d audience : data-do-not-track="true" attendu, trouve absent …`; (b) `<style>body{background:url(https://evil.example/a.png)}</style>` before `</head>` of `index.html` → exit 1, one line `… le site charge une ressource depuis evil.example …`.
NOTES: Red before green (mutation ledger): battery inside the 6296a42 archive → exit 1, `CHECK.TEST ECHEC : 16 surprise(s) ; 4 mutant(s) detecte(s) sur 20` — all 16 tiers/tag/privacy mutants `NON DETECTE (sortie 0)`, the 4 STRUCTURE guards (phone, unknown class, stale stamp, link to a stub) detected, the 3 non-load writings green. No mutant was detected for another reason (each asserts a line with its own motif; tiers motifs are `depuis <host>`, so a `src casse` line naming the host would not count). Temp copies: 0 `sourcinno-check-test-*` left in the system temp folder after both runs (failure path included). Non-load hosts picked up on today's tree: none (plan probe). `version.mjs --check` green in the real tree (no asset changed).

## TEST-RESULTS r2
TREE: 4f38fe1c2e6b147e
CMD: same four as r1, after one self-review edit: `(?:data-)?` prefix on the loading attributes (the 6296a42 regex `\b(?:src|href)=` also read `data-src="https://…"`; my first rewrite dropped it) + mutant 21 `<img data-src> differe`.
RESULT: PASS — `node tools/check.mjs --all` exit 0 in 16 s: same `--tiers: 4 hote(s) …` line and four hosts, `balise de mesure d audience conforme`, `tools/check.test.mjs: CHECK.TEST OK : 21 mutant(s) detecte(s), temoin vert`, `OK — aucun probleme sur 31 page(s).` Battery alone exit 0, 14.3 s (r1 9.6 s; limit 30 s, `RUN_TIMEOUT_MS` unchanged), last line `CHECK.TEST OK : 21 mutant(s) detecte(s), temoin vert`. Hand proof (a) exit 1, one line naming `data-do-not-track`; (b) exit 1, one line naming `evil.example`.
NOTES: Red before green on 6296a42's `check.mjs`: exit 1, `CHECK.TEST ECHEC : 16 surprise(s) ; 5 mutant(s) detecte(s) sur 21` — 16 `NON DETECTE (sortie 0)` (9 tiers gaps, look-alike host, `url(//host)`, 4 tag mutants, privacy without « Do Not Track »), detected: `data-src` (regression guard, old regex) + the 4 STRUCTURE guards; 3 non-load writings green. Temp folder: 0 copies left. Fingerprint identical before/after.

## Audit fixes to implement — 2026-11-02 (Pass 85, review contact 1 of 2)
BLOCKING_STATUS: NON_BLOCKING
READINESS: READY_WITH_FIXES
REASON: Done When 1-2 met and A-001/A-002 literal fixes delivered, but `--tiers` never reads `publications/blog.css`, a stylesheet loaded by 16 pages and rewritten by the gtm-blog engine on every sync, while the owner-facing CHANGELOG and ARCHITECTURE claim every call "however it is written" / "every outgoing call the site can write" is caught; the gap is not among the declared P85 limits.
NATIVE CHECKS: `node tools/check.test.mjs` PASS — `CHECK.TEST OK : 21 mutant(s) detecte(s), temoin vert` (9.5 s) · `node tools/check.mjs --all` PASS — `--tiers: 4 hote(s)` same four hosts, `balise de mesure d audience conforme`, `tools/check.test.mjs: CHECK.TEST OK`, `OK — aucun probleme sur 31 page(s).` · `git ls-files --eol | grep -c w/crlf` PASS — 0 (check.test.mjs and check.mjs: no CR) · auditor probe (temp copy, `--tiers`) FAIL — `publications/blog.css` + `:root{--p:url(https://evil.example/a.png)}` + `version.mjs` → exit 0.
SCOPE: CLEAN — `data-` prefixed loading attributes, `//host`, look-alike-host exemption fix and sorted note are necessary side work of A-001/A-002.
COVERAGE: 2/2 changed product files read (`tools/check.mjs` diff, `tools/check.test.mjs` whole) + 5/5 docs-repo diffs (AGENTS, ARCHITECTURE, PROGRESS, CHANGELOG, PLAN § 85) — skipped: none. Consumers traced: root AGENTS § Commands (updated), `prompts/catalogue-operator.md` START/B1 (HEAD/range lines will no longer match after the Pass 85 commits; tracked: PROGRESS Next Actions 1 assigns the update to the CHECK Planner), A3 (`--all` exit 0, unchanged contract).

### A-001 | Tier 2 | MEDIUM | `tools/check.mjs:967` (`feuilles` filter) + root `CHANGELOG.md` Pass 85 bullet 1
- issue: `checkTiers()` reads `url()`/`@import` only in `assets/css/*.css`, so a third-party `url()` in `publications/blog.css` (linked by 16 pages, written by the gtm-blog engine's `sync`) passes `--tiers` and `--all`, while CHANGELOG tells the owner a call is found "however it is written in the site (… a page or site style …)" and ARCHITECTURE says "every outgoing call the site can write"; PROGRESS P85 limits do not name it.
- fix: read every shipped `.css` of `allFiles` (outside `_v2`), or every stylesheet a page `<link>`s, with the same `css()` reader and name the count in the note; add one mutant on `publications/blog.css` (prep `version.mjs`) to `tools/check.test.mjs`; align the CHANGELOG/ARCHITECTURE wording with the declared P85 limits (no "however it is written" claim beyond them).
- test: `node tools/check.test.mjs` → `CHECK.TEST OK : 22 mutant(s) detecte(s), temoin vert`; `node tools/check.mjs --all` still exit 0 with the same four hosts.

Tier 3 (advisory, outside the fix section): a second `stats.sourcinno.com/script.js` tag written in a page outside the stamped footer (e.g. `<head>`, no `data-do-not-track`) passes `--tiers` (probe exit 0; covered only in spirit by the declared limit "the audience tag rule reads the footer partial only") — a per-page count of stats tags = 1, inside the footer, would close it · `fetch("//evil.example/p")` in an inline `<script>` passes (inline scan reads `https?://` only) · `runTests` budget is `RUN_TIMEOUT_MS` 30 s for the whole battery, measured 9.5 s here: growth fails safe (« interrompu »), not silent.

```json
{
  "token": "f3c91b9c",
  "verdict": "FIX",
  "confidence": "high",
  "evidence": [
    {"cmd": "node tools/check.test.mjs", "result": "PASS"},
    {"cmd": "node tools/check.mjs --all", "result": "PASS"},
    {"cmd": "git ls-files --eol | grep -c w/crlf (0) ; grep -c CR tools/check.test.mjs tools/check.mjs (0)", "result": "PASS"},
    {"cmd": "node C:/tmp/p85audit/probe.mjs <product> : publications/blog.css + url(https://evil.example/a.png) + version.mjs -> node tools/check.mjs --tiers exit 0", "result": "FAIL"}
  ],
  "opened_fix_section": true
}
```

AUDIT r1 COST: 103,687 tokens, 188 s, FIX
INVOCATION: aa234f69aeffead16 (Agent pass-auditor, model opus, effort high requested) · USAGE BASIS: whole-contact (subagent_tokens from the Agent tool's completion notice)

## FIX r1 (A-001 of review contact 1)
- `tools/check.mjs`: `--tiers` reads every shipped `.css` outside `_v2` (`allFiles` already skips `tools/`, `.WIP`, `blog/`, `articles/`): 3 sheets today (`assets/css/catalogue.css`, `assets/css/style.css`, `publications/blog.css`); note says `feuille(s) .css livree(s) (hors _v2)`; header and `checkTiers` comment updated.
- `tools/check.test.mjs`: mutant 22 `publications/blog.css url()` (prep `version.mjs`).
- Root docs: ARCHITECTURE (« reads these sources … declared gaps: PROGRESS « P85 » », CSS list names `publications/blog.css`, 22 mutants), CHANGELOG bullet 1 (« written in the usual ways … the blog's included … A few rare writings are still not read; they are listed in PROGRESS. »; 22 faults), PROGRESS (22 mutants; P85 line gains the auditor's two Tier 3 gaps and the 30 s note).

## TEST-RESULTS r3
TREE: 51e1a125d430fdf9
CMD: `node tools/check.mjs --all` (GTM_BLOG_DIR unset) ; `node tools/check.test.mjs` ; same battery inside a 6296a42 archive
RESULT: PASS — `--all` exit 0: `--tiers: 4 hote(s) externe(s) charge(s), lus dans 31 page(s) (balises, scripts en ligne, styles), 3 feuille(s) .css livree(s) (hors _v2), 7 script(s) .js livres (hors _v2 et VENDOR) : fonts.googleapis.com, fonts.gstatic.com, typebot.io, www.youtube-nocookie.com`, tag note `conforme`, `tools/check.test.mjs: CHECK.TEST OK : 22 mutant(s) detecte(s), temoin vert`, `OK — aucun probleme sur 31 page(s).` Battery alone exit 0 in 10.2 s, `DETECTE publications/blog.css url() : … depuis evil.example …`.
NOTES: Red before green: on 6296a42's checker `SURPRISE publications/blog.css url() : NON DETECTE (sortie 0)`, `CHECK.TEST ECHEC : 17 surprise(s) ; 5 mutant(s) detecte(s) sur 22`. 0 temp copies left; no CR in either file; fingerprint identical before/after.

## Review contact 2 of 2 — A-001 delta confirmation (auditor)
A-001 confirmed: `checkTiers` `feuilles` = every shipped `.css` outside `_v2` (3 sheets incl. `publications/blog.css`), note and comments updated; mutant 22 `publications/blog.css url()` detected on its own line; CHANGELOG bullet 1 no longer claims "however it is written" and points to the PROGRESS P85 limits; ARCHITECTURE names the sources read and the declared gaps; PROGRESS P85 line carries the contact-1 Tier 3 gaps. Delta size matches git (check.mjs 93+/14-, check.test.mjs untracked). Tier 3 (advisory): PROGRESS Done line still says "styles, `assets/css`" (understated, not an overclaim).

```json
{
  "token": "2ef4e501",
  "verdict": "GREEN",
  "confidence": "high",
  "evidence": [
    {"cmd": "node tools/check.test.mjs", "result": "PASS"},
    {"cmd": "node tools/check.mjs --all", "result": "PASS"},
    {"cmd": "grep -c CR tools/check.mjs tools/check.test.mjs (0, 0) ; git ls-files --eol | grep -c w/crlf (0)", "result": "PASS"},
    {"cmd": "git diff --stat 6296a42 -- tools/check.mjs (93+, 14-, matches brief)", "result": "PASS"}
  ],
  "opened_fix_section": false
}
```

CONFIRM r2 COST: 115,635 tokens (Agent completion notice after the resumed contact; includes contact 1's 103,687, so ~11,948 incremental), 53 s, GREEN
INVOCATION: aa234f69aeffead16 resumed by SendMessage · USAGE BASIS: cumulative (subagent_tokens of the same agent id)

## CLOSURE
UNIT: 85
DOCS: root (separate repo, `main`, not pushed: publish local): PLAN § 85 token Done + evidence pointer (no commit id); AGENTS § Commands (`--all` runs `tools/check.test.mjs`); ARCHITECTURE (`tools/check.mjs` paragraph: sources read, gaps pointer, 22 mutants; Layering 1 clause rewritten to the tag rule); PROGRESS (header, Current Objective, Done, Next Action 1, Last Verification, Known minor issues: P84 `--tiers` clause removed, P85 line added); CHANGELOG (owner-words entry).
MIGRATED: final evidence (`--all` notes, battery 22/22 + 3 witnesses, red-before-green 17 surprises on 6296a42, hand proof a/b) → PROGRESS Last Verification; verdict (contact 1 FIX A-001 blog.css, contact 2 GREEN) → PROGRESS Done; no MANUAL box (nothing visible changed).
NITS: auditor Tier 3 (contact 1: second stats tag outside the footer, `fetch("//host")` inline, 30 s shared budget; contact 2: PROGRESS Done wording without blog.css → fixed in that line) + Coder limits → PROGRESS Known minor issues « P85 ».
COMMIT: 8b0b93d (product `rebuild`, not pushed: prompt « Never push either repository »)
