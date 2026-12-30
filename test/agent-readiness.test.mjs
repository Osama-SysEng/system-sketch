import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from './helpers/cli.mjs';

test('agents JSON lists only verified Skills CLI targets and makes no changes', () => {
  const result = run(['agents', '--json']);
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.product, 'SystemSketch');
  assert.deepEqual(report.supported.map(({ id }) => id), [
    'claude-code', 'codex', 'cursor', 'opencode', 'github-copilot', 'devin',
  ]);
  assert.ok(report.supported.every(({ installCommand }) => installCommand.includes('--copy --yes')));
  assert.match(report.safety, /no network requests/);
  assert.match(report.safety, /changes no files/);
});

test('agents guide prints a project-scoped command for a verified target', () => {
  const result = run(['agents', '--agent', 'codex', '--json']);
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.mode, 'skills-cli-target');
  assert.equal(report.agent.recognized, true);
  assert.match(report.installCommand, /--agent codex/);
  assert.doesNotMatch(report.installCommand, /--global/);
  assert.match(report.safety, /installs nothing/);
});

test('unknown agents receive an honest generic fallback, not a compatibility claim', () => {
  const result = run(['agents', '--agent', 'my-agent', '--json']);
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.mode, 'generic-skill');
  assert.equal(report.agent.recognized, false);
  assert.equal(report.installCommand, null);
  assert.match(report.genericFallback[0], /check whether the Skills CLI recognizes/);
  assert.match(report.genericFallback[2], /copy the systemsketch directory/);
  assert.match(report.genericFallback[3], /Node\.js 18\+/);
});

test('agents rejects missing and unsafe agent identifiers', () => {
  const missing = run(['agents', '--agent']);
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /requires an agent ID/);

  const unsafe = run(['agents', '--agent', '../other']);
  assert.notEqual(unsafe.status, 0);
  assert.match(unsafe.stderr, /only letters, numbers/);
});
