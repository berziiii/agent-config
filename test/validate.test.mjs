import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, readlinkSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function walkMarkdown(dir, out = []) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules') continue;
    const full = join(dir, ent.name);
    if (ent.isDirectory()) walkMarkdown(full, out);
    else if (ent.isFile() && ent.name.endsWith('.md')) out.push(full);
  }
  return out;
}

test('all skills have valid frontmatter, concise SKILL.md, and zero broken relative Markdown links', () => {
  const skillsDir = join(REPO_ROOT, 'skills');
  const skillDirs = readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  assert.ok(skillDirs.length >= 6);

  for (const d of skillDirs) {
    const skillPath = join(skillsDir, d.name, 'SKILL.md');
    assert.ok(existsSync(skillPath), `missing ${skillPath}`);
    const text = readFileSync(skillPath, 'utf8');
    const fmMatch = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    assert.ok(fmMatch, `${d.name}/SKILL.md missing frontmatter`);
    const nameMatch = fmMatch[1].match(/^name:\s*(.+)$/m);
    const descMatch = fmMatch[1].match(/^description:\s*(.+)$/m);
    assert.equal(nameMatch?.[1]?.trim().replace(/^["']|["']$/g, ''), d.name);
    assert.ok(descMatch?.[1]?.trim().length > 20, `${d.name}/SKILL.md description too short`);
    assert.ok(text.split('\n').length <= 150, `${d.name}/SKILL.md exceeds 150 lines`);
  }

  const broken = [];
  for (const md of walkMarkdown(REPO_ROOT)) {
    const text = readFileSync(md, 'utf8');
    for (const m of text.matchAll(/\[[^\]]*\]\(([^)#]+)(?:#[^)]+)?\)/g)) {
      const target = m[1].trim();
      if (!target || target.includes('://') || target.startsWith('mailto:')) continue;
      const resolved = resolve(dirname(md), target);
      if (!existsSync(resolved)) broken.push(`${md} -> ${target}`);
    }
  }
  assert.deepEqual(broken, []);
});

test('skills stay portable without hardcoded user home paths or model-specific lock-in', () => {
  const homePathHits = [];
  for (const md of walkMarkdown(REPO_ROOT)) {
    const text = readFileSync(md, 'utf8');
    if (/\/Users\/[A-Za-z0-9._-]+\//.test(text)) homePathHits.push(md);
  }
  assert.deepEqual(homePathHits, []);

  const modelRe = /\b(opus|sonnet|haiku|gpt-\d|gemini|o3|o4)\b/i;
  const modelHits = [];
  for (const md of walkMarkdown(join(REPO_ROOT, 'skills'))) {
    const text = readFileSync(md, 'utf8');
    const m = text.match(modelRe);
    if (m) modelHits.push(`${md}: ${m[0]}`);
  }
  assert.deepEqual(modelHits, []);
});

test('setup.sh passes bash syntax check, supports dry-run/idempotent/backup installs, and blocks source self-aliasing', () => {
  execFileSync('bash', ['-n', join(REPO_ROOT, 'setup.sh')]);

  const fakeHome = mkdtempSync(join(tmpdir(), 'agent-cfg-home-'));
  try {
    const env = { ...process.env, HOME: fakeHome, CODEX_HOME: join(fakeHome, '.codex') };

    // 1. --dry-run creates no files
    const dry = spawnSync('bash', [join(REPO_ROOT, 'setup.sh'), '--dry-run'], { env, encoding: 'utf8' });
    assert.equal(dry.status, 0, dry.stderr);
    assert.equal(existsSync(join(fakeHome, '.pi')), false);
    assert.equal(existsSync(join(fakeHome, '.claude')), false);
    assert.equal(existsSync(join(fakeHome, '.codex')), false);

    // 2. Clean install links AGENTS.md, guidelines, and all skills into Pi, Claude, Codex
    const first = spawnSync('bash', [join(REPO_ROOT, 'setup.sh')], { env, encoding: 'utf8' });
    assert.equal(first.status, 0, first.stderr);
    assert.equal(readlinkSync(join(fakeHome, '.pi/agent/AGENTS.md')), join(REPO_ROOT, 'AGENTS.md'));
    assert.equal(readlinkSync(join(fakeHome, '.claude/CLAUDE.md')), join(REPO_ROOT, 'AGENTS.md'));
    assert.equal(readlinkSync(join(fakeHome, '.codex/skills/reviewer')), join(REPO_ROOT, 'skills/reviewer'));
    assert.equal(readlinkSync(join(fakeHome, '.claude/skills/driver')), join(REPO_ROOT, 'skills/driver'));

    // 3. Repeat run is idempotent
    const second = spawnSync('bash', [join(REPO_ROOT, 'setup.sh')], { env, encoding: 'utf8' });
    assert.equal(second.status, 0, second.stderr);
    assert.doesNotMatch(second.stdout, /^link:/m);

    // 4. Conflicting regular file skipped without --backup, backed up with --backup
    const conflictTarget = join(fakeHome, '.claude/CLAUDE.md');
    rmSync(conflictTarget);
    writeFileSync(conflictTarget, 'custom claude instructions\n');
    const skipRun = spawnSync('bash', [join(REPO_ROOT, 'setup.sh')], { env, encoding: 'utf8' });
    assert.equal(skipRun.status, 0);
    assert.match(skipRun.stdout, /skip: .*CLAUDE\.md/);
    assert.equal(lstatSync(conflictTarget).isSymbolicLink(), false);

    const bakRun = spawnSync('bash', [join(REPO_ROOT, 'setup.sh'), '--backup'], { env, encoding: 'utf8' });
    assert.equal(bakRun.status, 0, bakRun.stderr);
    assert.match(bakRun.stdout, /bak: .*CLAUDE\.md/);
    assert.equal(readlinkSync(conflictTarget), join(REPO_ROOT, 'AGENTS.md'));

    // 5. Regression: CODEX_HOME pointing at the repo checkout MUST fail before moving any source file
    const selfAlias = spawnSync('bash', [join(REPO_ROOT, 'setup.sh'), '--backup'], {
      env: { ...process.env, HOME: fakeHome, CODEX_HOME: REPO_ROOT },
      encoding: 'utf8',
    });
    assert.notEqual(selfAlias.status, 0);
    assert.match(selfAlias.stderr, /refusing/i);
    assert.equal(lstatSync(join(REPO_ROOT, 'AGENTS.md')).isSymbolicLink(), false);

    // 6. Regression: symlinked target skills parent pointing at repo/skills MUST fail without self-linking
    const aliasCodex = join(fakeHome, '.codex-alias');
    mkdirSync(aliasCodex, { recursive: true });
    symlinkSync(join(REPO_ROOT, 'skills'), join(aliasCodex, 'skills'));
    const parentAlias = spawnSync('bash', [join(REPO_ROOT, 'setup.sh'), '--backup'], {
      env: { ...process.env, HOME: fakeHome, CODEX_HOME: aliasCodex },
      encoding: 'utf8',
    });
    assert.notEqual(parentAlias.status, 0);
    assert.match(parentAlias.stderr, /refusing to link/i);
    assert.equal(lstatSync(join(REPO_ROOT, 'skills/reviewer')).isSymbolicLink(), false);
  } finally {
    rmSync(fakeHome, { recursive: true, force: true });
  }
});
