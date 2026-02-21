'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { DEFAULT_PHRASES } from '@/lib/phrases';

export type CustomPhrase = {
  id: string;
  text: string;
};

const STORAGE_KEY = 'smart-mojiban-custom-phrases';

export function useCustomPhrases() {
  const [phrases, setPhrases] = useState<CustomPhrase[]>([]);
  const [loaded, setLoaded] = useState(false);
  const isFirstSave = useRef(true);

  // マウント時に LocalStorage から読み込む（なければデフォルトを使用）
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setPhrases(JSON.parse(stored) as CustomPhrase[]);
      } else {
        setPhrases(DEFAULT_PHRASES.map((p) => ({ id: p.id, text: p.text })));
      }
    } catch {
      setPhrases(DEFAULT_PHRASES.map((p) => ({ id: p.id, text: p.text })));
    }
    setLoaded(true);
  }, []);

  // ロード完了後、phrases が変化するたびに保存
  useEffect(() => {
    if (!loaded) return;
    if (isFirstSave.current) {
      isFirstSave.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(phrases));
    } catch {
      // 書き込み失敗は無視
    }
  }, [phrases, loaded]);

  /** 定型文を追加する。重複・空は追加しない。@returns エラーメッセージ or null */
  const addPhrase = useCallback((text: string): string | null => {
    const trimmed = text.trim();
    if (!trimmed) return '定型文を入力してください';
    if (phrases.some((p) => p.text === trimmed)) return 'すでに登録されています';
    setPhrases((prev) => [...prev, { id: crypto.randomUUID(), text: trimmed }]);
    return null;
  }, [phrases]);

  /** ID で定型文を削除する */
  const removePhrase = useCallback((id: string) => {
    setPhrases((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return { phrases, addPhrase, removePhrase };
}
