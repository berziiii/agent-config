#!/usr/bin/env bash

set -euo pipefail

resolve_script_dir() {
  local src="${BASH_SOURCE[0]}"
  local dir
  while [ -L "$src" ]; do
    dir="$(cd -P "$(dirname "$src")" && pwd)"
    src="$(readlink "$src")"
    case "$src" in
      /*) ;;
      *) src="$dir/$src" ;;
    esac
  done
  cd -P "$(dirname "$src")" && pwd
}

SCRIPT_DIR="$(resolve_script_dir)"
BACKUP=false
DRY_RUN=false

for arg in "$@"; do
  case "$arg" in
    --backup) BACKUP=true ;;
    --dry-run) DRY_RUN=true ;;
    -h|--help)
      echo "Usage: $0 [--backup] [--dry-run]"
      echo "  --backup   Move conflicting files, directories, or foreign symlinks into ~/.agent-config-backups/ before linking."
      echo "  --dry-run  Print planned actions without changing the filesystem."
      exit 0
      ;;
    *)
      echo "Unknown option: $arg" >&2
      exit 1
      ;;
  esac
done

validate_sources() {
  if [ ! -r "$SCRIPT_DIR/AGENTS.md" ]; then
    echo "Error: missing or unreadable $SCRIPT_DIR/AGENTS.md" >&2
    exit 1
  fi
  if [ ! -d "$SCRIPT_DIR/guidelines" ]; then
    echo "Error: missing directory $SCRIPT_DIR/guidelines" >&2
    exit 1
  fi
  if [ -d "$SCRIPT_DIR/skills" ]; then
    for skill_dir in "$SCRIPT_DIR/skills"/*/; do
      [ -d "$skill_dir" ] || continue
      if [ ! -r "${skill_dir}SKILL.md" ]; then
        echo "Error: missing or unreadable ${skill_dir}SKILL.md" >&2
        exit 1
      fi
    done
  fi
}

validate_sources

TIMESTAMP="$(date +%Y%m%d%H%M%S)"
BACKUP_ROOT=""
CODEX_DIR="${CODEX_HOME:-$HOME/.codex}"

if [ -d "$CODEX_DIR" ]; then
  CODEX_REAL="$(cd -P "$CODEX_DIR" && pwd)"
  if [ "$CODEX_REAL" = "$SCRIPT_DIR" ]; then
    echo "Error: CODEX_HOME ($CODEX_DIR) resolves to this repository ($SCRIPT_DIR); refusing to run." >&2
    exit 1
  fi
fi

CONTEXT_TARGETS=(
  "$HOME/.pi/agent/AGENTS.md"
  "$HOME/.claude/CLAUDE.md"
  "$CODEX_DIR/AGENTS.md"
)

GUIDELINE_TARGETS=(
  "$HOME/.pi/agent/guidelines"
  "$HOME/.claude/guidelines"
  "$CODEX_DIR/guidelines"
)

SKILL_TARGET_DIRS=(
  "$HOME/.pi/agent/skills"
  "$HOME/.claude/skills"
  "$CODEX_DIR/skills"
)

ensure_backup_root() {
  if [ -z "$BACKUP_ROOT" ]; then
    if $DRY_RUN; then
      BACKUP_ROOT="$HOME/.agent-config-backups/backup-${TIMESTAMP}-XXXXXX"
    else
      mkdir -p "$HOME/.agent-config-backups"
      BACKUP_ROOT="$(mktemp -d "$HOME/.agent-config-backups/backup-${TIMESTAMP}-XXXXXX")"
    fi
  fi
}

resolve_physical_path() {
  local path="$1"
  if [ -d "$path" ] && [ ! -L "$path" ]; then
    (cd -P "$path" && pwd)
    return 0
  fi
  local dir base resolved_dir
  dir="$(dirname "$path")"
  base="$(basename "$path")"
  if [ -d "$dir" ]; then
    resolved_dir="$(cd -P "$dir" && pwd)"
    printf '%s/%s\n' "$resolved_dir" "$base"
  else
    printf '%s\n' "$path"
  fi
}

link_entry() {
  local source="$1"
  local target="$2"
  local target_dir source_real target_real
  target_dir="$(dirname "$target")"
  source_real="$(resolve_physical_path "$source")"
  target_real="$(resolve_physical_path "$target")"

  if [ "$target_real" = "$source_real" ]; then
    echo "Error: refusing to link $target onto its own source $source" >&2
    exit 1
  fi

  if [ -L "$target" ]; then
    local current
    current="$(readlink "$target")"
    if [ "$current" = "$source" ]; then
      echo "ok:   $target -> $source"
      return 0
    fi
    if $BACKUP; then
      ensure_backup_root
      local rel="${target#"$HOME"/}"
      local backup_path="$BACKUP_ROOT/$rel"
      if $DRY_RUN; then
        echo "plan: backup foreign symlink $target (-> $current) -> $backup_path, then link -> $source"
        return 0
      fi
      mkdir -p "$(dirname "$backup_path")"
      mv "$target" "$backup_path"
      echo "bak:  $target -> $backup_path"
    else
      echo "skip: $target is a foreign symlink (-> $current); re-run with --backup to move it aside"
      return 0
    fi
  elif [ -e "$target" ]; then
    if $BACKUP; then
      ensure_backup_root
      local rel="${target#"$HOME"/}"
      local backup_path="$BACKUP_ROOT/$rel"
      if $DRY_RUN; then
        echo "plan: backup $target -> $backup_path, then link -> $source"
        return 0
      fi
      mkdir -p "$(dirname "$backup_path")"
      mv "$target" "$backup_path"
      echo "bak:  $target -> $backup_path"
    else
      echo "skip: $target exists as a regular file or directory; re-run with --backup to move it aside"
      return 0
    fi
  fi

  if $DRY_RUN; then
    echo "plan: link $target -> $source"
    return 0
  fi

  mkdir -p "$target_dir"
  ln -s "$source" "$target"
  echo "link: $target -> $source"
}

for context_target in "${CONTEXT_TARGETS[@]}"; do
  link_entry "$SCRIPT_DIR/AGENTS.md" "$context_target"
done

for guideline_target in "${GUIDELINE_TARGETS[@]}"; do
  link_entry "$SCRIPT_DIR/guidelines" "$guideline_target"
done

if [ -d "$SCRIPT_DIR/skills" ]; then
  for skill_dir in "$SCRIPT_DIR/skills"/*/; do
    [ -d "$skill_dir" ] || continue
    skill_dir="${skill_dir%/}"
    skill_name="$(basename "$skill_dir")"
    for target_dir in "${SKILL_TARGET_DIRS[@]}"; do
      link_entry "$skill_dir" "$target_dir/$skill_name"
    done
  done
fi
