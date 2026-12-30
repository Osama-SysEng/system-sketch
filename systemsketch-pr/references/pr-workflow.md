# PR workflow

Read the guide shipped with the core that will run the commands. Locate it
from the same working directory and environment as the requested operation.

```sh
node <systemsketch-pr-root>/bin/systemsketch-pr.mjs --review-guide
```

Open the printed absolute path to `references/pr-review.md`. Follow that
guide for the pinned range, route choice, manifest, change marks, story,
publication, diagnostics and wrap-up. Resolve schemas and examples from
that core Skill root. In every command replace `node bin/systemsketch.mjs` with
`node <systemsketch-pr-root>/bin/systemsketch-pr.mjs`. Keep the arguments and working
directory unchanged.

- For an explanation, stop at the local pack. Follow the
  [authorization rules](../SKILL.md#interaction-modes) before remote reads or writes.
- If the wrapper reports `systemsketch-pr/core-skill-missing` or
  `systemsketch-pr/review-guide-missing`, stop and report the diagnostic.
  Check whether `SYSTEMSKETCH_BIN` points at the intended core's `bin/systemsketch.mjs`.
  Never install or update a Skill without an explicit request.
