'use client';

import { DEFAULT_PHRASES } from '@/lib/phrases';

interface PhraseBoardProps {
  onSelect: (text: string) => void;
}

export default function PhraseBoard({ onSelect }: PhraseBoardProps) {
  return (
    <div
      className="grid grid-cols-2 gap-4 p-6 h-full overflow-y-auto content-start"
      aria-label="定型文一覧"
    >
      {DEFAULT_PHRASES.map((phrase) => (
        <button
          key={phrase.id}
          type="button"
          onClick={() => onSelect(phrase.text)}
          className={`
            flex items-center justify-center text-center
            min-h-[80px] rounded-xl border-2
            text-xl font-bold
            select-none
            transition-all duration-150
            hover:ring-4 hover:ring-offset-2 hover:scale-105
            focus:outline-none focus:ring-4 focus:ring-offset-2
            active:scale-95 active:brightness-90
            ${phrase.style}
          `}
          aria-label={`「${phrase.text}」を話す`}
        >
          {phrase.text}
        </button>
      ))}
    </div>
  );
}
