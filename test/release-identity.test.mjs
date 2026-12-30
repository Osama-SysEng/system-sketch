import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const checker = path.join(repoRoot, 'scripts', 'check-release-identity.mjs');
const koreanDevelopmentBadge = '![개발 버전](https://img.shields.io/badge/version-2.13.0--dev.0-blue)';
const koreanDevelopmentMarker = '**현재 개발 버전:** `v2.13.0-dev.0`';

function writeFile(root, relativePath, content) {
  const target = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}

function runCheck(root) {
  return spawnSync(process.execPath, [checker, '--root', root], {
    encoding: 'utf8',
  });
}

function stableUpdateManifest(version) {
  return JSON.stringify({
    schemaVersion: 1,
    skillId: 'systemsketch',
    channel: 'stable',
    version,
    publishedAt: '2026-07-29T00:00:00Z',
    source: {
      repository: 'https://github.com/Osama-SysEng/system-sketch',
      ref: `v${version}`,
      treeSha: 'a'.repeat(40),
    },
    artifact: { sha256: 'b'.repeat(64) },
    summary: 'Published stable release.',
    releaseNotes: `https://github.com/Osama-SysEng/system-sketch/releases/tag/v${version}`,
    severity: 'normal',
  });
}

function writeValidDevelopmentFixture(root, overrides = {}) {
  const version = '2.13.0-dev.0';
  const english = [
    '![Development Version](https://img.shields.io/badge/version-2.13.0--dev.0-blue)',
    '',
    `Current development version: \`v${version}\``,
    '',
  ].join('\n');
  const chinese = [
    '![开发版本](https://img.shields.io/badge/version-2.13.0--dev.0-blue)',
    '',
    `当前开发版本：\`v${version}\``,
    '',
  ].join('\n');
  const japanese = [
    '![開発版](https://img.shields.io/badge/version-2.13.0--dev.0-blue)',
    '',
    `現在の開発版: \`v${version}\``,
    '',
  ].join('\n');
  const files = {
    'systemsketch/package.json': JSON.stringify({ version }),
    'systemsketch/package-lock.json': JSON.stringify({ version, packages: { '': { version } } }),
    'systemsketch/skill-release.json': JSON.stringify({
      schemaVersion: 1,
      skillId: 'systemsketch',
      channel: 'development',
      version,
      source: { repository: 'https://github.com/Osama-SysEng/system-sketch' },
      updateManifestUrl: 'https://raw.githubusercontent.com/Osama-SysEng/system-sketch/main/docs/skill-updates/systemsketch/stable.json',
    }),
    'docs/skill-updates/systemsketch/stable.json': stableUpdateManifest('2.12.0'),
    'systemsketch/SKILL.md': '---\nmetadata:\n  version: "2.13"\n---\n',
    'systemsketch-pr/SKILL.md': '---\nmetadata:\n  version: "2.13"\n---\n',
    'systemsketch/assets/template.html': '<meta name="generator" content="systemsketch 2.13.0-dev.0">',
    'CHANGELOG.md': [
      '# Changelog',
      '',
      '## [Unreleased]',
      '',
      `> Development identity: \`v${version}\`. Not a stable release.`,
      '',
      '### Added',
      '- Real unreleased work.',
      '',
      '## [2.12.0] — 2026-07-23',
      '',
    ].join('\n'),
    'README.md': english,
    'README_EN.md': english,
    'README_ZH.md': chinese,
    'README_JA.md': japanese,
    'README_KO.md': `${koreanDevelopmentBadge}\n\n${koreanDevelopmentMarker}\n`,
    'ROADMAP.md': `The current development line is \`v${version}\`; it contains the work under Changelog Unreleased and is not a stable release.`,
  };
  for (const [relativePath, content] of Object.entries({ ...files, ...overrides })) {
    writeFile(root, relativePath, content);
  }
}

