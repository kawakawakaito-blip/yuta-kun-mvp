'use client';

import { createPortal } from 'react-dom';
import { KanaRow } from '@/types/keyboard';
import CharacterButton from './CharacterButton';

interface CharacterOverlayProps {
  row: KanaRow;
  onSelectChar: (char: string) => void;
  onCancel: () => void;
}

export default function CharacterOverlay({
  row,
  onSelectChar,
  onCancel,
}: CharacterOverlayProps) {
  // このコンポーネントはユーザー操作後のみレンダリングされるため SSR には到達しない
  if (typeof document === 'undefined') return null;

  const overlay = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${row.label}の文字選択`}
      className="
        fixed inset-0 z-50
        flex flex-col items-center justify-center
        bg-black/70
      "
    >
      <div className="flex w-[92vw] max-w-5xl flex-col gap-4 rounded-3xl bg-white p-6 shadow-2xl">
        {/* 行ラベル */}
        <p className="text-center text-sm font-bold text-gray-500 tracking-widest">
          {row.label}
        </p>

        {/* 文字ボタン */}
        <div className="flex flex-row gap-3" style={{ minHeight: '80px' }}>
          {row.characters.map((char) => (
            <CharacterButton
              key={char}
              char={char}
              onSelect={onSelectChar}
            />
          ))}
        </div>

        {/* キャンセルボタン */}
        <button
          type="button"
          onClick={onCancel}
          className="
            mt-2 flex w-full items-center justify-center
            min-h-[60px] rounded-2xl
            bg-gray-100 text-gray-700
            border-2 border-gray-300
            text-xl font-bold
            select-none
            transition-colors duration-75
            active:bg-gray-300
            focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500
          "
          aria-label="キャンセル"
        >
          ✕ キャンセル
        </button>
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
}
