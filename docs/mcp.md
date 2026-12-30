# SystemSketch MCP Server

SystemSketch ships a **zero-runtime-dependency pure-Node (`>=18`) stdio JSON-RPC 2.0 MCP server** (`systemsketch/mcp/server.mjs`) that exposes SystemSketch's deterministic local CLI tools over the Model Context Protocol (`2025-03-26` and `2024-11-05`).

> **MCP vs Agent Skill:** The MCP server does not replace the SystemSketch Agent Skill. Use the Agent Skill for semantic diagram planning, authoring rules, and multi-step repository investigation; use the MCP server for structured protocol interoperability with MCP clients and deterministic validate/render/export/compare/code-analysis tool calls.

- **Server name:** `systemsketch-mcp`
- **Transport:** `stdio` (newline-delimited JSON-RPC 2.0; protocol messages only on `stdout`, diagnostics on `stderr`)
- **Runtime:** Node.js `>=18`, zero extra npm runtime dependencies
- **License:** Apache-2.0 (see `THIRD_PARTY_NOTICES.md` and `systemsketch/modules/code-analysis/package.json` for MIT-licensed bundled components)
- **Website:** https://github.com/Osama-SysEng/system-sketch
- **Repository:** https://github.com/Osama-SysEng/system-sketch

## Running from a local checkout

```bash
node systemsketch/bin/systemsketch.mjs mcp
# or directly:
node systemsketch/mcp/server.mjs
```

Replace `/path/to/systemsketch` below with your local checkout path (or the installed Skill directory containing `systemsketch/bin/systemsketch.mjs`).

## Client Configuration

### Claude Code

Add to your project `.mcp.json` (or run `claude mcp add systemsketch -- node /path/to/systemsketch/systemsketch/bin/systemsketch.mjs mcp`):

```json
{
  "mcpServers": {
    "systemsketch": {
      "command": "node",
      "args": ["/path/to/systemsketch/systemsketch/bin/systemsketch.mjs", "mcp"]
    }
  }
}
```

### Codex CLI

Add to `~/.codex/config.toml`:

```toml
[mcp_servers.systemsketch]
command = "node"
args = ["/path/to/systemsketch/systemsketch/bin/systemsketch.mjs", "mcp"]
```

Or register via JSON-compatible config if your host imports MCP JSON:

```json
{
  "mcpServers": {
    "systemsketch": {
      "command": "node",
      "args": ["/path/to/systemsketch/systemsketch/bin/systemsketch.mjs", "mcp"]
    }
  }
}
```

### Cursor

Add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):

```json
{
  "mcpServers": {
    "systemsketch": {
      "command": "node",
      "args": ["/path/to/systemsketch/systemsketch/bin/systemsketch.mjs", "mcp"]
    }
  }
}
```

### Using alongside the Agent Skill

Both integrations share the same local installation and run completely offline:

1. Keep the `systemsketch` Agent Skill installed for authoring guidance and diagram selection.
2. Point the MCP client at `systemsketch/bin/systemsketch.mjs mcp` from the same directory (no separate daemon, database, or API key required).

## First Diagram Workflow

An MCP client with zero prior knowledge of SystemSketch's JSON format can produce a valid diagram on the first try in three calls:

1. **Fetch a template** — Call `systemsketch_get_template` with `{ "type": "workflow" }` (`detail: "minimal"`, the default) to receive a compact valid starting JSON specimen, text budgets, opening authoring tips, and next-step call hints. Pass `"detail": "full"` whenever you need the full draft guide, checklist, JSON schema, and shared `$defs`.
2. **Validate your draft** — Edit the specimen (or author JSON following the template and budgets) and call `systemsketch_validate` with either `diagram` (inline object) **or** `inputPath` (file path) — never both.
3. **Render, finalize, or export** — Call `systemsketch_render` to write standalone interactive HTML (plus optional SVG for native types), `systemsketch_finalize` for the full verified delivery pipeline with JSON receipt (including browser check for native types or opt-in for `explainer`), or `systemsketch_export_excalidraw` for an editable `.excalidraw` scene.

For repository-backed architecture diagrams, run `systemsketch_code_analysis` on `repoPath` first to gather deterministic module-graph and findings evidence, call `systemsketch_get_template` with `{ "type": "architecture" }`, author evidence-backed IR JSON, validate/render it, and optionally pass `irPath` back to `systemsketch_code_analysis` to verify alignment.

