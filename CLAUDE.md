# yuta-kun AAC — プロジェクト記憶

## プロジェクト概要

DIPG（びまん性橋膠腫）など進行性疾患により手指の不随意運動（トレモア）・発話困難を抱える小児患者のための、Japanese AAC（拡大代替コミュニケーション）Web アプリ MVP。

**コアインタラクションモデル: 2タップ文字入力**
1. 行ボタン（あ行・か行・さ行…）をタップしてオーバーレイを開く
2. オーバーレイ内の文字をタップして確定する
3. 入力済みテキストに対してリアルタイムで予測変換候補を表示（MVP はモックデータ）

**動作環境:** タブレット（iPad を基準）、横画面固定、タッチ操作のみ

---

## Tech Stack & Key Commands

| 種類 | 技術 |
|------|------|
| フレームワーク | Next.js 14+（App Router） |
| 言語 | TypeScript（strict モード） |
| スタイリング | Tailwind CSS |
| 状態管理 | React useState / useReducer（外部ライブラリ不要） |
| フォント | Noto Sans JP（Google Fonts） |
| 画面方向 | `screen.orientation.lock('landscape')` + CSS `@media (orientation: landscape)` |

```bash
# プロジェクト初期化（初回のみ）
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# 開発サーバー起動
npm run dev

# 本番ビルド検証
npm run build

# Lint チェック
npm run lint

# TypeScript 型チェック
npx tsc --noEmit
```

---

## アクセシビリティ制約（絶対遵守）

すべてのインタラクティブ要素はこれらをすべて満たすこと:

| 制約 | 最低値 | 根拠 |
|------|--------|------|
| タッチターゲットサイズ | 44 × 44 px | WCAG 2.5.5 / Apple HIG、トレモア補償 |
| 隣接ボタン間マージン | 20 px 以上 | 誤タップ伝播防止 |
| 前景/背景コントラスト比 | 4.5:1 以上（AA） | 低視力ユーザー対応 |
| 行ボタン高さ | 60 px 以上 | 主要操作のため余裕が必要 |
| オーバーレイ文字ボタンサイズ | 64 × 64 px 以上 | 2タップ目は高精度が求められる |
| テキスト表示フォントサイズ | 18 px 以上 | 腕の届く距離での視認性 |
| タップ時のビジュアルフィードバック | 必須 | トレモアユーザーへの確認提供 |

インタラクティブ要素を画面端から 20 px 以内に配置してはならない。

---

## 計画モジュール構成

```
src/
  app/
    layout.tsx            — ルートレイアウト、横画面ロック、Noto Sans JP
    page.tsx              — メイン画面（単一ページアプリ）
    globals.css           — Tailwind ベース + CSS カスタム変数
  components/
    keyboard/
      KeyboardLayout.tsx  — 行ボタングリッド（onRowSelect を受け取る）
      RowButton.tsx       — 単一の行ボタン（高さ ≥60px）
      CharacterOverlay.tsx — 文字選択モーダルオーバーレイ
      CharacterButton.tsx — オーバーレイ内の1文字ボタン（≥64×64px）
    input/
      InputDisplay.tsx    — 入力中テキストの表示エリア
      PredictiveBar.tsx   — 横スクロール可能な予測候補バー
    shared/
      TouchTarget.tsx     — 最小サイズ制約を強制する共通ラッパー
  lib/
    japanese.ts           — かな行/文字データ、ローマ字マッピング
    prediction.ts         — モック予測変換エンジン
    orientation.ts        — 画面方向ロックのユーティリティ
  hooks/
    useKeyboardState.ts   — 2タップステートマシン（idle → rowSelected → idle）
    usePredictions.ts     — 予測変換フィルタリングフック
  types/
    keyboard.ts           — KanaRow, Character, InputState 型定義
```

---

## 状態管理パターン

### 2タップ入力のステートマシン

```typescript
type KeyboardPhase = 'idle' | 'rowSelected';

interface KeyboardState {
  phase: KeyboardPhase;
  selectedRow: KanaRow | null;
  composedText: string;
  predictions: string[];
  // RWD 計測用（MVP: console.log のみ）
  latentStartTime: number | null;
  cancelCount: number;
  backspaceCount: number;
}
```

**状態遷移:**
- `idle` + 行タップ → `rowSelected`（オーバーレイを開く）
- `rowSelected` + 文字タップ → `idle`（文字を追記してオーバーレイを閉じる）
- `rowSelected` + キャンセルタップ → `idle`（キャンセル、オーバーレイを閉じる）
- 任意の状態 + 予測候補タップ → `idle`（候補で置換/追記してオーバーレイを閉じる）

### 文字データ型

```typescript
interface KanaRow {
  id: string;           // 'a', 'ka', 'sa' …
  label: string;        // 'あ行', 'か行' …
  characters: string[]; // ['あ','い','う','え','お']
}
```

