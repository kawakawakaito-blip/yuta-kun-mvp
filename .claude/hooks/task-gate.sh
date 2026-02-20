#!/bin/bash
# .claude/hooks/task-gate.sh
# TaskCompleted フック: タスクを完了としてマークする前に lint チェックを実行する。
# lint エラーがある場合は exit 2 でタスク完了をブロックする。

PROJECT_DIR="$CLAUDE_PROJECT_DIR"

# Next.js が未初期化の場合はスキップ
if [ ! -f "$PROJECT_DIR/package.json" ]; then
  exit 0
fi

cd "$PROJECT_DIR" || exit 0

OUTPUT=$(npm run lint 2>&1)
EXIT_CODE=$?

if [ $EXIT_CODE -ne 0 ]; then
  echo "Lint エラーを修正してからタスクを完了にしてください:" >&2
  echo "$OUTPUT" >&2
  exit 2
fi

exit 0
