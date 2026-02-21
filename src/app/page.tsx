'use client';

import { useEffect, useMemo, useState } from 'react';
import { useKeyboardState } from '@/hooks/useKeyboardState';
import { useSpeech } from '@/hooks/useSpeech';
import { useCustomDictionary } from '@/hooks/useCustomDictionary';
import { useLearnedHistory } from '@/hooks/useLearnedHistory';
import KeyboardLayout from '@/components/keyboard/KeyboardLayout';
import CharacterOverlay from '@/components/keyboard/CharacterOverlay';
import PhraseBoard from '@/components/phrases/PhraseBoard';
import PhrasesModal from '@/components/phrases/PhrasesModal';
import { useCustomPhrases } from '@/hooks/useCustomPhrases';
import InputDisplay from '@/components/input/InputDisplay';
import PredictiveBar from '@/components/input/PredictiveBar';
import CustomDictModal from '@/components/CustomDictModal';

export default function Home() {
  const {
    state,
    predictions: mockPredictions,
    selectRow,
    selectChar,
    cancel,
    backspace,
    clear,
    selectPrediction,
    setLatentStart,
  } = useKeyboardState();

  const { speak, stop, speaking } = useSpeech();
  const { entries, addEntry, removeEntry, searchByReading } = useCustomDictionary();
  const { addToHistory, searchHistory } = useLearnedHistory();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPhraseModalOpen, setIsPhraseModalOpen] = useState(false);
  const [mode, setMode] = useState<'input' | 'phrase'>('input');
  const { phrases, addPhrase, removePhrase } = useCustomPhrases();

  const predictions = useMemo(() => {
    const custom = searchByReading(state.composedText).map((e) => e.word);
    const learned = searchHistory(state.composedText).filter((w) => !custom.includes(w));
    const mock = mockPredictions.filter((m) => !custom.includes(m) && !learned.includes(m));
    return [...custom, ...learned, ...mock].slice(0, 4);
  }, [state.composedText, mockPredictions, searchByReading, searchHistory]);

  // 定型文を選択したら composedText にセットして即座に読み上げ
  const handlePhraseSelect = (text: string) => {
    selectPrediction(text);
    addToHistory(text);
    speak(text);
  };

  // 予測候補が更新されたら潜時計測を開始
  useEffect(() => {
    if (predictions.length > 0) {
      setLatentStart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [predictions.length, state.composedText]);

  return (
    <main className="flex h-screen w-screen overflow-hidden bg-white">
      {/* ─── 左パネル: キーボード or 定型文（70%） ─── */}
      <section
        className="flex h-full flex-col border-r-2 border-gray-200"
        style={{ width: '70%' }}
        aria-label={mode === 'input' ? '文字盤パネル' : '定型文パネル'}
      >
        {mode === 'input' ? (
          <KeyboardLayout onRowSelect={selectRow} />
        ) : (
          <PhraseBoard
            phrases={phrases}
            onSelect={handlePhraseSelect}
            onOpenSettings={() => setIsPhraseModalOpen(true)}
          />
        )}
      </section>

      {/* ─── 右パネル: テキスト表示・予測変換・操作（30%） ─── */}
      <section
        className="flex h-full flex-col gap-3 p-3"
        style={{ width: '30%' }}
        aria-label="入力・予測パネル"
      >
        {/* モード切替タブ */}
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMode('input')}
            className={`
              flex flex-1 items-center justify-center
              min-h-[56px] rounded-xl border-2
              text-lg font-bold select-none
              transition-all duration-150
              focus:outline-none focus:ring-4 focus:ring-offset-2
              active:scale-95
              ${mode === 'input'
                ? 'bg-blue-500 text-white border-blue-500 focus:ring-blue-400'
                : 'bg-white text-gray-500 border-gray-300 hover:bg-gray-50 hover:scale-105 focus:ring-gray-400'
              }
            `}
            aria-pressed={mode === 'input'}
            aria-label="入力モード"
          >
            ⌨️ 入力
          </button>
          <button
            type="button"
            onClick={() => setMode('phrase')}
            className={`
              flex flex-1 items-center justify-center
              min-h-[56px] rounded-xl border-2
              text-lg font-bold select-none
              transition-all duration-150
              focus:outline-none focus:ring-4 focus:ring-offset-2
              active:scale-95
              ${mode === 'phrase'
                ? 'bg-blue-500 text-white border-blue-500 focus:ring-blue-400'
                : 'bg-white text-gray-500 border-gray-300 hover:bg-gray-50 hover:scale-105 focus:ring-gray-400'
              }
            `}
            aria-pressed={mode === 'phrase'}
            aria-label="定型文モード"
          >
            💬 定型文
          </button>
        </div>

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
            onClick={() => {
              if (speaking) {
                stop();
              } else {
                addToHistory(state.composedText);
                speak(state.composedText);
              }
            }}
            disabled={state.composedText.length === 0}
            className={`
              flex w-full items-center justify-center
              min-h-[80px] rounded-xl
              text-2xl font-bold
              select-none border-2
              transition-all duration-150
              disabled:opacity-30 disabled:cursor-not-allowed
              focus:outline-none focus:ring-4 focus:ring-offset-2
              hover:scale-105 active:scale-95
              ${speaking
                ? 'bg-green-600 text-white border-green-600 hover:ring-green-500 hover:bg-green-700 focus:ring-green-500 active:bg-green-700'
                : 'bg-green-50 text-green-700 border-green-400 hover:ring-green-400 hover:bg-green-100 focus:ring-green-400 active:bg-green-600 active:text-white active:border-green-600'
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
              min-h-[80px] rounded-xl
              border-2 border-red-400 bg-red-50 text-red-700
              text-2xl font-bold
              select-none
              transition-all duration-150
              hover:ring-4 hover:ring-red-400 hover:ring-offset-2 hover:bg-red-100 hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-red-400 focus:ring-offset-2
              active:scale-95 active:bg-red-600 active:text-white active:border-red-600
              disabled:opacity-30 disabled:cursor-not-allowed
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
              min-h-[80px] rounded-xl
              border-2 border-gray-300 bg-gray-50 text-gray-500
              text-xl font-bold
              select-none
              transition-all duration-150
              hover:ring-4 hover:ring-gray-400 hover:ring-offset-2 hover:bg-gray-100 hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-gray-400 focus:ring-offset-2
              active:scale-95 active:bg-gray-200 active:text-gray-800
              disabled:opacity-30 disabled:cursor-not-allowed
            "
            aria-label="全て消去"
          >
            全て消去
          </button>

          {/* カスタム辞書設定ボタン */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="
              flex items-center justify-center self-end
              min-h-[48px] min-w-[48px] px-4 rounded-xl
              bg-gray-100 text-gray-500 text-base font-bold
              select-none
              transition-all duration-150
              hover:ring-4 hover:ring-gray-400 hover:ring-offset-2 hover:bg-gray-200 hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-gray-400 focus:ring-offset-2
              active:scale-95 active:bg-gray-300
            "
            aria-label="カスタム辞書の設定"
          >
            ⚙️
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

      {/* ─── 定型文設定モーダル ─── */}
      <PhrasesModal
        isOpen={isPhraseModalOpen}
        onClose={() => setIsPhraseModalOpen(false)}
        phrases={phrases}
        onAdd={addPhrase}
        onRemove={removePhrase}
      />

      {/* ─── カスタム辞書モーダル ─── */}
      <CustomDictModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        entries={entries}
        onAdd={addEntry}
        onRemove={removeEntry}
      />
    </main>
  );
}
