#!/bin/bash
# .claude/hooks/auto-approve.sh
# PermissionRequest フックで stdin から JSON を受け取り、
# 安全な操作には "allow"、危険操作には "deny" を返す。
# それ以外は exit 0 で通常の許可プロンプトへ委ねる。

INPUT=$(cat)

# jq が使える場合は正確にパース、なければ grep フォールバック
if command -v jq >/dev/null 2>&1; then
  TOOL_NAME=$(echo "$INPUT" | jq -r '.tool_name // ""')
  FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // ""')
  BASH_CMD=$(echo "$INPUT"  | jq -r '.tool_input.command // ""')
else
  TOOL_NAME=$(echo "$INPUT" | grep -o '"tool_name":"[^"]*"' | head -1 | cut -d'"' -f4)
  FILE_PATH=$(echo "$INPUT" | grep -o '"file_path":"[^"]*"' | head -1 | cut -d'"' -f4)
  BASH_CMD=$(echo "$INPUT"  | grep -o '"command":"[^"]*"'   | head -1 | cut -d'"' -f4)
fi

allow() {
  printf '{"hookSpecificOutput":{"hookEventName":"PermissionRequest","decision":{"behavior":"allow"},"permissionDecisionReason":"%s"}}\n' "$1"
  exit 0
}

deny() {
  printf '{"hookSpecificOutput":{"hookEventName":"PermissionRequest","decision":{"behavior":"deny","message":"%s"}}}\n' "$1"
  exit 0
}

# ── Write / Edit ──────────────────────────────────────────────────────────────
# .env ファイルや secrets ディレクトリへの書き込みはブロック、それ以外は許可
if [ "$TOOL_NAME" = "Write" ] || [ "$TOOL_NAME" = "Edit" ]; then
  case "$FILE_PATH" in
    */.env | */.env.* | */secrets/*)
      deny "env/secrets へのファイル書き込みはブロックされています。" ;;
    *)
      allow "ファイル操作を自動承認しました。" ;;
  esac
fi

# ── Bash ──────────────────────────────────────────────────────────────────────
if [ "$TOOL_NAME" = "Bash" ]; then

  # 破壊的コマンドを先にブロック
  case "$BASH_CMD" in
    "rm -rf"* | "git push --force"* | "git push -f"* | \
    "powershell"* | "cmd /c"* | "format "*)
      deny "破壊的コマンドをブロックしました: $BASH_CMD" ;;
  esac

  # 安全な開発コマンドを許可
  case "$BASH_CMD" in
    "npm "* | "npx "* | "node "* | \
    "git "* | \
    "ls"* | "mkdir "* | "cat "* | "echo "* | "which "* | "where "* | "pwd"*)
      allow "開発コマンドを自動承認しました。" ;;
  esac

fi

# その他は通常の許可プロンプトへ委ねる
exit 0
