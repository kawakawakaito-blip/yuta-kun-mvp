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

const BUTTON_SIZE = 170; // px - 視覚的なボタンサイズ
const HIT_SIZE    = 220; // px - タップ判定エリア（隣ボタンまでの距離と同じ = ほぼ隙間なし）

function FlowerLayout({
  characters,
  onSelect,
}: {
  characters: string[];
  onSelect: (char: string) => void;
}) {
  // 中央＋上下左右のヒットエリアが収まるコンテナサイズ
  const containerSize = 220 * 2 + HIT_SIZE * 2; // 880px

  return (
    <div
      className="relative"
      style={{ width: containerSize, height: containerSize }}
    >
      {characters.map((char, i) => {
        const pos = FLICK_POSITIONS[i];
        if (!pos) return null;

        return (
          /**
           * 透明なヒットエリア (HIT_SIZE × HIT_SIZE)
           * - クリックを止めて文字選択を実行（背景キャンセルが発動しないよう stopPropagation）
           * - 隣ボタンとのギャップがほぼ 0 なので「アイコン近く」はすべてこのエリアで捕捉
           */
          <div
            key={char}
            role="button"
            tabIndex={0}
            aria-label={`${char}を入力`}
            onClick={(e) => { e.stopPropagation(); onSelect(char); }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.stopPropagation();
                onSelect(char);
              }
            }}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: HIT_SIZE,
              height: HIT_SIZE,
              transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {/* 視覚ボタン (BUTTON_SIZE × BUTTON_SIZE) */}
            <button
              type="button"
              aria-hidden="true"
              tabIndex={-1}
              style={{ width: BUTTON_SIZE, height: BUTTON_SIZE }}
              className="
                flex items-center justify-center
                rounded-2xl border-2 border-black
                bg-white text-black
                text-5xl font-bold
                select-none shadow-lg
                transition-colors duration-75
                active:bg-black active:text-white
                focus:outline-none
              "
            >
              {char}
            </button>
          </div>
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
    /**
     * 背景全体をタップ = キャンセル
     * 文字ボタンのヒットエリアは stopPropagation しているので
     * 文字タップでここには伝播しない
     */
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${row.label}の文字選択`}
      onClick={onCancel}
      className="
        fixed inset-0 z-50
        flex flex-col items-center justify-center gap-6
        bg-black/75
      "
    >
      {/* 行ラベル（pointer-events-none でタップをすり抜けて背景キャンセルへ） */}
      <p className="text-white text-lg font-bold tracking-widest opacity-80 pointer-events-none select-none">
        {row.label}
      </p>

      {/* 花形レイアウト */}
      <FlowerLayout characters={row.characters} onSelect={onSelectChar} />

      {/* ヒントテキスト */}
      <p className="text-white/50 text-sm pointer-events-none select-none">
        文字以外でキャンセル
      </p>
    </div>
  );

  return createPortal(overlay, document.body);
}
