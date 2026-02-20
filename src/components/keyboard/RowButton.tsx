'use client';

import { KanaRow } from '@/types/keyboard';

interface RowButtonProps {
  row: KanaRow;
  onSelect: (row: KanaRow) => void;
}

export default function RowButton({ row, onSelect }: RowButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(row)}
      className="
        flex flex-1 items-center justify-center
        min-h-[60px] w-full
        rounded-xl border-2 border-black
        bg-white text-black
        text-3xl font-bold
        select-none
        transition-colors duration-75
        active:bg-black active:text-white
        focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500
      "
      aria-label={`${row.label}を選択`}
    >
      {row.label.replace('行', '')}
    </button>
  );
}
