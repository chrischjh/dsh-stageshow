# Changelog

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