function writeValidStableFixture(root, overrides = {}) {
  const version = '2.13.0';
  const english = [
    '![Stable Version](https://img.shields.io/badge/version-2.13.0-blue)',
    '',
    `Current stable version: \`v${version}\``,
    '',
  ].join('\n');
  const chinese = [
    '![稳定版本](https://img.shields.io/badge/version-2.13.0-blue)',
    '',
    `当前稳定版本：\`v${version}\``,
    '',
  ].join('\n');
  const japanese = [
    '![安定版](https://img.shields.io/badge/version-2.13.0-blue)',
    '',
    `現在の安定版: \`v${version}\``,
    '',
  ].join('\n');
  const files = {
    'systemsketch/package.json': JSON.stringify({ version }),
    'systemsketch/package-lock.json': JSON.stringify({ version, packages: { '': { version } } }),
    'systemsketch/skill-release.json': JSON.stringify({
      schemaVersion: 1,
      skillId: 'systemsketch',
      channel: 'stable',
      version,
      source: { repository: 'https://github.com/Osama-SysEng/system-sketch' },
      updateManifestUrl: 'https://raw.githubusercontent.com/Osama-SysEng/system-sketch/main/docs/skill-updates/systemsketch/stable.json',
    }),
    'docs/skill-updates/systemsketch/stable.json': stableUpdateManifest(version),
    'systemsketch/SKILL.md': '---\nmetadata:\n  version: "2.13"\n---\n',
    'systemsketch-pr/SKILL.md': '---\nmetadata:\n  version: "2.13"\n---\n',
    'systemsketch/assets/template.html': '<meta name="generator" content="systemsketch 2.13.0">',
    'CHANGELOG.md': [
      '# Changelog',
      '',
      '## [Unreleased]',
      '',
      '## [2.13.0] — 2026-07-29',
      '- Published work.',
      '',
    ].join('\n'),
    'README.md': english,
    'README_EN.md': english,
    'README_ZH.md': chinese,
    'README_JA.md': japanese,
    'README_KO.md': `![안정 버전](https://img.shields.io/badge/version-2.13.0-blue)\n\n**현재 안정 버전:** \`v${version}\`\n`,
    'ROADMAP.md': `The current stable version is \`v${version}\`.`,
  };
  for (const [relativePath, content] of Object.entries({ ...files, ...overrides })) {
    writeFile(root, relativePath, content);
  }
}

