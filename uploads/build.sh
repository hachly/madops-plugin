#!/usr/bin/env bash
# Builds what people upload by hand: dist/madops-claude.zip (the whole plugin, for Claude's Upload plugin)
# and dist/skills/<name>.zip (one skill each, for Claude or Gemini skill uploads), without the developer-only scripts.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
rm -rf "$root/dist/skills" "$root/dist/madops-claude.zip"
mkdir -p "$root/dist/skills"
(cd "$root/plugins" && zip -qr "$root/dist/madops-claude.zip" madops -x 'madops/skills/*/scripts/*')
for dir in "$root"/plugins/madops/skills/*/; do
  name="$(basename "$dir")"
  (cd "$root/plugins/madops/skills" && zip -qr "$root/dist/skills/$name.zip" "$name" -x "$name/scripts/*")
done
echo "$root/dist/madops-claude.zip"
ls "$root/dist/skills"
