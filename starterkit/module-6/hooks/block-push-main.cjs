const fs = require('node:fs');
const { execSync } = require('node:child_process');

const BESCHERMD = ['main', 'master'];

function toestaan() {
  process.stdout.write('{}');
}

function weigeren(reden) {
  process.stdout.write(JSON.stringify({
    permissionDecision: 'deny',
    permissionDecisionReason: reden,
  }));
}

function huidigeBranch() {
  try {
    return execSync('git branch --show-current', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

function beoordeel(event) {
  const tekst = JSON.stringify(event.toolArgs ?? {});
  const pushes = tekst.match(/git\s+push[^"\\;&|\n]*/g) ?? [];
  if (pushes.length === 0) return null;

  for (const push of pushes) {
    if (/(^|\s)(--force|--force-with-lease|-f)(\s|=|$)/.test(push)) {
      return 'Force push is niet toegestaan.';
    }

    if (BESCHERMD.some((branch) =>
      new RegExp(`(^|[\\s:/])${branch}(\\s|$)`).test(push))) {
      return 'Direct pushen naar main is niet toegestaan. Werk op een branch en open een pull request.';
    }

    if (/^git\s+push(\s+(-u|--set-upstream))?(\s+origin)?\s*$/.test(push.trim())
        && BESCHERMD.includes(huidigeBranch())) {
      return 'Je staat op main. Direct pushen naar main is niet toegestaan.';
    }
  }

  return null;
}

try {
  const invoer = fs.readFileSync(0, 'utf8');
  const reden = beoordeel(JSON.parse(invoer || '{}'));
  if (reden) weigeren(reden);
  else toestaan();
} catch {
  toestaan();
}
