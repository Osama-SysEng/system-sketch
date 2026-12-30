# Agent compatibility

SystemSketch follows the portable Agent Skills `SKILL.md` format and bundles its own Node.js CLI. Compatibility has two separate parts:

1. **Skill discovery** — the host can load `systemsketch/SKILL.md` as instructions.
2. **Command execution** — the host can run `node <skill-root>/bin/systemsketch.mjs` with Node.js 18 or newer.

A host may satisfy the first condition without satisfying the second. In that case the agent can use the authoring guidance, but cannot render or validate a deliverable. Never describe a static/manual fallback as passing the automated gates.

## Read-only compatibility guide

```sh
node systemsketch/bin/systemsketch.mjs agents
node systemsketch/bin/systemsketch.mjs agents --agent codex
node systemsketch/bin/systemsketch.mjs agents --agent my-agent --json
```

The command only prints instructions. It does not probe the host, read agent configuration, make network requests, install anything, or write files. The JSON form is intended for setup UIs and other automation.

The built-in Skills CLI targets are `claude-code`, `codex`, `cursor`, `opencode`, `github-copilot`, and `devin`. These IDs are the known targets in this distribution, not a promise that every target works on every host version. For unknown IDs, the guide deliberately reports `recognized: false` and gives a generic fallback rather than inferring compatibility from the ID.

## Install with the Skills CLI

First list the package contents:

```sh
npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch --list --full-depth
```

Expect the two skills `systemsketch` and `systemsketch-pr`. Then install only after choosing the agent and scope:

```sh
npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch \
  --skill systemsketch --skill systemsketch-pr --agent <verified-agent-id> --copy --yes
```

Omit `--global` for a project install. Add it only for an explicitly intended user-wide install. Native Windows Devin installations should omit `--global` and be installed separately. Before replacing an existing destination, inspect it and preserve unmanaged files.

## Generic manual fallback

For an agent without a known Skills CLI target:

1. Check that the host documents support for a `SKILL.md` instruction directory. Do not copy into an undocumented path.
2. Copy the complete `systemsketch/` directory into the host's documented Skills directory; do not copy only `SKILL.md`, because the renderer, schemas, examples and references are required for full operation.
3. Instruct the agent to read `systemsketch/SKILL.md` and use the bundled CLI at `systemsketch/bin/systemsketch.mjs`.
4. Confirm Node.js 18+ is available to the agent's execution environment.
5. Ask for a small demo, then run `node <skill-root>/bin/systemsketch.mjs doctor` to check package completeness.

If the host cannot load local instruction directories or execute local commands, say what is unavailable and stop short of claiming full compatibility. Never attempt an automatic install from this generic path.
