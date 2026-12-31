---
"@aetherstack/ui": patch
"@aetherstack/patterns": patch
---

Fix Combobox, MultiSelect and CommandPalette options being dimmed and ignoring mouse clicks. cmdk 1.x renders `data-disabled="false"` on enabled options, which the `data-[disabled]:` styles also matched.
