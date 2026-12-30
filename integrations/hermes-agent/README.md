# SystemSketch for Hermes Agent

Community [Hermes Agent](https://hermes-agent.nousresearch.com/) integration for [SystemSketch](https://github.com/Osama-SysEng/system-sketch). This is **not** an official Nous Research product and does not imply Nous endorsement.

This is a **Skill-only** plugin. It does not register native Python render tools, telemetry, MCP servers, credentials handling, or background services. Hermes still needs **Node.js 18+**. The compiler remains `node bin/systemsketch.mjs`.

There is no Python port of the renderers. A Python assistant uses SystemSketch the same way Cursor does: author typed JSON, then run the Node CLI. Hermes is not an agent-switcher target.

## Install (shows up in available skills)

This command installs the published Skill from [`Osama-SysEng/system-sketch`](https://github.com/Osama-SysEng/system-sketch) (`systemsketch/SKILL.md` plus the Node renderer). Hermes already indexes that package as `skills-sh/Osama-SysEng/system-sketch/systemsketch`. After this repository's Hermes docs land on `main`, keep using the same identifier; `skills.sh` may lag a few hours behind GitHub.

```bash
hermes skills install skills-sh/Osama-SysEng/system-sketch/systemsketch -y
```

Requires Node.js 18+ on the machine (or in the Hermes Docker image). Restart Hermes, then ask:

```text
Use the systemsketch skill to map this repository's runtime architecture.
Show 8–12 core components, one primary path, external dependencies, and trust boundaries.
Put supporting detail in cards instead of adding more edges.
After delivery, return the exact workspace paths of the specification JSON and the HTML artifact.
```

Run `node bin/systemsketch.mjs` from the installed Skill directory (`~/.hermes/skills/systemsketch` or `%USERPROFILE%\.hermes\skills\systemsketch`), or pass absolute paths.

If `hermes skills inspect skills-sh/Osama-SysEng/system-sketch/systemsketch` cannot resolve the identifier, wait for the skills.sh index or use the checkout symlink below. Do not invent a different owner/repo path: forks are different packages.

### Local checkout (this branch)

Replace the source path with your checkout. If the destination already exists, inspect it before replacing it; these commands intentionally leave an existing installation in place. Windows symlink creation requires the relevant system permission.

Linux / macOS:

```bash
mkdir -p ~/.hermes/skills
[ ! -e ~/.hermes/skills/systemsketch ] && [ ! -L ~/.hermes/skills/systemsketch ] && \
  ln -s /absolute/path/to/systemsketch/systemsketch ~/.hermes/skills/systemsketch
```

Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.hermes\skills" | Out-Null
New-Item -ItemType SymbolicLink -Path "$env:USERPROFILE\.hermes\skills\systemsketch" -Target "C:\absolute\path\to\systemsketch\systemsketch"
```

### Docker

Hermes Docker mounts `~/.hermes` at `/opt/data`. Run the install on the **host** so files land in that volume, or bind-mount `/absolute/path/to/systemsketch/systemsketch` to `/opt/data/skills/systemsketch`. A host symlink whose target is outside the volume is invisible in the container.

## Optional namespaced plugin

Plugin skills are opt-in (`skill_view("systemsketch:systemsketch")`) and are not listed in the system prompt index. Install the Skill first so `register()` can resolve `SKILL.md` from `~/.hermes/skills/systemsketch`. A checkout of this repository also works: `integrations/hermes-agent` falls back to `systemsketch/SKILL.md`.

Linux / macOS:

```bash
mkdir -p ~/.hermes/plugins
[ ! -e ~/.hermes/plugins/systemsketch ] && [ ! -L ~/.hermes/plugins/systemsketch ] && \
  ln -s /absolute/path/to/systemsketch/integrations/hermes-agent ~/.hermes/plugins/systemsketch
hermes plugins enable systemsketch
```

Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.hermes\plugins" | Out-Null
New-Item -ItemType SymbolicLink -Path "$env:USERPROFILE\.hermes\plugins\systemsketch" -Target "C:\absolute\path\to\systemsketch\integrations\hermes-agent"
hermes plugins enable systemsketch
```

`register()` looks for `SKILL.md` in this order: an optional packed `skills/systemsketch` copy, the in-repo `systemsketch/` package, `SYSTEMSKETCH_SKILL_ROOT`, then `HERMES_HOME/skills/systemsketch` (default `~/.hermes/skills/systemsketch`).

## Uninstall

```bash
hermes skills uninstall systemsketch
```

Linux / macOS leftover cleanup:

```bash
rm ~/.hermes/skills/systemsketch
hermes plugins disable systemsketch
rm ~/.hermes/plugins/systemsketch
```

Windows PowerShell:

```powershell
Remove-Item "$env:USERPROFILE\.hermes\skills\systemsketch"
hermes plugins disable systemsketch
Remove-Item "$env:USERPROFILE\.hermes\plugins\systemsketch"
```

## Scope

- Compatible with Hermes directory plugins (`plugin.yaml` + `register(ctx)`).
- Does not add SystemSketch to the Cursor / Codex / Claude Code / OpenCode / GitHub Copilot agent switcher.
- Does not claim merge safety, blast radius, or live-infrastructure verification.
