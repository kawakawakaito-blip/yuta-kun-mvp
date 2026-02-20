#!/bin/bash
# .claude/hooks/quality-gate.sh
# TeammateIdle フック: チームメイトが idle になる前に TypeScript エラーを確認する。
# エラーがある場合は exit 2 でチームメイトの idle 移行をブロックする。

PROJECT_DIR="$CLAUDE_PROJECT_DIR"

# Next.js が未初期化の場合はスキップ
if [ ! -f "$PROJECT_DIR/package.json" ]; then
  exit 0
fi

cd "$PROJECT_DIR" || exit 0

OUTPUT=$(npx --yes tsc --noEmit 2>&1)
EXIT_CODE=$?

if [ $EXIT_CODE -ne 0 ]; then
  echo "TypeScript エラーが検出されました。修正してから idle にしてください:" >&2
  echo "$OUTPUT" >&2
  exit 2
fi

exit 0
