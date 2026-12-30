# SystemSketch

[العربية](README_AR.md)

**Agent-ready diagrams, architecture maps, and explainers—with source-backed checks.** SystemSketch is a self-contained skill package for turning a request, Mermaid draft, or codebase into interactive HTML diagrams and one-page explanations.

[![Version](https://img.shields.io/badge/version-0.1.0--dev.0-orange)](CHANGELOG.md) · [Apache-2.0](LICENSE) · [Upstream attribution](NOTICE)

Current development version: `v0.1.0-dev.0`

> SystemSketch is an independent derivative of [Archify](https://github.com/tt-a1i/archify). It preserves the upstream license and notices; see [NOTICE](NOTICE) and [docs/upstream/ARCHIFY-CHANGELOG.md](docs/upstream/ARCHIFY-CHANGELOG.md). It is not affiliated with or endorsed by the upstream project.

## What it does

- Creates 10 typed diagrams: architecture, workflow, sequence, dataflow, lifecycle, ERD, class, tree, timeline, and waterfall.
- Generates self-contained HTML with offline viewing/editing and SVG, Excalidraw, Story, and video export.
- Produces source-backed repository diagrams and optional Code Analysis reports.
- Builds explainers and local PR/MR walkthrough packs with explicit evidence and authorization boundaries.
- Validates diagrams and delivery artifacts through the `systemsketch` CLI.

## Explainer pages

The default `offer` mode answers in text first and may offer one Explainer once per conversation for a complex topic; it never creates a page unasked. Use `[systemsketch explainer: on-demand]` to silence offers. Automatic pages require explicit opt-in with `[systemsketch explainer: proactive]` or `[systemsketch explainer: always-on]`. Global rules may live in `~/.codex/AGENTS.md` or the equivalent file for your agent.

## Install for an agent

SystemSketch uses the portable `SKILL.md` format. The built-in Skills CLI targets are Claude Code, Codex CLI, Cursor, OpenCode, GitHub Copilot, and Devin. To install for one target in the current project:

```sh
npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch \
  --skill systemsketch --skill systemsketch-pr --agent codex --copy --yes
```

Replace `codex` with `claude-code`, `cursor`, `opencode`, `github-copilot`, or `devin`. Add `--global` only for a user-wide install; omit it for project scope. On native Windows, install Devin separately without `--global`.

Discover the available skills before installing:

```sh
npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch --list --full-depth
```

### Any other agent

Run the read-only compatibility guide from an extracted checkout or installed skill directory:

```sh
node systemsketch/bin/systemsketch.mjs agents --agent my-agent --json
```

It checks no agent settings and makes no network calls or file changes. If the Skills CLI does not list your agent, copy the `systemsketch/` directory into that agent's documented Skills directory, ask it to read `systemsketch/SKILL.md`, and ensure it can run Node.js 18+ commands. The full renderer and validation workflow requires local command execution; if an agent cannot execute commands, it can still use the authoring guidance but must not claim a validated HTML artifact.

## Try it

Ask an installed agent:

```text
Use SystemSketch to diagram our web request path. Show the auth check,
cache hit and miss branches, the database fallback, and the response.
```

Or use the local CLI:

```sh
node systemsketch/bin/systemsketch.mjs guide --draft architecture
node systemsketch/bin/systemsketch.mjs demo .\systemsketch-demo
node systemsketch/bin/systemsketch.mjs doctor
```

For repository-backed diagrams, provide a checkout and a concrete question. The agent should cite inspected source, preserve user-provided geometry, and run `finalize` before claiming the artifact passed checks. See [the full skill instructions](systemsketch/SKILL.md) and [the agent compatibility guide](systemsketch/references/agent-compatibility.md).

## Development status

This is the first development release line. It has not yet published a stable update manifest. See [CHANGELOG.md](CHANGELOG.md) for SystemSketch changes and the retained upstream history for the inherited project record.
