#!/usr/bin/env bash
# Builds dist/madops-chatgpt.zip for platform.openai.com/plugins: plugin.json, mcp.json, skills/ and assets/ at the ZIP root.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
cp "$root/chatgpt/plugin.json" "$root/chatgpt/mcp.json" "$work/"
cp -r "$root/plugins/madops/skills" "$work/skills"
rm -rf "$work/skills/madops/scripts"
mkdir -p "$work/assets" "$root/dist"
cp "$root/plugins/madops/.claude-plugin/icon.png" "$work/assets/logo.png"
rm -f "$root/dist/madops-chatgpt.zip"
(cd "$work" && zip -qr "$root/dist/madops-chatgpt.zip" .)
echo "$root/dist/madops-chatgpt.zip"
