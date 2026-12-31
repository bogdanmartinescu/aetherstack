---
"@aetherstack/cli": patch
---

Install components into the directory configured as `aliases.components` in `aether.json`. Previously every file was written to `components/` at the project root. Patterns and blocks now go in `patterns/` and `blocks/` next to that directory. Files installed by earlier versions are not moved.
