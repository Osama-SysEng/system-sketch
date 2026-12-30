import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repository = 'https://github.com/Osama-SysEng/system-sketch';
const discovery = `npx -y skills@latest add ${repository} --list --full-depth`;
const projectInstall = `npx -y skills@latest add ${repository} --skill systemsketch --skill systemsketch-pr --agent codex --copy --yes`;

function read(relativePath) {
  return fs.readFileSync(path.join(repoRoot, relativePath), 'utf8');
}

test('llms.txt states the package version and bounded, confirmed install procedure', () => {
  const version = JSON.parse(read('systemsketch/package.json')).version;
  const root = read('llms.txt');
  assert.ok(root.split('\n').includes(`Version: ${version}`));
  assert.ok(root.includes(`Repository: ${repository}`));
  assert.ok(root.includes(discovery));
  assert.ok(root.includes(projectInstall));
  assert.match(root, /Confirm the target agent and scope/);
  assert.match(root, /exactly `systemsketch` and `systemsketch-pr`/);
  assert.match(root, /unmanaged destination already exists/);
  assert.match(root, /systemsketch\.mjs doctor/);
  assert.match(root, /read-only/);
  assert.ok(root.length < 4000, 'llms.txt should stay a bounded agent brief');
});

test('README explains known targets and a generic fallback without claiming universal native support', () => {
  const readme = read('README.md');
  const guide = read('systemsketch/references/agent-compatibility.md');
  assert.ok(readme.includes(`npx -y skills@latest add ${repository}`));
  assert.ok(readme.includes('--skill systemsketch --skill systemsketch-pr --agent codex --copy --yes'));
  assert.match(readme, /Claude Code, Codex CLI, Cursor, OpenCode, GitHub Copilot, and Devin/);
  assert.match(readme, /Any other agent/);
  assert.match(readme, /makes no network calls or file changes/);
  assert.match(readme, /Node\.js 18\+/);
  assert.match(guide, /recognized: false/);
  assert.match(guide, /does not probe the host/);
});

test('English README mirror is byte-identical and each localized README names the new version', () => {
  assert.equal(read('README_EN.md'), read('README.md'));
  for (const [file, marker] of [
    ['README_ZH.md', '当前开发版本：`v0.1.0-dev.0`'],
    ['README_JA.md', '現在の開発版: `v0.1.0-dev.0`'],
    ['README_KO.md', '현재 개발 버전: `v0.1.0-dev.0`'],
  ]) assert.ok(read(file).includes(marker), `${file} must identify the development version`);
});
