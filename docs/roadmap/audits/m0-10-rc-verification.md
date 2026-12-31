# M0-10 — Release candidate verification

Generated: 2026-12-31T22:38:58.590Z
Git HEAD: `9852615`

Local checks follow `docs/roadmap/quality-and-release.md`. External publish/CDN
gates remain owner-authorized. **M0-10 is not DONE while any required check is
FAIL or BLOCKED.**

| Check              | Required | Status      | Duration | Detail                                                          |
| ------------------ | -------- | ----------- | -------- | --------------------------------------------------------------- |
| validate-registry  | yes      | **PASS**    | 4119ms   | exit 0                                                          |
| build-registry     | yes      | **PASS**    | 4000ms   | exit 0                                                          |
| registry-freshness | yes      | **PASS**    | 534ms    | exit 0                                                          |
| typecheck          | yes      | **PASS**    | 3311ms   | exit 0                                                          |
| lint               | yes      | **PASS**    | 3773ms   | exit 0                                                          |
| test               | yes      | **PASS**    | 4360ms   | exit 0                                                          |
| build-packages     | yes      | **PASS**    | 3650ms   | exit 0                                                          |
| consumer-install   | yes      | **PASS**    | 448179ms | exit 0                                                          |
| format:check       | no       | **PASS**    | 140477ms | exit 0                                                          |
| live-registry      | yes      | **PASS**    | 1010ms   | HTTP 200                                                        |
| npm-publish        | yes      | **BLOCKED** | 0ms      | No release authority granted; do not publish from this harness. |

## Summary

- PASS: 10
- FAIL (required): 0
- BLOCKED (required): 1

### Required blockers (owner)

- `npm-publish`: No release authority granted; do not publish from this harness.

## Commands re-run

```bash
pnpm --filter @aetherstack/scripts m0-rc-verify
```

Set `SKIP_CONSUMER_INSTALL=1` to skip the longer pack/fixture step after it has
already passed in the same session.
