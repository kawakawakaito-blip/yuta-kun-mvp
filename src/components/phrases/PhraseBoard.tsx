'use client';

import { CustomPhrase } from '@/hooks/useCustomPhrases';

const COLORS = [
  'bg-blue-100   border-blue-400   text-blue-900   hover:ring-blue-400   focus:ring-blue-400',
  'bg-purple-100 border-purple-400 text-purple-900 hover:ring-purple-400 focus:ring-purple-400',
  'bg-orange-100 border-orange-400 text-orange-900 hover:ring-orange-400 focus:ring-orange-400',
  'bg-cyan-100   border-cyan-400   text-cyan-900   hover:ring-cyan-400   focus:ring-cyan-400',
  'bg-indigo-100 border-indigo-400 text-indigo-900 hover:ring-indigo-400 focus:ring-indigo-400',
  'bg-red-100    border-red-400    text-red-900    hover:ring-red-400    focus:ring-red-400',
  'bg-green-100  border-green-400  text-green-900  hover:ring-green-400  focus:ring-green-400',
  'bg-yellow-100 border-yellow-400 text-yellow-900 hover:ring-yellow-400 focus:ring-yellow-400',
  'bg-pink-100   border-pink-400   text-pink-900   hover:ring-pink-400   focus:ring-pink-400',
  'bg-amber-100  border-amber-400  text-amber-900  hover:ring-amber-400  focus:ring-amber-400',
];

interface PhraseBoardProps {
  phrases: CustomPhrase[];
  onSelect: (text: string) => void;
  onOpenSettings: () => void;
}

export default function PhraseBoard({ phrases, onSelect, onOpenSettings }: PhraseBoardProps) {
  return (
    <div className="flex flex-col h-full">
      {/* ヘッダー（編集ボタン） */}
      <div className="flex items-center justify-between px-6 pt-4 pb-2 shrink-0">
        <span className="text-lg font-bold text-gray-500">定型文</span>
        <button
          type="button"
          onClick={onOpenSettings}
          className="
            flex items-center justify-center gap-1
            min-h-[48px] px-4 rounded-xl
            bg-gray-100 text-gray-600 text-base font-bold
            transition-all duration-150
            hover:ring-4 hover:ring-gray-400 hover:ring-offset-2 hover:bg-gray-200 hover:scale-105
            focus:outline-none focus:ring-4 focus:ring-gray-400 focus:ring-offset-2
            active:scale-95 active:bg-gray-300
          "
          aria-label="定型文を編集"
        >
          ⚙️ 編集
        </button>
      </div>

      {/* 定型文グリッド */}
      {phrases.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-gray-400 text-xl text-center px-6">
            定型文がありません。<br />⚙️ 編集から追加してください。
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 gap-4 px-6 pb-6 overflow-y-auto content-start flex-1"
          aria-label="定型文一覧"
        >
          {phrases.map((phrase, index) => (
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
                ${COLORS[index % COLORS.length]}
              `}
              aria-label={`「${phrase.text}」を話す`}
            >
              {phrase.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