test('an empty Unreleased section accepts a coherent stable release identity', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidStableFixture(fixture);

    const result = runCheck(fixture);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /release identity ok: 2\.13\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('stable release preparation allows only the immediate prior public manifest', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    const changelog = [
      '# Changelog',
      '',
      '## [Unreleased]',
      '',
      '## [2.13.0] — 2026-07-29',
      '- Release being prepared.',
      '',
      '## [2.12.0] — 2026-07-23',
      '- Previously published release.',
      '',
    ].join('\n');
    writeValidStableFixture(fixture, {
      'CHANGELOG.md': changelog,
      'docs/skill-updates/systemsketch/stable.json': stableUpdateManifest('2.12.0'),
    });

    const prior = runCheck(fixture);
    assert.equal(prior.status, 0, prior.stderr);

    writeFile(fixture, 'docs/skill-updates/systemsketch/stable.json', stableUpdateManifest('2.11.0'));
    const stale = runCheck(fixture);
    assert.notEqual(stale.status, 0);
    assert.match(stale.stderr, /immediate prior v2\.12\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('the embedded update identity must match the package release exactly', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture, {
      'systemsketch/skill-release.json': JSON.stringify({
        schemaVersion: 1,
        skillId: 'systemsketch',
        channel: 'stable',
        version: '2.12.0',
        source: { repository: 'https://example.com/untrusted/systemsketch' },
        updateManifestUrl: 'https://example.com/latest.json',
      }),
    });

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /systemsketch\/skill-release\.json must identify systemsketch 2\.13\.0-dev\.0 as development/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('the companion PR Skill metadata follows the same package minor identity', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture, {
      'systemsketch-pr/SKILL.md': '---\nmetadata:\n  version: "2.12"\n---\n',
    });

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /systemsketch-pr\/SKILL\.md metadata version 2\.12 must map to package 2\.13\.0-dev\.0 as 2\.13/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('a reduced checkout without the companion PR Skill, server.json or llms.txt still validates core identity', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidStableFixture(fixture);
    fs.rmSync(path.join(fixture, 'systemsketch-pr'), { recursive: true, force: true });

    const result = runCheck(fixture);
    assert.equal(result.status, 0, result.stderr);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('the Claude Code plugin manifest tracks the exact package version when present', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture, {
      '.claude-plugin/plugin.json': JSON.stringify({ name: 'systemsketch', version: '2.13.0-dev.0' }),
    });
    const ok = runCheck(fixture);
    assert.equal(ok.status, 0, ok.stderr);

    writeFile(fixture, '.claude-plugin/plugin.json', JSON.stringify({ name: 'systemsketch', version: '2.12.0' }));
    const stale = runCheck(fixture);
    assert.notEqual(stale.status, 0);
    assert.match(stale.stderr, /\.claude-plugin\/plugin\.json version 2\.12\.0 must match package 2\.13\.0-dev\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('both MCP registry versions must match the complete package identity when server.json is present', t => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  const version = '2.13.0-dev.0';
  const manifest = { version, packages: [{ version }] };
  writeValidDevelopmentFixture(fixture, { 'server.json': JSON.stringify(manifest) });
  const valid = runCheck(fixture);
  assert.equal(valid.status, 0, valid.stderr);
  for (const change of [{ version: '2.13.0' }, { packages: [{ version: '2.12.0' }] }, { packages: [] }]) {
    writeFile(fixture, 'server.json', JSON.stringify({ ...manifest, ...change }));
    const result = runCheck(fixture);
    assert.equal(result.status, 1, JSON.stringify(change));
    assert.match(result.stderr, /server\.json.*2\.13\.0-dev\.0/);
  }
});

test('llms.txt must carry one exact package version line when present', t => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  writeValidStableFixture(fixture, { 'llms.txt': '# SystemSketch\r\nVersion: 2.13.0\r\n' });
  const valid = runCheck(fixture);
  assert.equal(valid.status, 0, valid.stderr);
  for (const content of ['# SystemSketch', 'Version: 2.13.0-dev.0', 'Version: 2.13.0\nVersion: 2.12.0']) {
    writeFile(fixture, 'llms.txt', content);
    const result = runCheck(fixture);
    assert.equal(result.status, 1, content);
    assert.match(result.stderr, /llms\.txt.*Version: 2\.13\.0/);
  }
});

test('the published update manifest must track the newest stable changelog release', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture, {
      'docs/skill-updates/systemsketch/stable.json': stableUpdateManifest('2.11.0'),
    });

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /stable\.json must describe the newest published stable v2\.12\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('the published update manifest must use a canonical UTC timestamp', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    const manifest = JSON.parse(stableUpdateManifest('2.12.0'));
    manifest.publishedAt = '2026-07-29T08:00:00+08:00';
    writeValidDevelopmentFixture(fixture, {
      'docs/skill-updates/systemsketch/stable.json': JSON.stringify(manifest),
    });

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /stable\.json must describe the newest published stable v2\.12\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('package identities reject leading-zero core and prerelease identifiers', () => {
  for (const version of ['02.13.0', '2.13.0-dev.01']) {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
    try {
      writeValidDevelopmentFixture(fixture, {
        'systemsketch/package.json': JSON.stringify({ version }),
      });
      const result = runCheck(fixture);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /not a supported SemVer identity/, version);
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  }
});

test('the newest stable release is selected by SemVer rather than changelog order', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture, {
      'CHANGELOG.md': [
        '# Changelog',
        '',
        '## [Unreleased]',
        '',
        '> Development identity: `v2.13.0-dev.0`. Not a stable release.',
        '',
        '### Added',
        '- Real unreleased work.',
        '',
        '## [2.11.0] — 2026-07-16',
        '',
        '## [2.12.0] — 2026-07-23',
        '',
      ].join('\n'),
    });

    const result = runCheck(fixture);
    assert.equal(result.status, 0, result.stderr);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('real Unreleased changes cannot reuse a stable published package identity', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeFile(fixture, 'systemsketch/package.json', JSON.stringify({ version: '2.12.0' }));
    writeFile(fixture, 'CHANGELOG.md', [
      '# Changelog',
      '',
      '## [Unreleased]',
      '',
      '### Added',
      '- Real unreleased work.',
      '',
      '## [2.12.0] — 2026-07-23',
      '',
    ].join('\n'));

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Unreleased changes require a prerelease package version/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('package, lockfile, Skill metadata, escaped Shields badge, and public docs share one development identity', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeFile(fixture, 'systemsketch/package.json', JSON.stringify({ version: '2.13.0-dev.0' }));
    writeFile(fixture, 'systemsketch/package-lock.json', JSON.stringify({
      version: '2.12.0',
      packages: { '': { version: '2.12.0' } },
    }));
    writeFile(fixture, 'systemsketch/SKILL.md', '---\nmetadata:\n  version: "2.12"\n---\n');
    writeFile(fixture, 'CHANGELOG.md', [
      '# Changelog',
      '',
      '## [Unreleased]',
      '',
      '### Added',
      '- Real unreleased work.',
      '',
      '## [2.12.0] — 2026-07-23',
      '',
    ].join('\n'));
    const staleEnglish = [
      '![Version](https://img.shields.io/badge/version-2.13.0-blue)',
      '',
      'SystemSketch 2.12 includes unreleased capabilities.',
    ].join('\n');
    writeFile(fixture, 'README.md', staleEnglish);
    writeFile(fixture, 'README_EN.md', staleEnglish);
    writeFile(fixture, 'README_ZH.md', '![Version](https://img.shields.io/badge/version-2.13.0-blue)\n\nSystemSketch 2.12 包含未发布能力。\n');
    writeFile(fixture, 'README_JA.md', '![Version](https://img.shields.io/badge/version-2.13.0-blue)\n\nSystemSketch 2.12 は未リリース機能を含みます。\n');

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /package-lock\.json must match 2\.13\.0-dev\.0/);
    assert.match(result.stderr, /SKILL\.md metadata version 2\.12 must map to package 2\.13\.0-dev\.0/);
    assert.match(result.stderr, /README\.md must advertise development identity v2\.13\.0-dev\.0/);
    assert.match(result.stderr, /README_JA\.md must advertise development identity v2\.13\.0-dev\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('README rejects any stale version badge even when a matching badge is also present', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    const mixed = [
      '![Version](https://img.shields.io/badge/version-2.13.0--dev.0-blue)',
      '![Stale](https://img.shields.io/badge/version-2.12.0-gray)',
      '',
      'Current development version: `v2.13.0-dev.0`',
      '',
    ].join('\n');
    writeValidDevelopmentFixture(fixture, { 'README.md': mixed, 'README_EN.md': mixed });

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /found badge versions: 2\.13\.0-dev\.0, 2\.12\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('Raven is not a README agent-switcher target', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    const withRaven = [
      '![Version](https://img.shields.io/badge/version-2.13.0--dev.0-blue)',
      '',
      'Current development version: `v2.13.0-dev.0`',
      '<pre>npx skills add Osama-SysEng/system-sketch --agent raven</pre>',
      '',
    ].join('\n');
    writeValidDevelopmentFixture(fixture, { 'README.md': withRaven, 'README_EN.md': withRaven });
    fs.appendFileSync(path.join(fixture, 'README_KO.md'), '[Raven](https://github.com/Osama-SysEng/system-sketch/start?agent=raven)\n');

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /README\.md: Raven is not an agent-switcher target/);
    assert.match(result.stderr, /README_KO\.md: Raven is not an agent-switcher target/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('the Japanese README must carry its own development marker, not the English one', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture, {
      'README_JA.md': [
        '![開発版](https://img.shields.io/badge/version-2.13.0--dev.0-blue)',
        '',
        'Current development version: `v2.13.0-dev.0`',
        '',
      ].join('\n'),
    });

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /README_JA\.md must advertise development identity v2\.13\.0-dev\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('the Korean README requires both an exact escaped badge and its own development marker', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture);
    const valid = runCheck(fixture);
    assert.equal(valid.status, 0, valid.stderr);
    for (const [badge, marker] of [
      ['', koreanDevelopmentMarker],
      [koreanDevelopmentBadge.replace('--dev', '-dev'), koreanDevelopmentMarker],
      [koreanDevelopmentBadge.replace('2.13', '2.12'), koreanDevelopmentMarker],
      [koreanDevelopmentBadge, '**현재 개발 버전:** `v2.12.0-dev.0`'],
      [koreanDevelopmentBadge, '**현재 안정 버전:** `v2.13.0-dev.0`'],
      [koreanDevelopmentBadge, 'Current development version: `v2.13.0-dev.0`'],
    ]) {
      writeFile(fixture, 'README_KO.md', `${badge}\n\n${marker}\n`);
      const stale = runCheck(fixture);
      assert.notEqual(stale.status, 0, `${badge} ${marker}`);
      assert.match(stale.stderr, /README_KO\.md must advertise development identity v2\.13\.0-dev\.0/);
    }
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('release identity requires the quoted core Skill version and exact generator tag', (t) => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  writeValidDevelopmentFixture(fixture, {
    'systemsketch/SKILL.md': '---\nmetadata:\n  version: 2.13\n---\n',
    'systemsketch/assets/template.html': '<meta name="generator" content="systemsketch 2.13.0-dev.0" />',
  });

  const result = runCheck(fixture);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /systemsketch\/SKILL\.md metadata version/);
  assert.match(result.stderr, /systemsketch\/assets\/template\.html generator/);
});

test('renderer template generator carries the complete package prerelease identity', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture, {
      'systemsketch/assets/template.html': '<meta name="generator" content="systemsketch 2.12.0">',
    });

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /systemsketch\/assets\/template\.html generator must be systemsketch 2\.13\.0-dev\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});

test('roadmap current identity follows the package release state', () => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'systemsketch-release-identity-'));
  try {
    writeValidDevelopmentFixture(fixture, {
      'ROADMAP.md': 'The current development line is `v2.12.0`; it is not a stable release.',
    });

    const result = runCheck(fixture);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /ROADMAP\.md must declare the current development line as v2\.13\.0-dev\.0/);
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});
