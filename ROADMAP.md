# SystemSketch roadmap

The current development line is `v0.1.0-dev.0`. Published SystemSketch versions will be recorded in [CHANGELOG.md](CHANGELOG.md). Historical Archify product decisions and release notes are kept under [`docs/upstream/`](docs/upstream/ARCHIFY-CHANGELOG.md) for attribution and context; they do not imply that SystemSketch has released those versions.

## Current direction

- Preserve the complete typed JSON renderer, Viewer, repository evidence workflow, Code Analysis, Explainer, Story and PR walkthrough capabilities inherited from Archify.
- Make first use simpler without weakening evidence, authorization, privacy, or delivery checks.
- Improve portability for any agent that can load a `SKILL.md` and run the local Node.js CLI. Distinguish verified integrations from generic fallback instructions.
- Keep derivative provenance and third-party licenses explicit; do not imply upstream affiliation or reuse upstream update endpoints.

## Initial development work

- Establish SystemSketch package, skill, plugin and release identities independently from Archify.
- Add the read-only `systemsketch agents` compatibility guide with verified target IDs and a generic manual fallback.
- Publish no stable update manifest until a SystemSketch stable release has actually been created.
