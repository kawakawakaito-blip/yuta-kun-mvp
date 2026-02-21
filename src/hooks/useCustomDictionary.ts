'use client';

import { useState, useEffect, useCallback } from 'react';

export type DictionaryEntry = {
  id: string;
  word: string;
  reading: string;
};

const STORAGE_KEY = 'smart-mojiban-custom-dict';
const HIRAGANA_REGEX = /^[\u3040-\u309F]+$/;

export function useCustomDictionary() {
  const [entries, setEntries] = useState<DictionaryEntry[]>([]);

  // マウント時に LocalStorage から読み込む
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setEntries(JSON.parse(stored) as DictionaryEntry[]);
      }
    } catch {
      // LocalStorage が使えない環境（SSR等）では無視
    }
  }, []);

  // entries が変化するたびに LocalStorage へ保存
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // 書き込み失敗は無視
    }
  }, [entries]);

  /**
   * 単語を追加する。
   * word または reading が空、もしくは reading がひらがな以外を含む場合は追加しない。
   * @returns エラーメッセージ（成功時は null）
   */
  const addEntry = useCallback(
    (word: string, reading: string): string | null => {
      if (!word.trim() || !reading.trim()) {
        return '単語とよみがなを両方入力してください';
      }
      if (!HIRAGANA_REGEX.test(reading.trim())) {
        return 'よみがなはひらがなで入力してください';
      }
      const newEntry: DictionaryEntry = {
        id: crypto.randomUUID(),
        word: word.trim(),
        reading: reading.trim(),
      };
      setEntries((prev) => [...prev, newEntry]);
      return null;
    },
    [],
  );

  /** ID で単語を削除する */
  const removeEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  /**
   * 読み仮名の前方一致で候補を返す（最大 4 件）
   */
  const searchByReading = useCallback(
    (input: string): DictionaryEntry[] => {
      if (!input) return [];
      return entries.filter((e) => e.reading.startsWith(input)).slice(0, 4);
    },
    [entries],
  );

  return { entries, addEntry, removeEntry, searchByReading };
}
