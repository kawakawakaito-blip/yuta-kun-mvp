'use client';

import { createPortal } from 'react-dom';
import { useState } from 'react';
import { DictionaryEntry } from '@/hooks/useCustomDictionary';

type CustomDictModalProps = {
  isOpen: boolean;
  onClose: () => void;
  entries: DictionaryEntry[];
  onAdd: (word: string, reading: string) => string | null;
  onRemove: (id: string) => void;
};

export default function CustomDictModal({
  isOpen,
  onClose,
  entries,
  onAdd,
  onRemove,
}: CustomDictModalProps) {
  const [word, setWord] = useState('');
  const [reading, setReading] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleAdd = () => {
    const err = onAdd(word, reading);
    if (err) {
      setError(err);
      return;
    }
    setWord('');
    setReading('');
    setError(null);
  };

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="カスタム辞書の登録"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
    >
      <div className="flex max-w-[80vw] w-full flex-col rounded-2xl bg-white shadow-2xl overflow-hidden">
        {/* ヘッダー */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-2xl font-bold text-black">カスタム辞書の登録</h2>
          <button
            type="button"
            onClick={onClose}
            className="
              flex items-center justify-center
              min-h-[64px] min-w-[64px] rounded-xl
              bg-gray-100 text-gray-600 text-2xl font-bold
              transition-all duration-150
              hover:ring-4 hover:ring-gray-400 hover:ring-offset-2 hover:bg-gray-200 hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-gray-400 focus:ring-offset-2
              active:scale-95
            "
            aria-label="閉じる"
          >
            ✕
          </button>
        </div>

        {/* 入力フォーム */}
        <div className="flex flex-col gap-4 px-6 py-5 border-b border-gray-200">
          <div className="flex flex-col gap-1">
            <label className="text-lg font-bold text-gray-700">単語</label>
            <input
              type="text"
              value={word}
              onChange={(e) => { setWord(e.target.value); setError(null); }}
              placeholder="例: アイスたべたい"
              className="
                rounded-xl border-2 border-gray-300 px-4 py-3
                text-xl text-black
                focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300
              "
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-lg font-bold text-gray-700">
              よみがな <span className="text-sm font-normal text-gray-400">（ひらがなで入力）</span>
            </label>
            <input
              type="text"
              value={reading}
              onChange={(e) => { setReading(e.target.value); setError(null); }}
              placeholder="例: あいすたべたい（ひらがなで）"
              className="
                rounded-xl border-2 border-gray-300 px-4 py-3
                text-xl text-black
                focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300
              "
            />
          </div>
          {error && (
            <p className="text-red-500 text-sm font-bold">{error}</p>
          )}
          <button
            type="button"
            onClick={handleAdd}
            className="
              flex items-center justify-center self-end
              min-h-[64px] px-8 rounded-xl
              bg-blue-500 text-white text-xl font-bold
              transition-all duration-150
              hover:ring-4 hover:ring-blue-400 hover:ring-offset-2 hover:bg-blue-600 hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-offset-2
              active:scale-95 active:bg-blue-700
            "
          >
            ＋ 追加
          </button>
        </div>

        {/* 登録済みリスト */}
        <div className="flex flex-col px-6 py-4">
          <h3 className="mb-3 text-lg font-bold text-gray-700">
            登録済みの単語（{entries.length}件）
          </h3>
          {entries.length === 0 ? (
            <p className="text-gray-400 text-base py-4 text-center">まだ登録されていません</p>
          ) : (
            <ul className="flex flex-col gap-2 max-h-[40vh] overflow-y-auto">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3"
                >
                  <span className="text-xl font-bold text-black">
                    {entry.word}
                    <span className="ml-3 text-base font-normal text-gray-400">
                      （{entry.reading}）
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemove(entry.id)}
                    className="
                      flex items-center justify-center shrink-0
                      min-h-[56px] px-5 rounded-xl
                      bg-red-100 text-red-600 text-base font-bold
                      transition-all duration-150
                      hover:bg-red-200 hover:scale-105
                      focus:outline-none focus:ring-4 focus:ring-red-300
                      active:scale-95 active:bg-red-300
                    "
                    aria-label={`「${entry.word}」を削除`}
                  >
                    削除
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
