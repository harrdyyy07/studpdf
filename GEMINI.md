# Project Rules

## URL Stability (`web/src/data/notesData.ts`)
- **Never change existing 2022 Scheme URLs** for branch semester notes.
- Keep 2022 Scheme semesters in the branch's top-level `semesters` array (so URLs remain `/<branch>/<sem>/<subject-slug>`, e.g., `/ece/3/...`, `/cse/3/...`).
- Do **not** move or wrap existing top-level `semesters` into `schemes` with `slug: "22-scheme"`.
- Only add newer schemes (such as `2025 Scheme` with `slug: "25-scheme"`) inside the branch's `schemes` array. `web/src/app/[branch]/page.tsx` already renders top-level `semesters` under the `2022 Scheme` heading when `schemes` is present.
