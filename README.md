# Agent Configuration

Personal instructions, code guidelines, and skills for Pi, Claude Code, Codex, and cloud agents.

## Structure

- `AGENTS.md`: Global agent instructions (communication style, change-safety evidence, code comments, commit policy).
- `guidelines/`:
  - `engineering-principles.md`: Core design, naming, boundary, and incremental-evolution principles.
  - `ruby.md`: Ruby, Sorbet, Rails, ActiveRecord, telemetry, and Minitest guidelines.
  - `typescript.md`: TypeScript, React state/effects, boundary parsing, and frontend testing guidelines.
  - `code-review.md`: Evidence-led code review rubric, severity scale, and comment style.
  - `testing.md`: Falsifiability, test doubles, boundary stubbing, and verification rules.
  - `git-and-prs.md`: Commit, PR description, stacked-branch, and review-thread standards.
- `skills/`: Portable, harness-agnostic skills (`create-pr`, `driver`, `explorer`, `reviewer`, `test-coverage`, `writer`).
- `setup.sh`: Creates per-file and per-skill symlinks into Pi, Claude Code, and Codex directories without overwriting conflicts unless `--backup` is passed.
- `package.json`: Pi package manifest exposing `skills/` only.

## Local Setup

Clone the repository and preview links before applying them:

```bash
git clone https://github.com/berziiii/agent-config.git ~/src/github.com/berziiii/agent-config
~/src/github.com/berziiii/agent-config/setup.sh --dry-run
~/src/github.com/berziiii/agent-config/setup.sh --backup
```

`setup.sh` links:
- `AGENTS.md` -> `~/.pi/agent/AGENTS.md`, `~/.claude/CLAUDE.md`, `${CODEX_HOME:-~/.codex}/AGENTS.md`
- `guidelines/` -> `~/.pi/agent/guidelines`, `~/.claude/guidelines`, `${CODEX_HOME:-~/.codex}/guidelines`
- `skills/<name>` -> `~/.pi/agent/skills/<name>`, `~/.claude/skills/<name>`, `${CODEX_HOME:-~/.codex}/skills/<name>`

Existing regular files, directories, and foreign symlinks are skipped by default. With `--backup`, `setup.sh` moves conflicts outside all skill discovery directories into `~/.agent-config-backups/backup-<timestamp>-<rand>/` so harnesses do not discover duplicate skills.

> **Machine-specific Pi rules:** Put work-only or machine-specific instructions in `~/.pi/agent/APPEND_SYSTEM.md`, not in `AGENTS.md`.
>
> **Pi package mode:** `pi install git:github.com/berziiii/agent-config` installs `skills/` only (it does not install `AGENTS.md` or `guidelines/`). Do not run both `setup.sh` and `pi install` on the same machine, or Pi will discover duplicate skills.

## Direct Links for Cloud Agents

Point cloud agent channel or workspace instructions at raw `main` URLs:

- `https://raw.githubusercontent.com/berziiii/agent-config/refs/heads/main/AGENTS.md`
- `https://raw.githubusercontent.com/berziiii/agent-config/refs/heads/main/guidelines/engineering-principles.md`
- `https://raw.githubusercontent.com/berziiii/agent-config/refs/heads/main/guidelines/ruby.md`
- `https://raw.githubusercontent.com/berziiii/agent-config/refs/heads/main/guidelines/typescript.md`
- `https://raw.githubusercontent.com/berziiii/agent-config/refs/heads/main/guidelines/code-review.md`
- `https://raw.githubusercontent.com/berziiii/agent-config/refs/heads/main/guidelines/testing.md`
- `https://raw.githubusercontent.com/berziiii/agent-config/refs/heads/main/guidelines/git-and-prs.md`