> **Path semantics & mutual exclusivity:** Relative paths resolve against the MCP server process working directory (`cwd`), and file-writing tools return resolved absolute artifact paths (`outputPath`, plus `artifacts` for `systemsketch_render`, `artifact.path` / `evidence.receipt` for `systemsketch_finalize`, and `receiptPath` for receipt-only `systemsketch_compare`). For tools that accept both a file path and inline content (`inputPath`/`diagram`, `inputPath`/`diagram`/`markdown`, `inputPath`/`story`, `basePath`/`base`, `headPath`/`head`), provide **exactly one** from each group.

## Exposed Tools

All 8 tools validate inputs strictly, never invoke a shell, and return structured JSON text content (with `isError: true` on validation or CLI failure).

| Tool | Description | Key Parameters |
| --- | --- | --- |
| `systemsketch_get_template` | Return a valid starting JSON specimen, text budgets, authoring tips, and next-step hints for a native diagram type (default `detail: "minimal"`; `"full"` returns full guide, checklist, schema, and `$defs`) | `type`, `detail?` (`"minimal"` \| `"full"`) |
| `systemsketch_validate` | Validate diagram JSON against the official schema and layout/render checks | `type`, `inputPath` \| `diagram`, `withLayout?`, `quality?`, `repoRoot?` |
| `systemsketch_render` | Render validated diagram JSON to standalone interactive HTML (and optional SVG for native types) | `type`, `inputPath` \| `diagram`, `outputPath`, `svgOutputPath?`, `theme?`, `preset?`, `animateFlow?`, `quality?`, `repoRoot?` |
| `systemsketch_finalize` | Run the full verified delivery pipeline (validate, deliver, artifact check, and browser check) and return the structured JSON delivery receipt | `type`, `inputPath` \| `diagram` \| `markdown` (`explainer` only), `outputPath`, `quality?`, `repoRoot?`, `outDir?`, `receiptPath?`, `candidateSha256?`, `browserCheck?`, `writing?` (`explainer` only), `updateNotice?` |
| `systemsketch_export_excalidraw` | Export diagram JSON or rendered SystemSketch HTML to editable native `.excalidraw` | `type?`, `inputPath` \| `diagram`, `outputPath`, `theme?`, `preset?`, `style?`, `quality?`, `repoRoot?` |
| `systemsketch_code_analysis` | Run deterministic local static Code Analysis (`ts`/`py`/`go`/`java`/`kotlin`/`rust`/`c`/`cpp`; `ts` covers JS) | `repoPath`, `language?`, `irPath?`, `mapPath?`, `configPath?`, `outDir?`, `failOn?` (default `"never"`) |
| `systemsketch_story_pptx` | Export an SystemSketch Story/choreography JSON (or native HTML + brief/plan JSON) to editable `.pptx` | `inputPath` \| `story`, `nativeHtmlPath?`, `outputPath`, `theme?`, `preset?`, `repoRoot?` |
| `systemsketch_compare` | Compare two architecture diagram snapshots (`base` and `head`) and optionally render an interactive diff HTML | `basePath` \| `base`, `headPath` \| `head`, `outputPath?`, `receiptPath?`, `quality?`, `repoRoot?` |

### Supported Diagram Types

- **Native (10):** `architecture`, `workflow`, `sequence`, `dataflow`, `lifecycle`, `erd`, `tree`, `class`, `timeline`, `waterfall`
- **Explainer (1):** `explainer` (`systemsketch_validate`, `systemsketch_render` HTML mode, and `systemsketch_finalize`)

## MCP Registry Manifest (`server.json`)

The repository root [`server.json`](../server.json) is the official MCP Registry manifest template conforming to `https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json`:

- Namespace: `io.github.Osama-SysEng/system-sketch-mcp`
- Planned npm package: `@Osama-SysEng/system-sketch-mcp`
- Transport: `stdio`
- License: `Apache-2.0` (with MIT-licensed bundled components documented in `THIRD_PARTY_NOTICES.md`)

To publish after `@Osama-SysEng/system-sketch-mcp` is released to npm:

1. Include `"mcpName": "io.github.Osama-SysEng/system-sketch-mcp"` in the `@Osama-SysEng/system-sketch-mcp` `package.json` before `npm publish` and confirm it matches `name` in `server.json`. (The MCP Registry validates that field against the published npm manifest.)
2. Run `mcp-publisher` against `server.json` with GitHub OAuth/OIDC namespace authentication for `io.github.tt-a1i`.
