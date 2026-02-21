'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'smart-mojiban-learned-history';
const MAX_ENTRIES = 100;

export function useLearnedHistory() {
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setHistory(JSON.parse(stored) as string[]);
    } catch {
      // SSR/quota: 無視
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // 書き込み失敗: 無視
    }
  }, [history]);

  /** MRU方式で単語を先頭に追加・重複削除・上限100件 */
  const addToHistory = useCallback((word: string) => {
    if (!word) return;
    setHistory((prev) => {
      const deduped = prev.filter((w) => w !== word);
      return [word, ...deduped].slice(0, MAX_ENTRIES);
    });
  }, []);

  /** 前方一致検索（最大4件）。空文字列は [] を返す */
  const searchHistory = useCallback(
    (input: string): string[] => {
      if (!input) return [];
      return history.filter((w) => w.startsWith(input)).slice(0, 4);
    },
    [history],
  );

  return { addToHistory, searchHistory };
}
