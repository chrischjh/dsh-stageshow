# Changelog

## 0.1.2 — 2026-12-28

- DSH 0.4.0-rc.1 compatibility: the optional `stageshow_self_check` tool now
  registers when `tools` mounts after this bundle activates (`ctx.inject(['tools'],
  …)`), as it does in DSH 0.4. On 0.4.0-rc.1 the row was active and the skill
  loaded, but `ctx.get('tools')` returned undefined during `apply`, so the tool
  silently never registered. Older DSH without `ctx.inject` keeps the direct read.
- `engines.dsh` widened to `>=0.3.0-rc.1 <0.5.0` (0.3.x and 0.4.x; DSH 0.2.x
  stays on 0.1.0). Upstream Stageshow is unchanged at 1.1.1 (commit `299140f`).

## 0.1.1 — 2026-12-12

- Compatibility: raise `engines.dsh` to `^0.3.0-rc.1` for DSH 0.3.0-rc.1. The
  plugin code needed no changes — the `ctx.skills` provider contract,
  `BUNDLED_SKILL_RANK`, and the provider `{ candidates, complete }` shape are
  unchanged in 0.3.0-rc.1, and no upgrade-guide item between v0.2.2-rc.5 and
  v0.3.0-rc.1 reaches a surface this bundle uses. DSH 0.2.x users should stay
  on 0.1.0.

## 0.1.0 — 2026-11-21

- First release: hosts the Stageshow skill (upstream v1.1.1, commit
  `299140fafd08df55a9c234e610c3f64af3f45531`) as a DSH skill via
  `ctx.skills.registerProvider`, with `resourceBase` pointing at the vendored
  `skills/stageshow/` directory.
- `stageshow_self_check` tool: frontmatter parse, SHA-256 verification against
  `UPSTREAM.lock.json`, and bundled-rank agreement with the installed DSH.
- Vendored byte-identical: `SKILL.md`, `kit/`, `examples/`, `references/`,
  `teaching/`, `assets/`, `playground/`, `scripts/`, package manifests,
  `LICENSE`, `NOTICE.md`.
