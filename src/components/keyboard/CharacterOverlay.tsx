'use client';

import { createPortal } from 'react-dom';
import { KanaRow } from '@/types/keyboard';

interface CharacterOverlayProps {
  row: KanaRow;
  onSelectChar: (char: string) => void;
  onCancel: () => void;
}

/**
 * フリック入力方式の配置
 * index 0 → 中央（あ段）
 * index 1 → 左（い段）
 * index 2 → 上（う段）
 * index 3 → 右（え段）
 * index 4 → 下（お段）
 */
const FLICK_POSITIONS: { x: number; y: number }[] = [
  { x:    0, y:    0 }, // 中央
  { x: -220, y:    0 }, // 左
  { x:    0, y: -220 }, // 上
  { x:  220, y:    0 }, // 右
  { x:    0, y:  220 }, // 下
];

const BUTTON_SIZE = 170; // px

function FlowerLayout({
  characters,
  onSelect,
}: {
  characters: string[];
  onSelect: (char: string) => void;
}) {
  // 中央＋上下左右が収まるコンテナサイズ
  const containerSize = 220 * 2 + BUTTON_SIZE * 2; // 780px

  return (
    <div
      className="relative"
      style={{ width: containerSize, height: containerSize }}
    >
      {characters.map((char, i) => {
        const pos = FLICK_POSITIONS[i];
        if (!pos) return null;

        return (
          <button
            key={char}
            type="button"
            onClick={() => onSelect(char)}
            aria-label={`${char}を入力`}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: BUTTON_SIZE,
              height: BUTTON_SIZE,
              transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
            }}
            className="
              flex items-center justify-center
              rounded-2xl border-2 border-black
              bg-white text-black
              text-5xl font-bold
              select-none shadow-lg
              transition-colors duration-75
              active:bg-black active:text-white
              focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500
            "
          >
            {char}
          </button>
        );
      })}
    </div>
  );
}

export default function CharacterOverlay({
  row,
  onSelectChar,
  onCancel,
}: CharacterOverlayProps) {
  if (typeof document === 'undefined') return null;

  const overlay = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${row.label}の文字選択`}
      className="
        fixed inset-0 z-50
        flex flex-col items-center justify-center gap-6
        bg-black/75
      "
    >
      {/* 行ラベル */}
      <p className="text-white text-lg font-bold tracking-widest opacity-80">
        {row.label}
      </p>

      {/* 花形レイアウト */}
      <FlowerLayout characters={row.characters} onSelect={onSelectChar} />

      {/* キャンセルボタン（下部） */}
      <button
        type="button"
        onClick={onCancel}
        className="
          flex items-center justify-center
          min-h-[80px] px-12 rounded-full
          bg-white/20 text-white
          border-2 border-white/40
          text-xl font-bold
          select-none backdrop-blur-sm
          transition-all duration-150
          hover:ring-4 hover:ring-white hover:ring-offset-2 hover:bg-white/30 hover:scale-105
          focus:outline-none focus:ring-4 focus:ring-white focus:ring-offset-2 focus:bg-white/30 focus:scale-105
          active:scale-95 active:bg-white/40
        "
        aria-label="キャンセル"
      >
        ✕ キャンセル
      </button>
    </div>
  );

  return createPortal(overlay, document.body);
}