---

## 日本語かな文字データ（MVP スコープ）

| 行ラベル | 文字 |
|----------|------|
| あ行 | あ い う え お |
| か行 | か き く け こ |
| さ行 | さ し す せ そ |
| た行 | た ち つ て と |
| な行 | な に ぬ ね の |
| は行 | は ひ ふ へ ほ |
| ま行 | ま み む め も |
| や行 | や ゆ よ |
| ら行 | ら り る れ ろ |
| わ行 | わ を ん |
| 小文字 | っ ゃ ゅ ょ ぁ ぃ ぅ ぇ ぉ |
| 記号 | 。 、 ！ ？ 〜 … |

---

## 予測変換モックデータ（例）

| 入力（前方一致） | 候補 |
|----------------|------|
| げ | げんきだよ、げーむしたい |
| お | おなかすいた、おちゃがほしい |
| ね | ねむい、ねつがある |
| い | いたい、いきたい |
| あ | ありがとう |

---

## エージェント役割定義（協調エージェント用）

各エージェントは明確なドメインを担当する。タスクリストを通じた明示的な調整なしに、他の役割が担当するファイルを変更してはならない。

### `architect`（チームリード）
- **担当:** `CLAUDE.md`、`.claude/`、タスクリスト、横断的意思決定
- **責務:** リポジトリ初期化、タスク割り当て調整、実装前のインターフェースレビュー、エージェント出力の統合、最終 `npm run build` 検証
- **触れないもの:** コンポーネント実装、ビジネスロジック

### `scaffold`
- **担当:** `src/app/layout.tsx`、`src/app/page.tsx`、`src/app/globals.css`、`next.config.*`、`tailwind.config.*`、`tsconfig.json`
- **責務:** プロジェクト初期化、レイアウトシェル、横画面ロック CSS/JS、Tailwind テーマトークン（色・スペーシング）、グローバルフォント読み込み
- **完了条件:** `keyboard-agent` と `input-agent` が実装を開始する前に完了すること

### `keyboard-agent`
- **担当:** `src/components/keyboard/`、`src/lib/japanese.ts`、`src/types/keyboard.ts`、`src/hooks/useKeyboardState.ts`
- **責務:** かな行データ、行ボタングリッド、CharacterOverlay、2タップステートマシン
- **依存:** `scaffold` がレイアウトシェルと Tailwind トークンを完了していること

### `input-agent`
- **担当:** `src/components/input/`、`src/lib/prediction.ts`、`src/hooks/usePredictions.ts`
- **責務:** InputDisplay、PredictiveBar、モック予測データ、予測選択ハンドラ
- **依存:** `scaffold` がレイアウトシェルを完了していること。`KeyboardState` 型の形状については `keyboard-agent` と調整すること

### `qa-agent`
- **担当:** ソースファイルなし（読み取り専用レビュアー）
- **責務:** タッチターゲット適合性の監査（≥44px、≥20px マージン）、コントラスト比確認、TypeScript エラー確認（`npx tsc --noEmit`）、Lint エラー確認（`npm run lint`）、ビルド成功確認（`npm run build`）
- **実行タイミング:** 他の全エージェントがタスクを完了としてマークした後

---

## 主要技術的意思決定

1. **外部 UI ライブラリなし** — Tailwind のみ。バンドルサイズ肥大化と依存関係の競合を防ぐ。
2. **App Router（Pages Router ではない）** — インタラクティブコンポーネントには `"use client"` ディレクティブを使用。
3. **MVP では Server Actions なし** — すべての状態はクライアントサイド。
4. **オーバーレイは Portal** — z-index スタッキング問題を避けるため `createPortal` でドキュメントボディにレンダリングする。
5. **画面方向ロック** — `layout.tsx` の `useEffect` 内で `screen.orientation.lock('landscape')` を呼び出す。try/catch でラップ（一部ブラウザは API を無音でdenyする）。
6. **予測変換** — モックデータのみ。静的ワードリストから `composedText` のプレフィックスでフィルタリングして上位5件を返す。

---

## Windows 11 / Git 設定メモ

- フックのシェル: Git for Windows に同梱の Git Bash（bash.exe）
- 改行コード: `.gitattributes` に `* text=auto eol=lf` を設定すること
- フックスクリプトのパス区切り: 常にフォワードスラッシュ `/` を使用

---

## セッション開始チェックリスト

各セッション開始前に確認:
- [ ] 作業ディレクトリが `E:/yuta-kun-MVP` であること
- [ ] Next.js 初期化後は `npm run dev` がエラーなく起動すること
- [ ] チームにおける自分の担当役割（上記エージェント役割定義を参照）
- [ ] 共有タスクリストで次の未割り当てタスクを確認すること
