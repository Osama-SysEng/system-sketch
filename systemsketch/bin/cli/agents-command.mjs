import { cliConsole, fail } from './runtime.mjs';

const REPOSITORY = 'https://github.com/Osama-SysEng/system-sketch';
const TARGETS = [
  { id: 'claude-code', name: 'Claude Code' },
  { id: 'codex', name: 'Codex CLI' },
  { id: 'cursor', name: 'Cursor' },
  { id: 'opencode', name: 'OpenCode' },
  { id: 'github-copilot', name: 'GitHub Copilot' },
  { id: 'devin', name: 'Devin' },
];

function parseArgs(args) {
  let agent;
  let json = false;
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === '--json') {
      json = true;
      continue;
    }
    if (arg === '--agent') {
      agent = args[index + 1];
      if (!agent || agent.startsWith('--')) fail('agents --agent requires an agent ID.');
      index += 1;
      continue;
    }
    fail(`Unknown agents option "${arg}".`);
  }
  if (agent && !/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(agent)) {
    fail('Agent IDs may contain only letters, numbers, dot, underscore, and hyphen.');
  }
  return { agent, json };
}

function reportFor(agent) {
  const selected = TARGETS.find((target) => target.id === agent);
  const supported = TARGETS.map((target) => ({ ...target, installCommand:
    `npx -y skills@latest add ${REPOSITORY} --skill systemsketch --agent ${target.id} --copy --yes` }));
  return {
    product: 'SystemSketch',
    repository: REPOSITORY,
    mode: agent ? (selected ? 'skills-cli-target' : 'generic-skill') : 'list',
    agent: agent ? { id: agent, name: selected?.name ?? agent, recognized: Boolean(selected) } : null,
    supported,
    installCommand: selected
      ? `npx -y skills@latest add ${REPOSITORY} --skill systemsketch --agent ${selected.id} --copy --yes`
      : null,
    genericFallback: agent && !selected ? [
      `First check whether the Skills CLI recognizes this agent: npx -y skills@latest add ${REPOSITORY} --list --full-depth`,
      'If it is listed, use the same add command with --agent <agent-id> and the desired --global or project scope.',
      'Otherwise copy the systemsketch directory into the agent\'s documented Skills directory and ask it to read SKILL.md.',
      'The agent must be able to run Node.js 18+ and execute node <skill-root>/bin/systemsketch.mjs.',
    ] : [],
    safety: 'Read-only guidance: this command makes no network requests, reads no agent configuration, installs nothing, and changes no files.',
  };
}

export function commandAgents(args) {
  const { agent, json } = parseArgs(args);
  const report = reportFor(agent);
  if (json) {
    cliConsole().log(JSON.stringify(report, null, 2));
    return;
  }
  const output = cliConsole();
  if (!agent) {
    output.log('SystemSketch agent targets (no installation performed):');
    for (const target of report.supported) output.log(`- ${target.name} (${target.id})`);
    output.log('\nFor an unlisted agent, run: systemsketch agents --agent <agent-id>');
    output.log(report.safety);
    return;
  }
  output.log(`SystemSketch readiness guide: ${report.agent.name} (${report.mode})`);
  if (report.installCommand) {
    output.log(`Project install command:\n${report.installCommand}`);
    output.log('Add --global only when you want a user-wide installation.');
  } else {
    output.log('This agent is not in the built-in target list; compatibility is not claimed.');
    report.genericFallback.forEach((line, index) => output.log(`${index + 1}. ${line}`));
  }
  output.log(report.safety);
}
