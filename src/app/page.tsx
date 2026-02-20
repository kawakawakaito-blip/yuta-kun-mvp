'use client';

import { useEffect } from 'react';
import { useKeyboardState } from '@/hooks/useKeyboardState';
import { useSpeech } from '@/hooks/useSpeech';
import KeyboardLayout from '@/components/keyboard/KeyboardLayout';
import CharacterOverlay from '@/components/keyboard/CharacterOverlay';
import InputDisplay from '@/components/input/InputDisplay';
import PredictiveBar from '@/components/input/PredictiveBar';

export default function Home() {
  const {
    state,
    predictions,
    selectRow,
    selectChar,
    cancel,
    backspace,
    clear,
    selectPrediction,
    setLatentStart,
  } = useKeyboardState();

  const { speak, stop, speaking } = useSpeech();

  // 予測候補が更新されたら潜時計測を開始
  useEffect(() => {
    if (predictions.length > 0) {
      setLatentStart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [predictions.length, state.composedText]);

  return (
    <main className="flex h-screen w-screen overflow-hidden bg-white">
      {/* ─── 左パネル: キーボード（70%） ─── */}
      <section
        className="flex h-full flex-col border-r-2 border-gray-200"
        style={{ width: '70%' }}
        aria-label="文字盤パネル"
      >
        <KeyboardLayout onRowSelect={selectRow} />
      </section>

      {/* ─── 右パネル: テキスト表示・予測変換・操作（30%） ─── */}
      <section
        className="flex h-full flex-col gap-3 p-3"
        style={{ width: '30%' }}
        aria-label="入力・予測パネル"
      >
        {/* テキスト表示 */}
        <InputDisplay text={state.composedText} />

        {/* 予測変換候補（残り縦幅をすべて使う） */}
        <div className="flex-1 min-h-0">
          <PredictiveBar
            predictions={predictions}
            onSelect={selectPrediction}
            onLatentStart={setLatentStart}
          />
        </div>

        {/* 操作ボタン群 */}
        <div className="flex flex-col gap-2 shrink-0">
          {/* 読み上げ */}
          <button
            type="button"
            onClick={() => speaking ? stop() : speak(state.composedText)}
            disabled={state.composedText.length === 0}
            className={`
              flex w-full items-center justify-center
              min-h-[64px] rounded-xl
              text-2xl font-bold
              select-none border-2
              transition-colors duration-75
              disabled:opacity-30 disabled:cursor-not-allowed
              focus:outline-none focus-visible:ring-4 focus-visible:ring-green-400
              ${speaking
                ? 'bg-green-600 text-white border-green-600 active:bg-green-700'
                : 'bg-green-50 text-green-700 border-green-400 active:bg-green-600 active:text-white active:border-green-600'
              }
            `}
            aria-label={speaking ? '読み上げ停止' : 'テキストを読み上げ'}
          >
            {speaking ? '⏹ 停止' : '▶ 読み上げ'}
          </button>

          {/* バックスペース */}
          <button
            type="button"
            onClick={backspace}
            disabled={state.composedText.length === 0}
            className="
              flex w-full items-center justify-center
              min-h-[64px] rounded-xl
              border-2 border-red-400 bg-red-50 text-red-700
              text-2xl font-bold
              select-none
              transition-colors duration-75
              active:bg-red-600 active:text-white active:border-red-600
              disabled:opacity-30 disabled:cursor-not-allowed
              focus:outline-none focus-visible:ring-4 focus-visible:ring-red-400
            "
            aria-label="1文字削除"
          >
            ⌫ 1文字削除
          </button>

          {/* 全消去 */}
          <button
            type="button"
            onClick={clear}
            disabled={state.composedText.length === 0}
            className="
              flex w-full items-center justify-center
              min-h-[52px] rounded-xl
              border-2 border-gray-300 bg-gray-50 text-gray-500
              text-xl font-bold
              select-none
              transition-colors duration-75
              active:bg-gray-200 active:text-gray-800
              disabled:opacity-30 disabled:cursor-not-allowed
              focus:outline-none focus-visible:ring-4 focus-visible:ring-gray-400
            "
            aria-label="全て消去"
          >
            全て消去
          </button>
        </div>
      </section>

      {/* ─── 文字選択オーバーレイ ─── */}
      {state.phase === 'rowSelected' && state.selectedRow && (
        <CharacterOverlay
          row={state.selectedRow}
          onSelectChar={selectChar}
          onCancel={cancel}
        />
      )}
    </main>
  );
}
