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
        min-h-[80px] w-full
        rounded-xl border-2 border-black
        bg-white text-black
        text-3xl font-bold
        select-none
        transition-all duration-150
        hover:ring-4 hover:ring-blue-500 hover:ring-offset-2 hover:bg-blue-50 hover:scale-105
        focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-offset-2 focus:bg-blue-50 focus:scale-105
        active:scale-95 active:bg-black active:text-white
      "
      aria-label={`${row.label}を選択`}
    >
      {row.label.replace('行', '')}
    </button>
  );
}
