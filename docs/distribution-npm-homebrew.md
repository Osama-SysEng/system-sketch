# npm, MCP Registry, and Homebrew Tap Distribution

Maintainer guide for publishing SystemSketch's official scoped npm packages, registering the MCP server on the official MCP Registry, updating the Homebrew Tap formula, and submitting to free developer directories.

> **Package names:** Unscoped `systemsketch` and `systemsketch-cli` on npm belong to unrelated third-party packages. Always publish under the official `@tt-a1i` scope:
> - **`@Osama-SysEng/system-sketch`** — official CLI (`systemsketch`)
> - **`@Osama-SysEng/system-sketch-mcp`** — official standalone stdio MCP server (`systemsketch-mcp`, Registry ID `io.github.Osama-SysEng/system-sketch-mcp`)
>
> **License:** `Apache-2.0` (with MIT-licensed bundled `code-analysis` module documented in `THIRD_PARTY_NOTICES.md`).
>
> **Canonical site:** https://github.com/Osama-SysEng/system-sketch

## 1. Build and Verify npm Packages Locally

Generate both publish-ready package directories into a clean temporary directory outside the repository:

```bash
OUT="$(mktemp -d)"
node scripts/build-npm-packages.mjs --out "$OUT"
```

This creates:

- `$OUT/systemsketch` — `@Osama-SysEng/system-sketch` (`bin/systemsketch.mjs`)
- `$OUT/systemsketch-mcp` — `@Osama-SysEng/system-sketch-mcp` (`bin/systemsketch-mcp.mjs`, `"mcpName": "io.github.Osama-SysEng/system-sketch-mcp"`)

Pack tarballs without publishing and inspect their contents and SHA-256 digests:

```bash
(cd "$OUT/systemsketch" && npm pack)
(cd "$OUT/systemsketch-mcp" && npm pack)
ls -lh "$OUT"/systemsketch/*.tgz "$OUT"/systemsketch-mcp/*.tgz
shasum -a 256 "$OUT"/systemsketch/tt-a1i-systemsketch-*.tgz
```

Run quick smoke checks directly from the staged packages:

```bash
node "$OUT/systemsketch/bin/systemsketch.mjs" --help
node "$OUT/systemsketch/bin/systemsketch.mjs" validate architecture systemsketch/examples/web-app.architecture.json --json
printf '%s\n%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"smoke","version":"0.0.0"}}}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}' \
  | node "$OUT/systemsketch-mcp/bin/systemsketch-mcp.mjs"
```

Run the automated bundle contract suite:

```bash
node --test test/npm-homebrew-bundle.test.mjs
```

## 2. Publish to npmjs.com and Verify on the MCP Registry

Ensure you are logged into npm as the maintainer for the `@tt-a1i` scope (`npm whoami`) and publishing from a clean release tag commit where `systemsketch/package.json` and `server.json` carry the same stable SemVer version.

```bash
# Publish CLI package
(cd "$OUT/systemsketch" && npm publish --access public)

# Publish standalone MCP server package
(cd "$OUT/systemsketch-mcp" && npm publish --access public)
```

For prerelease versions (e.g. `3.4.1-dev.1`), pass `--tag next` so `latest` remains on the latest stable release.

### Verify on `registry.modelcontextprotocol.io`

`build-npm-packages.mjs` writes `"mcpName": "io.github.Osama-SysEng/system-sketch-mcp"` into `@Osama-SysEng/system-sketch-mcp/package.json` and asserts it matches `server.json` before staging.

After `@Osama-SysEng/system-sketch-mcp` is live on npm:

```bash
# Verify server.json matches the published version and namespace
node -e 'const s = require("./server.json"); console.log(s.name, s.version, s.packages[0]);'

# Authenticate via GitHub OAuth/OIDC for io.github.tt-a1i and publish
mcp-publisher login github
mcp-publisher publish
```

## 3. Update `tt-a1i/homebrew-tap` (`Formula/systemsketch.rb`)

Download the published `@Osama-SysEng/system-sketch` npm tarball (or use the exact `.tgz` published above) and compute its SHA-256:

```bash
VERSION="$(node -p 'require("./systemsketch/package.json").version')"
URL="https://registry.npmjs.org/@Osama-SysEng/system-sketch/-/systemsketch-${VERSION}.tgz"
TARBALL="$(mktemp)"
curl -fsSL "$URL" -o "$TARBALL"
SHA256="$(shasum -a 256 "$TARBALL" | awk '{print $1}')"
rm -f "$TARBALL"

node scripts/build-homebrew-formula.mjs \
  --version "$VERSION" \
  --url "$URL" \
  --sha256 "$SHA256" \
  --out /path/to/homebrew-tap/Formula/systemsketch.rb
```

Validate and push to `tt-a1i/homebrew-tap`:

```bash
ruby -c /path/to/homebrew-tap/Formula/systemsketch.rb
brew audit --strict --formula /path/to/homebrew-tap/Formula/systemsketch.rb
# Then commit and push Formula/systemsketch.rb in tt-a1i/homebrew-tap
```

End-user installation:

```bash
brew tap tt-a1i/tap
brew install systemsketch
systemsketch --help
```

## 4. Free Directory Submission Checklist

After `@Osama-SysEng/system-sketch`, `@Osama-SysEng/system-sketch-mcp`, and the MCP Registry entry are live:

- [ ] **Glama** (`https://glama.ai/mcp/servers`) — submit `https://github.com/Osama-SysEng/system-sketch` (`io.github.Osama-SysEng/system-sketch-mcp`, `@Osama-SysEng/system-sketch-mcp`)
- [ ] **PulseMCP** (`https://www.pulsemcp.com/submit`) — submit `io.github.Osama-SysEng/system-sketch-mcp`
- [ ] **Smithery** (`https://smithery.ai/new`) — connect `Osama-SysEng/system-sketch` stdio MCP server (`npx -y @Osama-SysEng/system-sketch-mcp`)
- [ ] **cursor.directory** (`https://cursor.directory`) — submit official SystemSketch MCP & Skill entry pointing to https://github.com/Osama-SysEng/system-sketch
- [ ] **Claude Directory** (`https://claude.ai/directory/manage`) — submit using `.claude-plugin/marketplace.json` and `.claude-plugin/plugin.json`
