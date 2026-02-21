'use client';

import { createPortal } from 'react-dom';
import { useState } from 'react';
import { CustomPhrase } from '@/hooks/useCustomPhrases';

type PhrasesModalProps = {
  isOpen: boolean;
  onClose: () => void;
  phrases: CustomPhrase[];
  onAdd: (text: string) => string | null;
  onRemove: (id: string) => void;
};

export default function PhrasesModal({
  isOpen,
  onClose,
  phrases,
  onAdd,
  onRemove,
}: PhrasesModalProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleAdd = () => {
    const err = onAdd(text);
    if (err) {
      setError(err);
      return;
    }
    setText('');
    setError(null);
  };

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="定型文の設定"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
    >
      <div className="flex max-w-[80vw] w-full flex-col rounded-2xl bg-white shadow-2xl overflow-hidden">
        {/* ヘッダー */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-2xl font-bold text-black">定型文の設定</h2>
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

        {/* 追加フォーム */}
        <div className="flex flex-col gap-4 px-6 py-5 border-b border-gray-200">
          <div className="flex flex-col gap-1">
            <label className="text-lg font-bold text-gray-700">新しい定型文</label>
            <input
              type="text"
              value={text}
              onChange={(e) => { setText(e.target.value); setError(null); }}
              placeholder="例: テレビみたい"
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
            登録済み（{phrases.length}件）
          </h3>
          {phrases.length === 0 ? (
            <p className="text-gray-400 text-base py-4 text-center">定型文がありません</p>
          ) : (
            <ul className="flex flex-col gap-2 max-h-[40vh] overflow-y-auto">
              {phrases.map((phrase) => (
                <li
                  key={phrase.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3"
                >
                  <span className="text-xl font-bold text-black">{phrase.text}</span>
                  <button
                    type="button"
                    onClick={() => onRemove(phrase.id)}
                    className="
                      flex items-center justify-center shrink-0
                      min-h-[56px] px-5 rounded-xl
                      bg-red-100 text-red-600 text-base font-bold
                      transition-all duration-150
                      hover:bg-red-200 hover:scale-105
                      focus:outline-none focus:ring-4 focus:ring-red-300
                      active:scale-95 active:bg-red-300
                    "
                    aria-label={`「${phrase.text}」を削除`}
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
