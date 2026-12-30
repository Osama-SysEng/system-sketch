#!/usr/bin/env node

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const START_INSTALL_URL = 'https://github.com/Osama-SysEng/system-sketch#install-for-an-agent';
const PROJECT_INSTALL_COMMAND = 'npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch --skill systemsketch --copy';
const GLOBAL_INSTALL_COMMAND = 'npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch --skill systemsketch --global --copy';
const args = process.argv.slice(2);
const wantsJson = args.includes('--json');
const here = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(here, '..');
const home = process.env.HOME || process.env.USERPROFILE || os.homedir();

function isFile(candidate) {
  try {
    return fs.statSync(candidate).isFile();
  } catch {
    return false;
  }
}

function siblingCandidates() {
  return [path.resolve(skillRoot, '..', 'systemsketch', 'bin', 'systemsketch.mjs')];
}

function globalCandidates() {
  return [
    path.join(home, '.agents', 'skills', 'systemsketch', 'bin', 'systemsketch.mjs'),
    path.join(home, '.codex', 'skills', 'systemsketch', 'bin', 'systemsketch.mjs'),
    path.join(home, '.claude', 'skills', 'systemsketch', 'bin', 'systemsketch.mjs'),
    path.join(home, '.cursor', 'skills', 'systemsketch', 'bin', 'systemsketch.mjs'),
    path.join(home, '.config', 'devin', 'skills', 'systemsketch', 'bin', 'systemsketch.mjs'),
    path.join(home, '.gemini', 'config', 'skills', 'systemsketch', 'bin', 'systemsketch.mjs'),
    path.join(home, '.gemini', 'antigravity', 'skills', 'systemsketch', 'bin', 'systemsketch.mjs'),
  ];
}

function resolveCore() {
  const explicit = process.env.SYSTEMSKETCH_BIN;
  if (explicit && explicit.trim()) {
    const resolved = path.resolve(explicit);
    if (!isFile(resolved)) {
      return {
        error: `SYSTEMSKETCH_BIN points to a missing systemsketch CLI: ${resolved}`,
        searched: [resolved],
      };
    }
    return { core: resolved, searched: [resolved] };
  }
  const searched = [...siblingCandidates(), ...globalCandidates()];
  const core = searched.find(isFile);
  return core ? { core, searched } : { error: null, searched };
}

function missingCore({ error, searched }) {
  const message = error
    ? `${error}. Install the systemsketch core Skill or point SYSTEMSKETCH_BIN at its bin/systemsketch.mjs.`
    : 'The systemsketch core Skill was not found. Install it or point SYSTEMSKETCH_BIN at its bin/systemsketch.mjs.';
  const supportedFixes = [
    `choose your explicit --agent flag and scope at ${START_INSTALL_URL} (use --skill systemsketch to add the core Skill); inside agent sessions Skills CLI may skip prompts, so pass --global explicitly for global installs`,
    `project-scoped core install (run in the target repository; required for Devin on native Windows): ${PROJECT_INSTALL_COMMAND}`,
    `global core install (omit --global on native Windows for Devin): ${GLOBAL_INSTALL_COMMAND}`,
    'set SYSTEMSKETCH_BIN to the absolute path of systemsketch/bin/systemsketch.mjs, then rerun',
  ];
  if (wantsJson) {
    console.log(JSON.stringify({
      schemaVersion: 1,
      ok: false,
      command: 'systemsketch-pr',
      diagnostics: [{
        code: 'systemsketch-pr/core-skill-missing',
        severity: 'error',
        message,
        evidence: { searched },
        supportedFixes,
      }],
    }, null, 2));
  } else {
    console.error([
      `systemsketch-pr: ${message}`,
      '',
      `Choose your exact --agent flag and scope at ${START_INSTALL_URL} (with --skill systemsketch).`,
      'Inside agent sessions Skills CLI may skip prompts, so pass the matching scope explicitly:',
      '  Project install (run in the target repository; required for Devin on native Windows):',
      `    ${PROJECT_INSTALL_COMMAND}`,
      '  Global install (omit --global on native Windows for Devin):',
      `    ${GLOBAL_INSTALL_COMMAND}`,
      '',
      'Or point at an existing checkout or installation:',
      '  SYSTEMSKETCH_BIN=/absolute/path/to/systemsketch/bin/systemsketch.mjs systemsketch-pr <command>',
    ].join('\n'));
  }
  process.exitCode = 1;
}

const resolved = resolveCore();
if (!resolved.core) {
  missingCore(resolved);
} else if (args.length === 1 && args[0] === '--review-guide') {
  // Follow the CLI itself, including an SYSTEMSKETCH_BIN symlink, as Node does for imports.
  const root = path.resolve(path.dirname(fs.realpathSync(resolved.core)), '..');
  const guide = path.join(root, 'references', 'pr-review.md');
  if (isFile(guide)) {
    console.log(guide);
  } else {
    console.error('systemsketch-pr/review-guide-missing: expected the core PR guide at ' + guide);
    process.exitCode = 1;
  }
} else {
  const result = spawnSync(process.execPath, [resolved.core, ...args], { stdio: 'inherit' });
  if (result.error) {
    console.error(`systemsketch-pr: could not start ${resolved.core}: ${result.error.message}`);
    process.exitCode = 1;
  } else {
    process.exitCode = result.status ?? 1;
  }
}
